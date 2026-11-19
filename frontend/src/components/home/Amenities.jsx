import { useState } from "react";
import { motion } from "framer-motion";
import { Reveal } from "../Reveal";
import { AMENITIES, IMG } from "../../data/content";

const PICS = [IMG.kitchen, IMG.suite, IMG.living];

export const Amenities = () => {
  const [active, setActive] = useState(0);
  return (
    <section className="relative bg-[var(--noir-2)] border-y border-[var(--line)] py-28 lg:py-40" data-testid="amenities-section">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12 grid lg:grid-cols-12 gap-14">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow">03 — Amenities</p>
            <h2 className="mt-6 font-display text-4xl sm:text-5xl text-[var(--bone)]">Every comfort, <em>considered.</em></h2>
            <div className="relative mt-12 aspect-[4/5] overflow-hidden" data-testid="amenities-spotlight">
              {PICS.map((p, i) => (
                <motion.img key={p} src={p} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover"
                  animate={{ opacity: active === i ? 1 : 0, scale: active === i ? 1 : 1.08 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }} />
              ))}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_35%,rgba(11,12,14,0.65))]" />
              <span className="absolute bottom-5 left-5 font-mono text-[11px] tracking-[0.25em] uppercase text-[var(--bone)]">{AMENITIES[active].title}</span>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7 space-y-6">
          {AMENITIES.map((g, gi) => (
            <Reveal key={g.title} delay={gi * 0.05}>
              <div onMouseEnter={() => setActive(gi)} onClick={() => setActive(gi)} data-testid={`amenity-group-${gi}`}
                className={`border p-8 sm:p-10 transition-colors duration-700 cursor-default ${active === gi ? "border-[#d8b98c]/40 bg-[var(--noir)]" : "border-[var(--line)]"}`}>
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-3xl sm:text-4xl text-[var(--bone)]">{g.title}</h3>
                  <span className="font-mono text-xs text-[var(--gold)]">{String(g.items.length).padStart(2, "0")}</span>
                </div>
                <ul className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-3">
                  {g.items.map((it) => <li key={it} className="text-sm text-[var(--stone)] flex gap-3"><span className="mt-2 h-px w-3 bg-[var(--gold)] shrink-0" />{it}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
