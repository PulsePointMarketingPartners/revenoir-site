from pathlib import Path
from dotenv import load_dotenv

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

import os
import uuid
import logging
from datetime import datetime, timezone, timedelta, date
from typing import Literal, Optional

import bcrypt
import httpx
import jwt
from fastapi import FastAPI, APIRouter, HTTPException, Request, Response, Depends
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, EmailStr, Field, field_validator

from emailer import send_email, render_notification, render_guest_confirmation

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

client = AsyncIOMotorClient(os.environ['MONGO_URL'])
db = client[os.environ['DB_NAME']]
OWNER_EMAIL = os.environ['OWNER_EMAIL']
JWT_SECRET = os.environ['JWT_SECRET']
JWT_ALG = "HS256"

app = FastAPI()
api = APIRouter(prefix="/api")


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def new_id() -> str:
    return str(uuid.uuid4())


# ---------- auth ----------
def hash_password(p: str) -> str:
    return bcrypt.hashpw(p.encode(), bcrypt.gensalt()).decode()


def verify_password(p: str, h: str) -> bool:
    return bcrypt.checkpw(p.encode(), h.encode())


def make_token(user_id: str, email: str) -> str:
    payload = {"sub": user_id, "email": email, "type": "access",
               "exp": datetime.now(timezone.utc) + timedelta(hours=12)}
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALG)


async def current_admin(request: Request) -> dict:
    token = request.cookies.get("access_token")
    auth = request.headers.get("Authorization", "")
    if auth.startswith("Bearer "):
        token = auth[7:]
    if not token:
        raise HTTPException(401, "Not authenticated")
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALG])
    except jwt.ExpiredSignatureError:
        raise HTTPException(401, "Session expired")
    except jwt.InvalidTokenError:
        raise HTTPException(401, "Invalid token")
    user = await db.users.find_one({"id": payload["sub"]}, {"_id": 0, "password_hash": 0})
    if not user or user.get("role") != "admin":
        raise HTTPException(401, "Not authorized")
    return user


class LoginIn(BaseModel):
    email: EmailStr
    password: str


@api.post("/auth/login")
async def login(body: LoginIn, request: Request, response: Response):
    email = body.email.lower()
    ident = f"{request.client.host if request.client else 'x'}:{email}"
    att = await db.login_attempts.find_one({"identifier": ident}, {"_id": 0})
    if att and att.get("count", 0) >= 5 and att.get("locked_until", "") > now_iso():
        raise HTTPException(429, "Too many attempts. Try again in 15 minutes.")
    user = await db.users.find_one({"email": email}, {"_id": 0})
    if not user or not verify_password(body.password, user["password_hash"]):
        count = (att or {}).get("count", 0) + 1
        await db.login_attempts.update_one(
            {"identifier": ident},
            {"$set": {"count": count, "locked_until": (datetime.now(timezone.utc) + timedelta(minutes=15)).isoformat()}},
            upsert=True)
        raise HTTPException(401, "Invalid email or password")
    await db.login_attempts.delete_many({"identifier": ident})
    token = make_token(user["id"], email)
    response.set_cookie("access_token", token, httponly=True, secure=True, samesite="none", max_age=43200, path="/")
    return {"token": token, "user": {"id": user["id"], "email": email, "name": user.get("name"), "role": user["role"]}}


@api.post("/auth/logout")
async def logout(response: Response):
    response.delete_cookie("access_token", path="/")
    return {"ok": True}


@api.get("/auth/me")
async def me(user=Depends(current_admin)):
    return user


# ---------- reservations ----------
class ReservationIn(BaseModel):
    first_name: str = Field(min_length=1, max_length=80)
    last_name: str = Field(min_length=1, max_length=80)
    email: EmailStr
    phone: str = Field(default="", max_length=40)
    check_in: date
    check_out: date
    guests: int = Field(ge=1, le=8)
    message: str = Field(default="", max_length=2000)

    @field_validator("check_out")
    @classmethod
    def after_in(cls, v, info):
        ci = info.data.get("check_in")
        if ci and v <= ci:
            raise ValueError("Check-out must be after check-in")
        return v


