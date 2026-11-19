import { Reveal } from "../Reveal";
import { AMENITIES } from "../../data/content";

export const Amenities = () => (
  <section className="bg-[var(--noir-2)] border-y border-[var(--line)] py-28 lg:py-36" data-testid="amenities-section">
    <div className="mx-auto max-w-[1600px] px-6 lg:px-12 grid lg:grid-cols-12 gap-12">
      <Reveal className="lg:col-span-3">
        <h2 className="font-display text-3xl sm:text-4xl text-[var(--bone)]">Amenities</h2>
        <p className="mt-5 text-base text-[var(--stone)] leading-relaxed">Included with every stay.</p>
      </Reveal>
      <div className="lg:col-span-9 grid md:grid-cols-3 gap-10 md:gap-8">
        {AMENITIES.map((g, gi) => (
          <Reveal key={g.title} delay={gi * 0.05} className="border-t border-[var(--line)] pt-6" data-testid={`amenity-group-${gi}`}>
            <h3 className="font-display text-xl text-[var(--bone)]">{g.title}</h3>
            <ul className="mt-5 space-y-3">
              {g.items.map((it) => <li key={it} className="text-base text-[var(--stone)] leading-snug">{it}</li>)}
            </ul>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
