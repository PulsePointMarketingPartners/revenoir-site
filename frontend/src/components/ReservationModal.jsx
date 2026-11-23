import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { toast } from "sonner";
import { http, errMsg, asList } from "../lib/api";
import { seasonFor, IMG, stayTotal, money } from "../data/content";
import { getLenis } from "./SmoothScroll";
import { AvailabilityCalendar } from "./AvailabilityCalendar";

const EMPTY = { first_name: "", last_name: "", email: "", phone: "", check_in: "", check_out: "", guests: 2, message: "" };
const fmtDay = (k) => (k ? new Date(`${k}T12:00:00`).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" }) : "");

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
    return { nights, s, clash, total: stayTotal(form.check_in, form.check_out) };
  }, [form.check_in, form.check_out, blocks]);
  if (!info) return null;
  return (
    <div data-testid="reservation-stay-hint" className="border-t border-[var(--line)] pt-4 text-base text-[var(--stone)]">
      <span className="text-[var(--bone)]">{info.nights} nights</span>, {info.s?.name}, {info.s?.min}
      <p className="mt-2" data-testid="reservation-estimate">Estimated villa rate: <span className="text-[var(--bone)]">{money(info.total)}</span> before 13% tax and 10% service charge.</p>
      {info.clash && <p className="mt-2 text-[var(--gold)]">Some of these dates are already booked. We'll suggest the closest alternative.</p>}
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
    if (!form.check_in || !form.check_out) { toast.error("Please choose your arrival and departure dates on the calendar."); return; }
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
          <div className="absolute inset-0 bg-black/75" onClick={onClose} data-testid="reservation-modal-backdrop" />
          <motion.aside
            data-testid="reservation-modal"
            data-lenis-prevent
            className="relative h-full w-full max-w-[1180px] overflow-y-auto bg-[var(--noir)] border-l border-[var(--line)] grid lg:grid-cols-[0.6fr_1.6fr]"
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="relative hidden lg:block">
              <img src={IMG.twilight} alt="Villa Rêve Noir at twilight" className="absolute inset-0 h-full w-full object-cover" />
            </div>
            <div className="px-6 py-10 sm:px-12 sm:py-14">
              <div className="flex items-start justify-between">
                <h2 className="font-display text-3xl sm:text-4xl text-[var(--bone)]">Request your dates</h2>
                <button onClick={onClose} data-testid="reservation-modal-close" aria-label="Close" className="h-11 w-11 shrink-0 grid place-items-center border border-[var(--line)] hover:border-[var(--gold)] transition-colors duration-300">
                  <X className="h-4 w-4 text-[var(--bone)]" />
                </button>
              </div>
              {done ? (
                <div data-testid="reservation-success" className="mt-12">
                  <p className="font-display text-2xl text-[var(--bone)]">Thank you, {form.first_name}.</p>
                  <p className="mt-4 text-[var(--stone)] max-w-md">Your request for {fmtDay(form.check_in)} to {fmtDay(form.check_out)} has reached our team. A confirmation is on its way to {form.email}, and we'll reply personally with availability and rates.</p>
                  <button onClick={onClose} data-testid="reservation-success-close" className="mt-10 eyebrow link-line">Return to the villa</button>
                </div>
              ) : (
                <form onSubmit={submit} className="mt-10 grid gap-7" data-testid="reservation-form">
                  <div className="grid sm:grid-cols-2 gap-7">
                    <Field label="First name"><input required className="field" value={form.first_name} onChange={set("first_name")} data-testid="reservation-form-firstname" /></Field>
                    <Field label="Last name"><input required className="field" value={form.last_name} onChange={set("last_name")} data-testid="reservation-form-lastname" /></Field>
                    <Field label="Email"><input required type="email" className="field" value={form.email} onChange={set("email")} data-testid="reservation-form-email" /></Field>
                    <Field label="Phone"><input className="field" value={form.phone} onChange={set("phone")} data-testid="reservation-form-phone" /></Field>
                  </div>
                  <div data-testid="reservation-date-picker">
                    <div className="grid grid-cols-2 gap-7 mb-6">
                      <div><span className="field-label">Arrival</span><p className="field" data-testid="reservation-form-checkin">{fmtDay(form.check_in) || <span className="text-[#8f887c]">Select on calendar</span>}</p></div>
                      <div><span className="field-label">Departure</span><p className="field" data-testid="reservation-form-checkout">{fmtDay(form.check_out) || <span className="text-[#8f887c]">{form.check_in ? "Now pick departure" : "Select on calendar"}</span>}</p></div>
                    </div>
                    <AvailabilityCalendar count={2} value={{ start: form.check_in, end: form.check_out }} onChange={({ start, end }) => setForm((f) => ({ ...f, check_in: start, check_out: end }))} />
                  </div>
                  <StayHint form={form} blocks={blocks} />
                  <Field label="Guests (max 8)">
                    <select className="field bg-[var(--noir)]" value={form.guests} onChange={set("guests")} data-testid="reservation-form-guests">
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>)}
                    </select>
                  </Field>
                  <Field label="Anything we should know?"><textarea rows={3} className="field resize-none" value={form.message} onChange={set("message")} data-testid="reservation-form-message" placeholder="Celebrations, chef, spa, arrival time…" /></Field>
                  <button type="submit" disabled={sending} data-testid="reservation-form-submit-button" className="mt-2 bg-[var(--bone)] text-[var(--noir)] px-7 py-5 font-mono text-xs tracking-[0.18em] uppercase hover:bg-[var(--gold)] transition-colors duration-300 disabled:opacity-60">
                    {sending ? "Sending…" : "Send request"}
                  </button>
                  <p className="text-sm text-[var(--mist)]">No payment is taken now. Our team confirms availability and rates personally.</p>
                </form>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
