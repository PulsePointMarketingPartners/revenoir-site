import { useState } from "react";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/Reveal";
import { AvailabilityCalendar } from "../components/AvailabilityCalendar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { SEASONS, POLICIES, IMG, money } from "../data/content";
import { useReserve } from "../components/ReserveProvider";

const SeasonRow = ({ s, onReserve }) => (
  <Reveal className="grid md:grid-cols-12 gap-4 md:gap-8 py-10 border-t border-[var(--line)]" data-testid={`rates-card-${s.key}-season`}>
    <h3 className="md:col-span-3 font-display text-2xl sm:text-3xl text-[var(--bone)]">{s.name}</h3>
    <div className="md:col-span-3 text-base text-[var(--stone)] space-y-1">{s.periods.map((p) => <p key={p}>{p}</p>)}</div>
    <div className="md:col-span-4 text-base text-[var(--stone)] space-y-2">
      <p className="text-[var(--bone)]">{s.min}</p>
      {s.notes.map((n) => <p key={n}>{n}</p>)}
    </div>
    <div className="md:col-span-2 md:text-right">
      <p className="field-label">Daily rate</p>
      <p className="mt-1 font-display text-2xl text-[var(--bone)]" data-testid={`rates-card-${s.key}-price`}>{money(s.rate)}<span className="text-base text-[var(--mist)]"> / night</span></p>
      <button onClick={onReserve} data-testid={`rates-card-${s.key}-inquire`} className="tap mt-2 eyebrow link-line">Inquire</button>
    </div>
  </Reveal>
);

export default function Rates() {
  const { openReserve } = useReserve();
  const [range, setRange] = useState({ start: "", end: "" });
  return (
    <main data-testid="rates-page">
      <PageHero testId="rates-hero" img={IMG.pool} lines={["Rates and availability"]}
        intro="Make Rêve Noir the only choice for your next luxurious, serene haven. Request a reservation for the most suitable time for your getaway. We are quite accommodating." />
      <section className="mx-auto max-w-[1600px] px-6 lg:px-12 py-24">
        <h2 className="font-display text-3xl sm:text-4xl text-[var(--bone)]">Seasons</h2>
        <p className="mt-4 mb-10 text-base text-[var(--stone)]">Rates are per night for exclusive use of the villa, in US dollars, before the 13% government tax and 10% service charge.</p>
        <div className="border-b border-[var(--line)]">
          {SEASONS.map((s) => <SeasonRow key={s.key} s={s} onReserve={() => openReserve()} />)}
        </div>
      </section>
      <section className="border-y border-[var(--line)] bg-[var(--noir-2)] py-24">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
          <h2 className="font-display text-3xl sm:text-4xl text-[var(--bone)]">Availability</h2>
          <p className="mt-4 mb-12 text-base text-[var(--stone)]">Tap your arrival date, then your departure date.</p>
          <AvailabilityCalendar value={range} onChange={setRange} />
          <div className="mt-14 flex flex-wrap items-center gap-6">
            <button onClick={() => openReserve(range.start && range.end ? { check_in: range.start, check_out: range.end } : {})} data-testid="rates-reserve-button" className="bg-[var(--bone)] text-[var(--noir)] px-7 py-4 font-mono text-xs tracking-[0.18em] uppercase hover:bg-[var(--gold)] transition-colors duration-300">
              {range.start && range.end ? "Request these dates" : "Request your dates"}
            </button>
            {range.start && <p className="text-base text-[var(--stone)]" data-testid="rates-selected-range">{range.start}{range.end ? ` to ${range.end}` : ", now choose departure"}</p>}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1100px] px-6 lg:px-12 py-24" data-testid="policies-section">
        <h2 className="mb-10 font-display text-3xl sm:text-4xl text-[var(--bone)]">Policies</h2>
        <Tabs defaultValue="rates">
          <TabsList className="h-auto w-full flex flex-wrap justify-start gap-2 bg-transparent p-0 mb-10">
            {POLICIES.map((p) => (
              <TabsTrigger key={p.key} value={p.key} data-testid={`policy-tab-${p.key}`} className="border border-[var(--line)] px-5 py-3 font-mono text-xs tracking-[0.12em] uppercase text-[var(--stone)] data-[state=active]:bg-[var(--bone)] data-[state=active]:text-[var(--noir)]">{p.label}</TabsTrigger>
            ))}
          </TabsList>
          {POLICIES.map((p) => (
            <TabsContent key={p.key} value={p.key} data-testid={`policy-panel-${p.key}`} className="space-y-5">
              {p.body.map((b) => <p key={b} className="text-base md:text-lg text-[var(--stone)] leading-relaxed">{b}</p>)}
            </TabsContent>
          ))}
        </Tabs>
        <p className="mt-12 text-lg text-[var(--bone)]">Contact us to secure your reservation.</p>
      </section>
    </main>
  );
}
