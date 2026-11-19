import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MaskLines } from "../Reveal";
import { IMG } from "../../data/content";
import { useReserve } from "../ReserveProvider";

export const Hero = () => {
  const { openReserve } = useReserve();
  return (
    <section className="relative min-h-[100svh] overflow-hidden" data-testid="hero-section">
      <motion.img src={IMG.hero} alt="Villa Rêve Noir infinity pool at twilight" className="absolute inset-0 h-full w-full object-cover"
        initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }} />
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--noir)] via-[#0e1012]/20 to-[#0e1012]/10" />
      <div className="relative min-h-[100svh] mx-auto max-w-[1600px] px-6 lg:px-12 flex flex-col justify-end pt-32 pb-16 sm:pb-24">
        <h1 data-testid="hero-title" className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-[var(--bone)] max-w-4xl">
          <MaskLines delay={0.2} stagger={0.12} lines={["A private four-bedroom", "oceanfront villa in Anguilla"]} />
        </h1>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.9 }}>
          <p className="mt-6 max-w-xl text-base md:text-lg text-[var(--stone)] leading-relaxed">
            Built in 2024 in Black Garden. 7,200 sq ft over two floors, a full-lap infinity pool and jacuzzi, and room for up to 8 guests.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <button onClick={() => openReserve()} data-testid="hero-reserve-cta" className="bg-[var(--bone)] text-[var(--noir)] px-7 py-4 font-mono text-xs tracking-[0.18em] uppercase hover:bg-[var(--gold)] transition-colors duration-300">
              Request your dates
            </button>
            <Link to="/gallery" data-testid="hero-explore-gallery-cta" className="border border-[#f3f4f2]/50 px-7 py-4 font-mono text-xs tracking-[0.18em] uppercase text-[var(--bone)] hover:border-[var(--bone)] transition-colors duration-300">
              See the photos
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
