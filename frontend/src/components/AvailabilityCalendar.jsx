import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { http, asList } from "../lib/api";

const DOW = ["M", "T", "W", "T", "F", "S", "S"];
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const Month = ({ year, month, isBooked, todayIso }) => {
  const first = new Date(year, month, 1);
  const pad = (first.getDay() + 6) % 7;
  const days = new Date(year, month + 1, 0).getDate();
  const cells = [...Array(pad).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  return (
    <div data-testid={`calendar-month-${year}-${month + 1}`}>
      <p className="font-display text-2xl text-[var(--bone)] mb-5">{first.toLocaleString("en-US", { month: "long" })} <span className="text-[var(--mist)]">{year}</span></p>
      <div className="grid grid-cols-7 gap-1 text-center">
        {DOW.map((d, i) => <span key={i} className="font-mono text-[11px] text-[var(--mist)] pb-2">{d}</span>)}
        {cells.map((d, i) => {
          if (!d) return <span key={i} />;
          const key = iso(new Date(year, month, d));
          const booked = isBooked(key);
          const past = key < todayIso;
          return (
            <span key={i} className={`aspect-square grid place-items-center text-[13px] transition-colors ${booked ? "bg-[#d8b98c]/15 text-[var(--gold)] line-through" : past ? "text-[#5f5b55]" : "text-[var(--stone)] hover:bg-white/5"}`}>
              {d}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const AvailabilityCalendar = () => {
  const [blocks, setBlocks] = useState([]);
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    http.get("/availability").then((r) => setBlocks(asList(r))).catch(() => setBlocks([]));
    return undefined;
  }, []);
  const isBooked = useMemo(() => (k) => blocks.some((b) => k >= b.start && k <= b.end), [blocks]);
  const now = new Date();
  const todayIso = iso(now);
  const months = [0, 1, 2].map((i) => new Date(now.getFullYear(), now.getMonth() + offset + i, 1));
  return (
    <div data-testid="availability-calendar">
      <div className="flex items-center justify-between mb-10">
        <div className="flex gap-6 text-xs font-mono tracking-[0.15em] uppercase text-[var(--stone)]">
          <span className="flex items-center gap-2"><span className="h-3 w-3 border border-[var(--line)]" />Available</span>
          <span className="flex items-center gap-2"><span className="h-3 w-3 bg-[#d8b98c]/40" />Booked</span>
        </div>
        <div className="flex gap-2">
          <button disabled={offset === 0} onClick={() => setOffset((o) => Math.max(0, o - 3))} data-testid="calendar-prev" aria-label="Previous months" className="h-11 w-11 grid place-items-center border border-[var(--line)] hover:border-[var(--gold)] disabled:opacity-30"><ArrowLeft className="h-4 w-4" /></button>
          <button disabled={offset >= 12} onClick={() => setOffset((o) => o + 3)} data-testid="calendar-next" aria-label="Next months" className="h-11 w-11 grid place-items-center border border-[var(--line)] hover:border-[var(--gold)] disabled:opacity-30"><ArrowRight className="h-4 w-4" /></button>
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-12">
        {months.map((m) => <Month key={iso(m)} year={m.getFullYear()} month={m.getMonth()} isBooked={isBooked} todayIso={todayIso} />)}
      </div>
    </div>
  );
};
