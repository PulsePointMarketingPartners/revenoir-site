import { MARQUEE } from "../data/content";

const Row = () => (
  <div className="flex shrink-0 items-center">
    {MARQUEE.map((w, i) => (
      <span key={i} className="flex items-center">
        <span className={`font-display text-5xl sm:text-7xl px-8 whitespace-nowrap ${i % 2 ? "italic text-[var(--gold)]" : "text-[var(--bone)]"}`}>{w}</span>
        <img src="/images/logo-mark.png" alt="" className="h-5 w-auto opacity-40" />
      </span>
    ))}
  </div>
);

export const Marquee = () => (
  <section className="marquee relative border-y border-[var(--line)] py-10 overflow-hidden" data-testid="editorial-marquee" aria-label="Villa highlights">
    <div className="marquee-track flex w-max"><Row /><Row /></div>
  </section>
);
