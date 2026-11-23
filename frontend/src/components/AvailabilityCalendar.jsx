import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { http, asList } from "../lib/api";

const DOW = ["M", "T", "W", "T", "F", "S", "S"];
export const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const dayClass = ({ booked, past, isEdge, inRange, selectable }) => {
  if (isEdge) return "bg-[var(--gold)] text-[#0b0b0b]";
  if (booked) return "bg-[#a8865c]/20 text-[var(--bronze)] line-through cursor-not-allowed";
  if (past) return "text-[#8a847a] cursor-not-allowed";
  if (inRange) return "bg-[#ee3d9c]/20 text-[var(--bone)]";
  return `text-[var(--stone)] ${selectable ? "hover:bg-white/10 cursor-pointer" : ""}`;
};

const Month = ({ year, month, isBooked, todayIso, value, onPick, selectable, canDepart }) => {
  const first = new Date(year, month, 1);
  const pad = (first.getDay() + 6) % 7;
  const days = new Date(year, month + 1, 0).getDate();
  const cells = [...Array(pad).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  return (
    <div data-testid={`calendar-month-${year}-${month + 1}`}>
      <p className="font-display text-xl text-[var(--bone)] mb-5">{first.toLocaleString("en-US", { month: "long" })} <span className="text-[var(--mist)]">{year}</span></p>
      <div className="grid grid-cols-7 gap-1 text-center">
        {DOW.map((d, i) => <span key={i} className="text-xs text-[var(--mist)] pb-2">{d}</span>)}
        {cells.map((d, i) => {
          if (!d) return <span key={i} />;
          const key = iso(new Date(year, month, d));
          const departOk = selectable && canDepart(key);
          const booked = isBooked(key) && !departOk;
          const past = key < todayIso;
          const isEdge = key === value?.start || key === value?.end;
          const inRange = value?.start && value?.end && key > value.start && key < value.end;
          const cls = `aspect-square grid place-items-center text-[14px] transition-colors ${dayClass({ booked, past, isEdge, inRange, selectable })}`;
          if (!selectable) return <span key={i} className={cls}>{d}</span>;
          return (
            <button type="button" key={i} disabled={booked || past} onClick={() => onPick(key)} data-testid={`calendar-day-${key}`} aria-label={key} aria-pressed={isEdge} className={cls}>
              {d}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const useBlocks = () => {
  const [blocks, setBlocks] = useState([]);
  useEffect(() => {
    http.get("/availability").then((r) => setBlocks(asList(r))).catch(() => setBlocks([]));
    return undefined;
  }, []);
  return blocks;
};

export const AvailabilityCalendar = ({ value, onChange, count = 3 }) => {
  const blocks = useBlocks();
  const [offset, setOffset] = useState(0);
  const selectable = typeof onChange === "function";
  const isBooked = useMemo(() => (k) => blocks.some((b) => k >= b.start && k <= b.end), [blocks]);
  const spansBooked = (a, b) => blocks.some((x) => a <= x.end && b > x.start);
  const canDepart = (k) => Boolean(value?.start && !value?.end && k > value.start && blocks.some((x) => x.start === k) && !spansBooked(value.start, k));
  const now = new Date();
  const todayIso = iso(now);
  const months = Array.from({ length: count }, (_, i) => new Date(now.getFullYear(), now.getMonth() + offset + i, 1));

  const onPick = (k) => {
    const { start, end } = value || {};
    if (!start || end || k <= start || spansBooked(start, k)) onChange({ start: k, end: "" });
    else onChange({ start, end: k });
  };

  return (
    <div data-testid="availability-calendar">
      <div className="flex items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[var(--stone)]">
          <span className="flex items-center gap-2"><span className="h-3 w-3 border border-[var(--line)]" />Available</span>
          <span className="flex items-center gap-2"><span className="h-3 w-3 bg-[#a8865c]/40" />Booked</span>
          {selectable && <span className="flex items-center gap-2"><span className="h-3 w-3 bg-[var(--gold)]" />Your dates</span>}
        </div>
        <div className="flex gap-2 shrink-0">
          <button type="button" disabled={offset === 0} onClick={() => setOffset((o) => Math.max(0, o - count))} data-testid="calendar-prev" aria-label="Previous months" className="h-11 w-11 grid place-items-center border border-[var(--line)] hover:border-[var(--gold)] disabled:opacity-30"><ArrowLeft className="h-4 w-4" /></button>
          <button type="button" disabled={offset >= 18} onClick={() => setOffset((o) => o + count)} data-testid="calendar-next" aria-label="Next months" className="h-11 w-11 grid place-items-center border border-[var(--line)] hover:border-[var(--gold)] disabled:opacity-30"><ArrowRight className="h-4 w-4" /></button>
        </div>
      </div>
      <div className={`grid gap-10 ${count === 3 ? "md:grid-cols-3" : "sm:grid-cols-2"}`}>
        {months.map((m) => (
          <Month key={iso(m)} year={m.getFullYear()} month={m.getMonth()} isBooked={isBooked} todayIso={todayIso} value={value} onPick={onPick} selectable={selectable} canDepart={canDepart} />
        ))}
      </div>
    </div>
  );
};
