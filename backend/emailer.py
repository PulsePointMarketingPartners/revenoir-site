import os
import re
import ipaddress
import logging
import httpx
from html import escape
from html.parser import HTMLParser
from urllib.parse import urlparse

logger = logging.getLogger(__name__)

EMAIL_BASE_URL = "https://integrations.emergentagent.com"
EMAIL_KEY = os.environ["EMERGENT_EMAIL_KEY"]
EMAIL_FROM_NAME = os.environ["EMAIL_FROM_NAME"]
EMAIL_REPLY_TO = os.environ.get("EMAIL_REPLY_TO")

_SHORTENERS = ("bit.ly", "tinyurl.com", "t.co", "is.gd", "cutt.ly", "goo.gl", "rebrand.ly")
_CRED_ASK = ("reply with your password", "reply with the code", "send your password", "cvv",
             "send us your password", "enter your password below", "confirm your card number",
             "your full card number", "seed phrase", "recovery phrase", "verify your card",
             "social security number", "confirm your bank details")
_HOSTISH = re.compile(r"\b(?:https?://)?((?:[a-z0-9-]+\.)+[a-z]{2,})", re.I)


def _host_ok(host: str) -> bool:
    if not host or "xn--" in host:
        return False
    try:
        ipaddress.ip_address(host)
        return False
    except ValueError:
        pass
    return not any(host == s or host.endswith("." + s) for s in _SHORTENERS)


def _same_site(shown: str, real: str) -> bool:
    return shown == real or real.endswith("." + shown) or shown.endswith("." + real)