@api.post("/reservations")
async def create_reservation(body: ReservationIn):
    doc = body.model_dump()
    doc.update(id=new_id(), check_in=body.check_in.isoformat(), check_out=body.check_out.isoformat(),
               status="pending", created_at=now_iso())
    nights = (body.check_out - body.check_in).days
    html = render_notification("New reservation request", [
        ("Guest", f"{body.first_name} {body.last_name}"), ("Email", body.email), ("Phone", body.phone),
        ("Arrival", doc["check_in"]), ("Departure", doc["check_out"]), ("Nights", nights),
        ("Guests", body.guests), ("Message", body.message)])
    email_id = await send_email(to=OWNER_EMAIL, subject=f"Reservation request — {body.first_name} {body.last_name}", html=html)
    doc["email_sent"] = bool(email_id)
    since = (datetime.now(timezone.utc) - timedelta(hours=24)).isoformat()
    recent = await db.reservations.count_documents({"email": body.email, "created_at": {"$gte": since}, "guest_email_sent": True})
    guest_id = None
    if recent < 3:
        guest_id = await send_email(to=body.email, subject="We received your request | Villa Rêve Noir",
                                    html=render_guest_confirmation(body.first_name, body.check_in, body.check_out, nights, body.guests))
    doc["guest_email_sent"] = bool(guest_id)
    await db.reservations.insert_one(doc)
    doc.pop("_id", None)
    return {"id": doc["id"], "status": "pending", "email_sent": doc["email_sent"], "guest_email_sent": doc["guest_email_sent"]}


@api.get("/admin/reservations")
async def list_reservations(user=Depends(current_admin)):
    return await db.reservations.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)


class StatusIn(BaseModel):
    status: Literal["pending", "confirmed", "archived"]


@api.patch("/admin/reservations/{rid}")
async def set_reservation_status(rid: str, body: StatusIn, user=Depends(current_admin)):
    r = await db.reservations.update_one({"id": rid}, {"$set": {"status": body.status}})
    if not r.matched_count:
        raise HTTPException(404, "Not found")
    return {"id": rid, "status": body.status}


# ---------- contact ----------
class ContactIn(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    message: str = Field(min_length=1, max_length=3000)


@api.post("/contact")
async def create_contact(body: ContactIn):
    doc = body.model_dump()
    doc.update(id=new_id(), created_at=now_iso(), read=False)
    html = render_notification("New message from your website", [
        ("Name", body.name), ("Email", body.email), ("Message", body.message)])
    doc["email_sent"] = bool(await send_email(to=OWNER_EMAIL, subject=f"Website message — {body.name}", html=html))
    await db.contacts.insert_one(doc)
    return {"id": doc["id"], "email_sent": doc["email_sent"]}


@api.get("/admin/contacts")
async def list_contacts(user=Depends(current_admin)):
    return await db.contacts.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)


@api.delete("/admin/contacts/{cid}")
async def delete_contact(cid: str, user=Depends(current_admin)):
    await db.contacts.delete_one({"id": cid})
    return {"ok": True}


# ---------- availability ----------
class BlockIn(BaseModel):
    start: date
    end: date
    note: str = Field(default="", max_length=120)

    @field_validator("end")
    @classmethod
    def after_start(cls, v, info):
        s = info.data.get("start")
        if s and v < s:
            raise ValueError("End must be on or after start")
        return v


@api.get("/availability")
async def availability():
    rows = await db.blocked_dates.find({}, {"_id": 0, "note": 0}).sort("start", 1).to_list(500)
    return rows


@api.get("/admin/availability")
async def admin_availability(user=Depends(current_admin)):
    return await db.blocked_dates.find({}, {"_id": 0}).sort("start", 1).to_list(500)


@api.post("/admin/availability")
async def add_block(body: BlockIn, user=Depends(current_admin)):
    doc = {"id": new_id(), "start": body.start.isoformat(), "end": body.end.isoformat(),
           "note": body.note, "created_at": now_iso()}
    await db.blocked_dates.insert_one(doc)
    doc.pop("_id", None)
    return doc


@api.delete("/admin/availability/{bid}")
async def delete_block(bid: str, user=Depends(current_admin)):
    await db.blocked_dates.delete_one({"id": bid})
    return {"ok": True}


# ---------- reviews ----------
class ReviewIn(BaseModel):
    name: str = Field(min_length=1, max_length=80)
    location: str = Field(default="", max_length=80)
    stay: str = Field(default="", max_length=40)
    rating: int = Field(ge=1, le=5)
    text: str = Field(min_length=10, max_length=2000)


@api.post("/reviews")
async def create_review(body: ReviewIn):
    doc = body.model_dump()
    doc.update(id=new_id(), approved=False, featured=False, source="site", created_at=now_iso())
    await db.reviews.insert_one(doc)
    return {"id": doc["id"], "approved": False}


class AdminReviewIn(ReviewIn):
    source: Literal["google", "site"] = "google"
    featured: bool = True
    quote: str = Field(default="", max_length=300)


