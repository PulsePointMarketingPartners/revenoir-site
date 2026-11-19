import { Reveal, ClipImage } from "../Reveal";
import { IMG, DETAILS } from "../../data/content";

const Card = ({ className = "", children, testId, delay = 0 }) => (
  <Reveal delay={delay} className={`group relative border border-[var(--line)] bg-[var(--noir-2)] p-8 hover:border-[#d8b98c]/40 transition-colors duration-700 ${className}`} data-testid={testId}>
    {children}
  </Reveal>
);

const Stat = ({ n, unit, label }) => (
  <>
    <p className="field-label">{label}</p>
    <p className="mt-auto font-display text-6xl lg:text-7xl text-[var(--bone)] leading-none">{n}<span className="text-2xl text-[var(--gold)] ml-2 italic">{unit}</span></p>
  </>
);

export const Bento = () => (
  <section className="mx-auto max-w-[1600px] px-6 lg:px-12 pb-28 lg:pb-40 pt-16" data-testid="details-bento">
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
      <div>
        <p className="eyebrow">02 — Details</p>
        <h2 className="mt-6 font-display text-4xl sm:text-5xl text-[var(--bone)]">The house, <em>in measure.</em></h2>
      </div>
      <p className="max-w-sm text-[var(--stone)]">Four bedrooms and five-and-a-half baths across two floors — each with its own feel, consistent in quality.</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4 lg:auto-rows-[230px]">
      <ClipImage src={IMG.pool} alt="Full-lap infinity pool overlooking the sea" className="md:col-span-6 lg:col-span-7 lg:row-span-2 aspect-[4/3] lg:aspect-auto" testId="bento-pool-image" />
      <Card className="md:col-span-3 lg:col-span-5 flex flex-col min-h-[220px]" testId="bento-sqft"><Stat n="7,200" unit="sq ft" label="Indoor space · multiple decks & patios" /></Card>
      <Card className="md:col-span-3 lg:col-span-5 flex flex-col min-h-[220px]" testId="bento-suites" delay={0.08}>
        <p className="field-label">Suites</p>
        <div className="mt-auto grid grid-cols-2 gap-6">
          <div><p className="font-display text-3xl text-[var(--bone)]">Main floor</p><p className="text-sm text-[var(--stone)] mt-2">One king & two queen suites</p></div>
          <div><p className="font-display text-3xl text-[var(--bone)]">Upper floor</p><p className="text-sm text-[var(--stone)] mt-2">King suite, his & her baths, kitchenette</p></div>
        </div>
      </Card>
      <ClipImage src={IMG.bath} alt="Marble bathroom" className="md:col-span-2 lg:col-span-4 aspect-[4/3] lg:aspect-auto" testId="bento-bath-image" />
      <Card className="md:col-span-2 lg:col-span-4 flex flex-col min-h-[220px]" testId="bento-baths" delay={0.08}><Stat n="5" unit="marble baths" label="Double sinks · soaking tub · walk-in showers" /></Card>
      <Card className="md:col-span-2 lg:col-span-4 flex flex-col min-h-[220px]" testId="bento-guests" delay={0.16}><Stat n="8" unit="guests max" label="Pool & jacuzzi · premium kitchen" /></Card>
    </div>
    <ul className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-5" data-testid="details-list">
      {DETAILS.map((d, i) => (
        <Reveal as="li" key={d} delay={i * 0.04} className="flex gap-4 text-sm text-[var(--stone)] border-t border-[var(--line)] pt-5">
          <span className="font-mono text-[11px] text-[var(--gold)] pt-0.5">{String(i + 1).padStart(2, "0")}</span>{d}
        </Reveal>
      ))}
    </ul>
  </section>
);
