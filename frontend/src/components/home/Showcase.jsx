import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { IMG } from "../../data/content";
import { useReserve } from "../ReserveProvider";
import { MaskLines } from "../Reveal";

const COLS = [[IMG.entry, IMG.lounge], [IMG.cliffs, IMG.bedroom], [IMG.dining, IMG.drone4]];

const Col = ({ imgs, y }) => (
  <motion.div style={{ y }} className="flex flex-col gap-4">
    {imgs.map((src) => (
      <div key={src} className="overflow-hidden aspect-[3/4]"><img src={src} alt="" loading="lazy" className="h-full w-full object-cover hover:scale-105 transition-transform duration-[1.4s]" /></div>
    ))}
  </motion.div>
);

export const Showcase = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], ["8%", "-12%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  return (
    <section ref={ref} className="relative overflow-hidden border-t border-[var(--line)] py-28 lg:py-40" data-testid="showcase-section">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12 grid lg:grid-cols-12 gap-14 items-center">
        <div className="lg:col-span-4">
          <p className="eyebrow">05 — Inside & out</p>
          <h2 className="mt-6 font-display text-4xl sm:text-5xl text-[var(--bone)]">Ninety-two frames<br /><em>of quiet luxury.</em></h2>
          <p className="mt-8 text-[var(--stone)] max-w-sm">Clean lines and bold angles, balanced by earthy tones and the soothing rhythm of waves in the distance.</p>
          <Link to="/gallery" data-testid="showcase-gallery-link" className="mt-10 inline-flex items-center gap-3 eyebrow text-[var(--bone)] link-line">Enter the gallery <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
        <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-4 h-[560px] sm:h-[720px] overflow-hidden">
          <Col imgs={COLS[0]} y={y1} />
          <Col imgs={COLS[1]} y={y2} />
          <div className="hidden sm:block"><Col imgs={COLS[2]} y={y1} /></div>
        </div>
      </div>
    </section>
  );
};

export const FinalCta = () => {
  const { openReserve } = useReserve();
  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden" data-testid="final-cta-section">
      <img src={IMG.twilight} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-[#0b0c0e]/65" />
      <div className="relative mx-auto max-w-[1600px] w-full px-6 lg:px-12 py-28 text-center">
        <p className="eyebrow">Enjoy</p>
        <h2 className="mt-6 font-display text-[18vw] sm:text-[140px] leading-[0.85] text-[var(--bone)]">
          <MaskLines inView lines={[<em key="a">Anguilla</em>]} />
        </h2>
        <button onClick={() => openReserve()} data-testid="final-cta-reserve-button" className="group mt-12 inline-flex items-center gap-4 bg-[var(--bone)] text-[var(--noir)] px-8 py-5 font-mono text-xs tracking-[0.25em] uppercase hover:bg-[var(--gold)] transition-colors duration-500">
          Request your dates <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
        </button>
      </div>
    </section>
  );
};
