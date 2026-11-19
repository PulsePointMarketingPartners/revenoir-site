import { useState } from "react";
import { Facebook, Instagram, MapPin, Plane, Ship } from "lucide-react";
import { toast } from "sonner";
import { PageHero } from "../components/PageHero";
import { http, errMsg } from "../lib/api";
import { IMG, SOCIAL } from "../data/content";

const EMPTY = { name: "", email: "", message: "" };

export default function Contact() {
  const [f, setF] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try { await http.post("/contact", f); setSent(true); toast.success("Message sent. We'll be in touch soon."); }
    catch (err) { toast.error(errMsg(err)); }
    finally { setBusy(false); }
  };
  return (
    <main data-testid="contact-page">
      <PageHero testId="contact-hero" img={IMG.entry} lines={["Contact us"]} intro="Questions about the villa, dates or services? Send a message and our team replies personally." />
      <section className="mx-auto max-w-[1600px] px-6 lg:px-12 py-24 grid lg:grid-cols-12 gap-16">
        <div className="lg:col-span-5 space-y-10">
          <div className="flex gap-5"><MapPin className="h-5 w-5 text-[var(--gold)] shrink-0 mt-1" /><div><p className="font-display text-2xl text-[var(--bone)]">Black Garden, Anguilla</p><p className="text-[var(--stone)] mt-1">British West Indies</p></div></div>
          <div className="flex gap-5"><Plane className="h-5 w-5 text-[var(--gold)] shrink-0 mt-1" /><p className="text-[var(--stone)]">Complimentary transfer from Clayton J. Lloyd International Airport.</p></div>
          <div className="flex gap-5"><Ship className="h-5 w-5 text-[var(--gold)] shrink-0 mt-1" /><p className="text-[var(--stone)]">Or from Blowing Point Ferry Terminal. These are the two ports of entry into Anguilla.</p></div>
          <div className="flex gap-3 pt-4">
            <a href={SOCIAL.facebook} target="_blank" rel="noreferrer" data-testid="contact-facebook-link" className="inline-flex items-center gap-3 border border-[var(--line)] px-5 py-3 hover:border-[var(--gold)] transition-colors"><Facebook className="h-4 w-4" /><span className="font-mono text-xs tracking-[0.12em] uppercase">Facebook</span></a>
            <a href={SOCIAL.instagram} target="_blank" rel="noreferrer" data-testid="contact-instagram-link" className="inline-flex items-center gap-3 border border-[var(--line)] px-5 py-3 hover:border-[var(--gold)] transition-colors"><Instagram className="h-4 w-4" /><span className="font-mono text-xs tracking-[0.12em] uppercase">Instagram</span></a>
          </div>
        </div>
        <div className="lg:col-span-7">
          {sent ? (
            <div data-testid="contact-success">
              <p className="font-display text-4xl text-[var(--bone)]">Thank you, {f.name}.</p>
              <p className="mt-4 text-[var(--stone)]">Your message is with our team. We'll reply personally.</p>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-8" data-testid="contact-form">
              <div className="grid sm:grid-cols-2 gap-8">
                <label><span className="field-label">Name</span><input required className="field" value={f.name} onChange={set("name")} data-testid="contact-form-name" /></label>
                <label><span className="field-label">Email</span><input required type="email" className="field" value={f.email} onChange={set("email")} data-testid="contact-form-email" /></label>
              </div>
              <label><span className="field-label">Message</span><textarea required rows={6} className="field resize-none" value={f.message} onChange={set("message")} data-testid="contact-form-message" /></label>
              <button disabled={busy} data-testid="contact-form-submit-button" className="justify-self-start bg-[var(--bone)] text-[var(--noir)] px-7 py-4 font-mono text-xs tracking-[0.18em] uppercase hover:bg-[var(--gold)] transition-colors duration-300 disabled:opacity-60">
                {busy ? "Sending…" : "Send message"}
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
