import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight, Check } from "lucide-react";
import { toast } from "sonner";
import { http, errMsg, asList } from "../lib/api";
import { seasonFor, IMG } from "../data/content";
import { getLenis } from "./SmoothScroll";

const EMPTY = { first_name: "", last_name: "", email: "", phone: "", check_in: "", check_out: "", guests: 2, message: "" };
const today = () => new Date().toISOString().slice(0, 10);

const Field = ({ label, children }) => (
  <label className="block">
    <span className="field-label">{label}</span>
    {children}
  </label>
);

function useBlocked(open) {
  const [blocks, setBlocks] = useState([]);
  useEffect(() => {
    if (!open) return undefined;
    http.get("/availability").then((r) => setBlocks(asList(r))).catch(() => setBlocks([]));
    return undefined;
  }, [open]);
  return blocks;
}

const StayHint = ({ form, blocks }) => {
  const info = useMemo(() => {
    if (!form.check_in || !form.check_out || form.check_out <= form.check_in) return null;
    const nights = Math.round((new Date(form.check_out) - new Date(form.check_in)) / 86400000);
    const s = seasonFor(form.check_in);
    const clash = blocks.some((b) => form.check_in <= b.end && form.check_out > b.start);
    return { nights, s, clash };
  }, [form.check_in, form.check_out, blocks]);
  if (!info) return null;
  return (
    <div data-testid="reservation-stay-hint" className="border border-[var(--line)] p-4 text-sm text-[var(--stone)]">
      <span className="text-[var(--bone)]">{info.nights} nights</span> · {info.s?.name} · {info.s?.min}
      {info.clash && <p className="mt-2 text-[var(--gold)]">Some of these dates are already booked — we'll suggest the closest alternative.</p>}
    </div>
  );
};

export const ReservationModal = ({ open, onClose, preset }) => {
  const [form, setForm] = useState(EMPTY);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const blocks = useBlocked(open);

  useEffect(() => {
    if (open) { setForm({ ...EMPTY, ...preset }); setDone(false); getLenis()?.stop(); }
    else getLenis()?.start();
    return undefined;
  }, [open, preset]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await http.post("/reservations", { ...form, guests: Number(form.guests) });
      setDone(true);
      toast.success("Reservation request received", { description: "Our concierge will be in touch shortly." });
    } catch (err) {
      toast.error(errMsg(err));
    } finally {
      setSending(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[80] flex justify-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={onClose} data-testid="reservation-modal-backdrop" />
          <motion.aside
            data-testid="reservation-modal"
            data-lenis-prevent
            className="relative h-full w-full max-w-[1040px] overflow-y-auto bg-[var(--noir)] border-l border-[var(--line)] grid lg:grid-cols-[1fr_1.35fr]"
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="relative hidden lg:block">
              <img src={IMG.twilight} alt="Villa Rêve Noir at twilight" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--noir)] via-transparent to-transparent" />
              <p className="absolute bottom-10 left-10 right-10 font-display text-4xl text-[var(--bone)] leading-tight">“We are quite<br /><em>accommodating.”</em></p>
            </div>
            <div className="px-6 py-10 sm:px-12 sm:py-14">
              <div className="flex items-start justify-between">
                <div>
                  <p className="eyebrow">Reservation Request</p>
                  <h2 className="font-display text-4xl sm:text-5xl text-[var(--bone)] mt-4">Reserve your <em>stay</em></h2>
                </div>
                <button onClick={onClose} data-testid="reservation-modal-close" aria-label="Close" className="h-11 w-11 shrink-0 grid place-items-center border border-[var(--line)] hover:border-[var(--gold)] hover:rotate-90 transition-[transform,border-color] duration-500">
                  <X className="h-4 w-4 text-[var(--bone)]" />
                </button>
              </div>
              {done ? (
                <div data-testid="reservation-success" className="mt-16">
                  <div className="h-14 w-14 grid place-items-center border border-[var(--gold)]"><Check className="h-5 w-5 text-[var(--gold)]" /></div>
                  <p className="font-display text-3xl text-[var(--bone)] mt-8">Thank you, {form.first_name}.</p>
                  <p className="mt-4 text-[var(--stone)] max-w-md">Your request for {form.check_in} → {form.check_out} has reached our team. We'll reply personally with availability and rates.</p>
                  <button onClick={onClose} data-testid="reservation-success-close" className="mt-10 eyebrow link-line">Return to the villa</button>
                </div>
              ) : (
                <form onSubmit={submit} className="mt-10 grid gap-7" data-testid="reservation-form">
                  <div className="grid sm:grid-cols-2 gap-7">
                    <Field label="First name"><input required className="field" value={form.first_name} onChange={set("first_name")} data-testid="reservation-form-firstname" /></Field>
                    <Field label="Last name"><input required className="field" value={form.last_name} onChange={set("last_name")} data-testid="reservation-form-lastname" /></Field>
                    <Field label="Email"><input required type="email" className="field" value={form.email} onChange={set("email")} data-testid="reservation-form-email" /></Field>
                    <Field label="Phone"><input className="field" value={form.phone} onChange={set("phone")} data-testid="reservation-form-phone" /></Field>
                    <Field label="Arrival"><input required type="date" min={today()} className="field" value={form.check_in} onChange={set("check_in")} data-testid="reservation-form-checkin" /></Field>
                    <Field label="Departure"><input required type="date" min={form.check_in || today()} className="field" value={form.check_out} onChange={set("check_out")} data-testid="reservation-form-checkout" /></Field>
                  </div>
                  <StayHint form={form} blocks={blocks} />
                  <Field label="Guests (max 8)">
                    <select className="field bg-[var(--noir)]" value={form.guests} onChange={set("guests")} data-testid="reservation-form-guests">
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>)}
                    </select>
                  </Field>
                  <Field label="Anything we should know?"><textarea rows={3} className="field resize-none" value={form.message} onChange={set("message")} data-testid="reservation-form-message" placeholder="Celebrations, chef, spa, arrival time…" /></Field>
                  <button type="submit" disabled={sending} data-testid="reservation-form-submit-button" className="group mt-2 inline-flex items-center justify-between gap-6 bg-[var(--bone)] text-[var(--noir)] px-7 py-5 font-mono text-xs tracking-[0.25em] uppercase hover:bg-[var(--gold)] transition-colors duration-500 disabled:opacity-60">
                    {sending ? "Sending…" : "Submit request"}
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
                  </button>
                  <p className="text-xs text-[var(--mist)]">No payment is taken now. Our team confirms availability and rates personally.</p>
                </form>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
