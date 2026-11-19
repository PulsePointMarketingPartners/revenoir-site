import { ArrowUpRight } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/Reveal";
import { AvailabilityCalendar } from "../components/AvailabilityCalendar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { SEASONS, POLICIES, IMG } from "../data/content";
import { useReserve } from "../components/ReserveProvider";

const SeasonCard = ({ s, i, onReserve }) => (
  <Reveal delay={i * 0.08} className={`flex flex-col border p-8 sm:p-10 ${s.key === "festive" ? "border-[#d8b98c]/50 bg-[var(--noir-2)]" : "border-[var(--line)]"}`} data-testid={`rates-card-${s.key}-season`}>
    <span className="font-mono text-xs text-[var(--gold)]">0{i + 1}</span>
    <h3 className="mt-6 font-display text-4xl text-[var(--bone)]">{s.name}</h3>
    <ul className="mt-6 space-y-1">{s.periods.map((p) => <li key={p} className="text-[var(--stone)]">{p}</li>)}</ul>
    <div className="mt-8 border-t border-[var(--line)] pt-6">
      <p className="field-label">Daily rate</p>
      <p className="mt-2 font-display text-2xl italic text-[var(--bone)]">Inquire for pricing</p>
      <p className="mt-4 text-sm text-[var(--gold)]">{s.min}</p>
      {s.notes.map((n) => <p key={n} className="mt-2 text-sm text-[var(--stone)]">{n}</p>)}
    </div>
    <button onClick={onReserve} data-testid={`rates-card-${s.key}-inquire`} className="group mt-auto pt-10 inline-flex items-center gap-3 eyebrow text-[var(--bone)] self-start">
      Inquire <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
    </button>
  </Reveal>
);

export default function Rates() {
  const { openReserve } = useReserve();
  return (
    <main data-testid="rates-page">
      <PageHero testId="rates-hero" eyebrow="Rates & availability" img={IMG.pool} lines={["Rêve Noir", <em key="r">rates.</em>]}
        intro="Make Rêve Noir the only choice for your next luxurious, serene haven. Request a reservation for the most suitable time for your getaway. We are quite accommodating." />
      <section className="mx-auto max-w-[1600px] px-6 lg:px-12 py-24">
        <div className="grid md:grid-cols-3 gap-4">
          {SEASONS.map((s, i) => <SeasonCard key={s.key} s={s} i={i} onReserve={() => openReserve()} />)}
        </div>
      </section>
      <section className="border-y border-[var(--line)] bg-[var(--noir-2)] py-24">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
          <p className="eyebrow">Check availability</p>
          <h2 className="mt-6 mb-14 font-display text-4xl sm:text-5xl text-[var(--bone)]">The <em>calendar.</em></h2>
          <AvailabilityCalendar />
          <button onClick={() => openReserve()} data-testid="rates-reserve-button" className="group mt-14 inline-flex items-center gap-4 bg-[var(--bone)] text-[var(--noir)] px-7 py-4 font-mono text-xs tracking-[0.25em] uppercase hover:bg-[var(--gold)] transition-colors duration-500">
            Submit reservation request <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
          </button>
        </div>
      </section>
      <section className="mx-auto max-w-[1100px] px-6 lg:px-12 py-24" data-testid="policies-section">
        <p className="eyebrow">Policies</p>
        <h2 className="mt-6 mb-12 font-display text-4xl sm:text-5xl text-[var(--bone)]">The <em>fine print.</em></h2>
        <Tabs defaultValue="rates">
          <TabsList className="h-auto w-full flex flex-wrap justify-start gap-2 bg-transparent p-0 mb-10">
            {POLICIES.map((p) => (
              <TabsTrigger key={p.key} value={p.key} data-testid={`policy-tab-${p.key}`} className="border border-[var(--line)] px-5 py-3 font-mono text-[11px] tracking-[0.2em] uppercase text-[var(--stone)] data-[state=active]:bg-[var(--bone)] data-[state=active]:text-[var(--noir)]">{p.label}</TabsTrigger>
            ))}
          </TabsList>
          {POLICIES.map((p) => (
            <TabsContent key={p.key} value={p.key} data-testid={`policy-panel-${p.key}`} className="space-y-5">
              {p.body.map((b) => <p key={b} className="text-base md:text-lg text-[var(--stone)] leading-relaxed">{b}</p>)}
            </TabsContent>
          ))}
        </Tabs>
        <p className="mt-12 font-display text-2xl italic text-[var(--bone)]">Contact us to secure your reservation.</p>
      </section>
    </main>
  );
}
