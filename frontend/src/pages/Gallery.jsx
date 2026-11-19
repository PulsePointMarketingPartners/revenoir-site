import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { PageHero } from "../components/PageHero";
import { Lightbox } from "../components/Lightbox";
import { RoomTour } from "../components/RoomTour";
import { GALLERY } from "../data/gallery";
import { IMG } from "../data/content";

const FILTERS = [["all", "All"], ["interiors", "Interiors"], ["exteriors", "Exteriors"]];

export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const [idx, setIdx] = useState(null);
  const items = useMemo(() => (filter === "all" ? GALLERY : GALLERY.filter((g) => g.cat === filter)), [filter]);
  return (
    <main data-testid="gallery-page">
      <PageHero testId="gallery-hero" img={IMG.cliffs} lines={["Photos of the villa"]} intro="92 photos of the rooms, terraces, pool and the cliffs of Black Garden." />
      <RoomTour />
      <section className="mx-auto max-w-[1600px] px-6 lg:px-12 pt-8 pb-4"><h2 className="font-display text-3xl sm:text-4xl text-[var(--bone)]">All photos</h2></section>
      <section className="mx-auto max-w-[1600px] px-6 lg:px-12 pt-8 pb-20">
        <div className="flex flex-wrap items-center justify-between gap-6 mb-12 border-b border-[var(--line)] pb-6">
          <div className="flex gap-8">
            {FILTERS.map(([k, l]) => (
              <button key={k} onClick={() => setFilter(k)} data-testid={`gallery-filter-${k}`} className={`link-line font-mono text-xs tracking-[0.14em] uppercase ${filter === k ? "active text-[var(--bone)]" : "text-[var(--mist)] hover:text-[var(--bone)]"}`}>{l}</button>
            ))}
          </div>
          <span className="text-sm text-[var(--mist)]" data-testid="gallery-count">{items.length} photos</span>
        </div>
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [&>*]:mb-4" data-testid="gallery-grid">
          {items.map((g, i) => (
            <motion.button key={g.src} onClick={() => setIdx(i)} data-testid={`gallery-item-${i}`}
              initial={{ opacity: 0.3, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.9 }}
              className="group relative block w-full overflow-hidden break-inside-avoid">
              <img src={g.src} alt={`Villa Rêve Noir ${g.cat}`} loading="lazy" style={{ aspectRatio: `${g.w}/${g.h}` }} className="w-full object-cover" />
              <span className="absolute inset-0 bg-[#0e1012]/0 group-hover:bg-[#0e1012]/25 transition-colors duration-300" />
            </motion.button>
          ))}
        </div>
      </section>
      <Lightbox items={items} index={idx} onClose={() => setIdx(null)} onIndex={setIdx} />
    </main>
  );
}