class _EmailScan(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags, self.urls, self.anchors = set(), [], []
        self._href, self._text = None, []

    def handle_starttag(self, tag, attrs):
        self.tags.add(tag.lower())
        self.urls += [v for k, v in attrs if k.lower() in ("href", "src") and v]
        if tag.lower() == "a":
            self._href = dict((k.lower(), v) for k, v in attrs).get("href")
            self._text = []

    def handle_data(self, data):
        if self._href is not None:
            self._text.append(data)

    def handle_endtag(self, tag):
        if tag.lower() == "a" and self._href is not None:
            self.anchors.append((self._href, "".join(self._text)))
            self._href, self._text = None, []


def _assert_safe_email(subject: str, html: str) -> None:
    scan = _EmailScan()
    scan.feed(html)
    if scan.tags & {"form", "input", "textarea", "select"}:
        raise ValueError("No forms or input fields in email (G2)")
    body = f"{subject}\n{html}".lower()
    for p in _CRED_ASK:
        if p in body:
            raise ValueError(f"Email asks the recipient for credentials: {p!r} (G2)")
    for url in scan.urls:
        low = url.strip().lower()
        if low.startswith(("mailto:", "tel:", "cid:", "#")):
            continue
        if not low.startswith("https://"):
            raise ValueError(f"Email links/assets must be absolute https: {url!r} (G3)")
        host = urlparse(low).hostname or ""
        if not _host_ok(host) or urlparse(low).username is not None:
            raise ValueError(f"Shortened, numeric-host or credential-bearing URL: {url!r} (G3)")
    for href, text in scan.anchors:
        real = urlparse(href.strip().lower()).hostname or ""
        if not real:
            continue
        for m in _HOSTISH.finditer(text):
            if not _same_site(m.group(1).lower(), real):
                raise ValueError(f"Anchor text {m.group(1)!r} ≠ real link host {real!r} (G3)")


async def send_email(*, to: str, subject: str, html: str) -> str | None:
    """Returns email id, or None when the send failed (logged, never raised)."""
    _assert_safe_email(subject, html)
    payload = {"to": [to], "subject": subject, "html": html, "from_name": EMAIL_FROM_NAME}
    if EMAIL_REPLY_TO:
        payload["contact_email"] = EMAIL_REPLY_TO
    try:
        async with httpx.AsyncClient(timeout=30) as client:
            resp = await client.post(f"{EMAIL_BASE_URL}/api/v1/email/send",
                                     headers={"X-Email-Key": EMAIL_KEY}, json=payload)
        resp.raise_for_status()
        return resp.json().get("id")
    except httpx.HTTPStatusError as e:
        try:
            body = e.response.json()
        except ValueError:
            body = {}
        if body.get("code") in ("insufficient_credits", "integration_disabled", "daily_limit_reached"):
            logger.warning(f"Email paused: {body.get('code')} ({e.response.status_code}): {body.get('message', '')}")
        else:
            logger.error(f"Email send failed: {e.response.status_code} {e.response.text}")
    except Exception as e:
        logger.error(f"Email send error: {e}")
    return None


def _row(label: str, value) -> str:
    return (f'<tr><td style="padding:6px 16px 6px 0;color:#8a7a62;font-size:12px;text-transform:uppercase;'
            f'letter-spacing:2px;vertical-align:top">{escape(label)}</td>'
            f'<td style="padding:6px 0;color:#1a1a1a;font-size:15px">{escape(str(value or "—"))}</td></tr>')


def _nice(d) -> str:
    return d.strftime("%A, %B %-d, %Y")


def render_guest_confirmation(first_name: str, check_in, check_out, nights: int, guests: int) -> str:
    rows = "".join(_row(k, v) for k, v in [("Arrival", _nice(check_in)), ("Departure", _nice(check_out)),
                                           ("Nights", nights), ("Guests", guests)])
    return (f'<table role="presentation" width="100%" style="background:#0e1012;padding:40px 0"><tr><td align="center">'
            f'<table role="presentation" width="560" style="background:#ffffff;font-family:Arial,Helvetica,sans-serif">'
            f'<tr><td style="background:#0e1012;padding:28px 40px;color:#f3f4f2;font-size:13px;letter-spacing:5px;text-transform:uppercase">'
            f'Villa R&ecirc;ve Noir<br><span style="font-size:11px;letter-spacing:3px;color:#9aa0a4">Black Garden &middot; Anguilla</span></td></tr>'
            f'<tr><td style="padding:40px 40px 8px;font-size:26px;color:#0e1012;font-family:Georgia,serif">Thank you, {escape(first_name)}.</td></tr>'
            f'<tr><td style="padding:8px 40px 24px;font-size:15px;line-height:1.7;color:#3b4045">'
            f'We have received your reservation request. Our concierge is checking availability and will reply personally '
            f'with your rate and next steps, usually within one business day.</td></tr>'
            f'<tr><td style="padding:0 40px"><table role="presentation" width="100%" style="border-top:1px solid #e3e5e6;border-bottom:1px solid #e3e5e6;padding:16px 0">{rows}</table></td></tr>'
            f'<tr><td style="padding:24px 40px 8px;font-size:15px;line-height:1.7;color:#3b4045">'
            f'No payment has been taken. Once we confirm, a 50% deposit holds your dates.</td></tr>'
            f'<tr><td style="padding:8px 40px 40px;font-size:15px;line-height:1.7;color:#3b4045">'
            f'Check-in is from 4:00 p.m. and check-out by 11:00 a.m. Complimentary transfers from the airport or Blowing Point ferry terminal are included.</td></tr>'
            f'<tr><td style="background:#f3f4f2;padding:20px 40px;font-size:12px;color:#6b7074">'
            f'You are receiving this because a reservation request was made on the Villa R&ecirc;ve Noir website with this address.</td></tr>'
            f'</table></td></tr></table>')


def render_notification(title: str, rows: list[tuple[str, object]]) -> str:
    body = "".join(_row(k, v) for k, v in rows)
    return (f'<table role="presentation" width="100%" style="background:#f4f1ec;padding:32px 0"><tr><td align="center">'
            f'<table role="presentation" width="560" style="background:#ffffff;padding:32px;font-family:Georgia,serif">'
            f'<tr><td style="font-size:12px;letter-spacing:4px;color:#8a7a62;text-transform:uppercase">{escape(EMAIL_FROM_NAME)}</td></tr>'
            f'<tr><td style="font-size:26px;color:#0b0c0e;padding:12px 0 20px">{escape(title)}</td></tr>'
            f'<tr><td><table role="presentation" style="font-family:Arial,sans-serif">{body}</table></td></tr>'
            f'<tr><td style="padding-top:24px;font-size:12px;color:#888;font-family:Arial,sans-serif">'
            f'Sent by the {escape(EMAIL_FROM_NAME)} website. Open your admin inbox to manage this request.</td></tr>'
            f'</table></td></tr></table>')