@api.post("/admin/reviews")
async def admin_add_review(body: AdminReviewIn, user=Depends(current_admin)):
    doc = body.model_dump()
    doc.update(id=new_id(), approved=True, created_at=now_iso())
    await db.reviews.insert_one(doc)
    doc.pop("_id", None)
    return doc


@api.get("/reviews/featured")
async def featured_reviews():
    return await db.reviews.find({"approved": True, "featured": True}, {"_id": 0}).sort("created_at", -1).to_list(3)


@api.get("/reviews")
async def list_reviews():
    return await db.reviews.find({"approved": True}, {"_id": 0}).sort("created_at", -1).to_list(200)


@api.get("/admin/reviews")
async def admin_reviews(user=Depends(current_admin)):
    return await db.reviews.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)


class ApproveIn(BaseModel):
    approved: Optional[bool] = None
    featured: Optional[bool] = None


@api.patch("/admin/reviews/{rid}")
async def approve_review(rid: str, body: ApproveIn, user=Depends(current_admin)):
    changes = body.model_dump(exclude_none=True)
    if not changes:
        raise HTTPException(400, "Nothing to update")
    r = await db.reviews.update_one({"id": rid}, {"$set": changes})
    if not r.matched_count:
        raise HTTPException(404, "Not found")
    return {"id": rid, **changes}


@api.delete("/admin/reviews/{rid}")
async def delete_review(rid: str, user=Depends(current_admin)):
    await db.reviews.delete_one({"id": rid})
    return {"ok": True}


# ---------- google reviews ----------
PLACES_URL = "https://places.googleapis.com/v1"
PLACE_QUERY = "Villa Rêve Noir Anguilla"


def _google_review(r: dict) -> dict:
    text = r.get("text") or {}
    author = r.get("authorAttribution") or {}
    return {"author": author.get("displayName"), "authorUri": author.get("uri"), "photo": author.get("photoUri"),
            "rating": r.get("rating"), "text": text.get("text") if isinstance(text, dict) else text,
            "relativeTime": r.get("relativePublishTimeDescription"), "googleMapsUri": r.get("googleMapsUri")}


async def _fetch_google_place(key: str) -> dict:
    headers = {"Content-Type": "application/json", "X-Goog-Api-Key": key}
    async with httpx.AsyncClient(timeout=15) as hc:
        s = await hc.post(f"{PLACES_URL}/places:searchText", json={"textQuery": PLACE_QUERY, "languageCode": "en"},
                          headers={**headers, "X-Goog-FieldMask": "places.id,places.displayName"})
        s.raise_for_status()
        places = s.json().get("places", [])
        if not places:
            raise HTTPException(404, "Place not found on Google")
        d = await hc.get(f"{PLACES_URL}/places/{places[0]['id']}",
                         headers={**headers, "X-Goog-FieldMask": "id,displayName,rating,userRatingCount,reviews,googleMapsUri"})
        d.raise_for_status()
        p = d.json()
    return {"placeId": p.get("id"), "name": (p.get("displayName") or {}).get("text"), "rating": p.get("rating"),
            "reviewCount": p.get("userRatingCount"), "googleMapsUri": p.get("googleMapsUri"),
            "reviews": [_google_review(r) for r in p.get("reviews", [])]}


@api.get("/google-reviews")
async def google_reviews():
    key = os.environ.get("GOOGLE_MAPS_API_KEY")
    if not key:
        return {"configured": False}
    now = datetime.now(timezone.utc)
    cached = await db.google_cache.find_one({"query": PLACE_QUERY}, {"_id": 0})
    if cached and cached.get("expires_at", "") > now.isoformat():
        return {"configured": True, **cached["data"]}
    try:
        data = await _fetch_google_place(key)
    except (httpx.HTTPError, HTTPException) as e:
        logger.error(f"Google Places fetch failed: {e}")
        if cached:
            return {"configured": True, **cached["data"]}
        raise HTTPException(502, "Google reviews are unavailable right now")
    await db.google_cache.replace_one({"query": PLACE_QUERY}, {"query": PLACE_QUERY, "data": data, "fetched_at": now.isoformat(),
                                      "expires_at": (now + timedelta(hours=24)).isoformat()}, upsert=True)
    return {"configured": True, **data}


@api.get("/")
async def root():
    return {"message": "Villa Rêve Noir API"}


app.include_router(api)
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ['CORS_ORIGINS'].split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


