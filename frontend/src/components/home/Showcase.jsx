import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { IMG } from "../../data/content";
import { useReserve } from "../ReserveProvider";
import { Reveal } from "../Reveal";
import { GoogleBadge } from "../GoogleReviews";

const PICS = [
  [IMG.cliffs, "Aerial view of the villa on the cliffs", "col-span-2 row-span-2"],
  [IMG.entry, "Front entrance", ""],
  [IMG.dining, "Dining table set for dinner", ""],
  [IMG.bedroom, "Guest bedroom with ocean view", ""],
  [IMG.lounge, "Pool deck lounge", ""],
];

export const Showcase = () => (
  <section className="border-t border-[var(--line)] py-28 lg:py-40" data-testid="showcase-section">
    <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
        <Reveal>
          <h2 className="font-display text-3xl sm:text-4xl text-[var(--bone)]">Photos</h2>
          <p className="mt-5 text-base text-[var(--stone)] max-w-md leading-relaxed">Interiors, terraces and the coastline around Black Garden.</p>
        </Reveal>
        <Link to="/gallery" data-testid="showcase-gallery-link" className="tap inline-flex items-center gap-2 eyebrow text-[var(--bone)] link-line self-start sm:self-auto">See all 92 photos <ArrowUpRight className="h-4 w-4" /></Link>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:auto-rows-[260px]">
        {PICS.map(([src, alt, span]) => (
          <div key={src} className={`overflow-hidden aspect-[4/3] lg:aspect-auto ${span}`}>
            <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const FinalCta = () => {
  const { openReserve } = useReserve();
  return (
    <section className="relative overflow-hidden" data-testid="final-cta-section">
      <img src={IMG.twilight} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-[#0b0b0b]/70" />
      <div className="relative mx-auto max-w-[1600px] w-full px-6 lg:px-12 py-32 lg:py-44">
        <h2 className="font-display text-4xl sm:text-5xl text-[var(--bone)] max-w-2xl">Plan your stay</h2>
        <p className="mt-6 max-w-lg text-base md:text-lg text-[var(--stone)] leading-relaxed">Tell us your dates and group size. Our team replies personally with availability and rates.</p>
        <button onClick={() => openReserve()} data-testid="final-cta-reserve-button" className="mt-10 bg-[var(--bone)] text-[var(--noir)] px-8 py-5 font-mono text-xs tracking-[0.18em] uppercase hover:bg-[var(--gold)] transition-colors duration-300">
          Request your dates
        </button>
        <div className="mt-10"><GoogleBadge testId="home-google-badge" /></div>
      </div>
    </section>
  );
};
