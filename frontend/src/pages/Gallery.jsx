import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { PageHero } from "../components/PageHero";
import { Lightbox } from "../components/Lightbox";
import { GALLERY } from "../data/gallery";
import { IMG } from "../data/content";

const FILTERS = [["all", "All"], ["interiors", "Interiors"], ["exteriors", "Exteriors"]];

export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const [idx, setIdx] = useState(null);
  const items = useMemo(() => (filter === "all" ? GALLERY : GALLERY.filter((g) => g.cat === filter)), [filter]);
  return (
    <main data-testid="gallery-page">
      <PageHero testId="gallery-hero" eyebrow="Gallery" img={IMG.cliffs} lines={["Perched above", <em key="c">coastal cliffs.</em>]} intro="Interiors shaped by thoughtful design and fine detail; exteriors that open to uninterrupted ocean views." />
      <section className="mx-auto max-w-[1600px] px-6 lg:px-12 py-20">
        <div className="flex flex-wrap items-center justify-between gap-6 mb-12 border-b border-[var(--line)] pb-6">
          <div className="flex gap-8">
            {FILTERS.map(([k, l]) => (
              <button key={k} onClick={() => setFilter(k)} data-testid={`gallery-filter-${k}`} className={`link-line font-mono text-xs tracking-[0.25em] uppercase ${filter === k ? "active text-[var(--bone)]" : "text-[var(--mist)] hover:text-[var(--bone)]"}`}>{l}</button>
            ))}
          </div>
          <span className="font-mono text-xs text-[var(--mist)]" data-testid="gallery-count">{items.length} frames</span>
        </div>
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [&>*]:mb-4" data-testid="gallery-grid">
          {items.map((g, i) => (
            <motion.button key={g.src} onClick={() => setIdx(i)} data-testid={`gallery-item-${i}`}
              initial={{ opacity: 0.3, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.9 }}
              className="group relative block w-full overflow-hidden break-inside-avoid">
              <img src={g.src} alt={`Villa Rêve Noir ${g.cat}`} loading="lazy" style={{ aspectRatio: `${g.w}/${g.h}` }} className="w-full object-cover transition-transform duration-[1.4s] group-hover:scale-[1.05]" />
              <span className="absolute inset-0 bg-[#0b0c0e]/0 group-hover:bg-[#0b0c0e]/30 transition-colors duration-500" />
              <span className="absolute bottom-4 left-4 font-mono text-[11px] tracking-[0.25em] uppercase text-[var(--bone)] opacity-0 group-hover:opacity-100 transition-opacity duration-500">{g.cat} · {String(i + 1).padStart(2, "0")}</span>
            </motion.button>
          ))}
        </div>
      </section>
      <Lightbox items={items} index={idx} onClose={() => setIdx(null)} onIndex={setIdx} />
    </main>
  );
}