GOOGLE_SEED = [
    {"name": "Ashley Clark", "quote": "Villa Rêve Noir was truly one of the most beautiful places we’ve stayed.",
     "text": "Villa Rêve Noir was truly one of the most beautiful places we’ve stayed. The home itself is stunning — the sleek, modern styling gives it such a luxurious feel while still being incredibly comfortable and welcoming. Every detail felt thoughtfully designed, from the open living spaces to the gorgeous finishes throughout.\n\nThe kitchen was especially impressive, with top-of-the-line appliances that made it easy and enjoyable to cook and spend time together. It really felt like a space created for both relaxation and entertaining.\n\nThe views are absolutely breathtaking. Waking up and seeing the ocean and surrounding landscape from the villa never got old — every moment felt peaceful and private. Speaking of privacy, the property feels tucked away in the best way, giving you that secluded escape while still being just minutes from beautiful beaches and some fantastic restaurants.\n\nIt’s the perfect balance of luxury, comfort, and convenience. We left already talking about how much we’d love to come back. Villa Rêve Noir is truly a special place."},
    {"name": "Sharon D", "quote": "This exclusive villa made all of our vacation dreams a reality.",
     "text": "We were searching to rent a private waterfront villa in Anguilla and I'm so glad we chose Reve Noir. It's a stunning luxury property that gave us the perfect mix of privacy, comfort, and convenience - plus an unmatched ocean view!\n\nThis exclusive villa made all of our vacation dreams a reality. Reve Noir is thoughtfully designed and decorated with layer upon layer of luxury. From the multi-level architecture to the open-concept living areas to the infinity pool and breathtaking terrace, every element works together to create an unforgettable private Anguilla retreat.\n\nYou never know how the bedding is going to be when you rent a home, but all of the bedrooms at Reve Noir were spacious and beyond comfortable. We loved the oversized showers, ultra-plush robes, walk-in closets—seriously, think of every feature that could send you over the moon and it's here—there's even a remote-controlled flatscreen TV that rises up from the foot of the bed! So fun!\n\nVilla Reve Noir is so close to Anguilla's beautiful beaches and amazing restaurants, too. We loved taking a gorgeous 10-15 min. drive up the coast to the beach at Shoal Bay, enjoying brunch and an island cocktail, hanging at the beach, then back to the villa to relax poolside. Reve Noir's host even arranged for a massage therapist for the ultimate in relaxation right on that spectacular terrace. Out of this world, yet affordable, this is a mind-body care service you shouldn't miss! Our host really thought of everything. You can even request a private chef for dinner out on the terrace.\n\nIf you're looking to make vacation memories that will last a lifetime, Reve Noir in Anguilla is your villa!"},
    {"name": "Adrienne Collins", "quote": "Everything about the villa feels intentional—from the design to the way the spaces open up to the ocean.",
     "text": "Everything about the villa feels intentional—from the design to the way the spaces open up to the ocean. I found myself slowing down without even trying, whether it was early mornings with a view or quiet evenings by the pool.\n\nIt’s private, beautifully done, and incredibly easy to settle into. At the same time, you’re just minutes from some of the best beaches and restaurants, which makes the experience even better.\n\nWhat I appreciated most was how effortless the entire stay felt. Nothing distracted from simply being present and enjoying the space.\n\nTruly an amazing experience—I would absolutely go back."},
]


@app.on_event("startup")
async def startup():
    await db.users.create_index("email", unique=True)
    await db.login_attempts.create_index("identifier")
    for c in ("reservations", "contacts", "reviews", "blocked_dates"):
        await db[c].create_index("id", unique=True)
    await db.reservations.create_index("created_at")
    await db.reviews.create_index([("approved", 1), ("created_at", -1)])
    admin_email = os.environ['ADMIN_EMAIL'].lower()
    if not await db.seeds.find_one({"name": "google_reviews_v1"}):
        for i, r in enumerate(GOOGLE_SEED):
            await db.reviews.update_one({"id": f"google-seed-{i}"}, {"$setOnInsert": {
                "id": f"google-seed-{i}", "location": "", "stay": "", "rating": 5, "source": "google",
                "approved": True, "featured": True, "created_at": now_iso(), **r}}, upsert=True)
        await db.seeds.insert_one({"name": "google_reviews_v1", "created_at": now_iso()})
    if not await db.users.find_one({"email": admin_email}):
        await db.users.insert_one({"id": new_id(), "email": admin_email, "name": "Villa Admin", "role": "admin",
                                   "password_hash": hash_password(os.environ['ADMIN_PASSWORD']),
                                   "created_at": now_iso()})


@app.on_event("shutdown")
async def shutdown():
    client.close()
