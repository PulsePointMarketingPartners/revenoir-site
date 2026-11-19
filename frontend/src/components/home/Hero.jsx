import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { MaskLines, introDelay } from "../Reveal";
import { IMG } from "../../data/content";
import { useReserve } from "../ReserveProvider";

const STATS = [["7,200", "sq ft"], ["4", "suites"], ["8", "guests"], ["2024", "built"]];

export const Hero = () => {
  const ref = useRef(null);
  const { openReserve } = useReserve();
  const d = introDelay();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [2.5, -2.5]), { stiffness: 60, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-3.5, 3.5]), { stiffness: 60, damping: 20 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section ref={ref} onMouseMove={onMove} className="relative min-h-[100svh] overflow-hidden [perspective:1400px]" data-testid="hero-section">
      <motion.div style={{ y }} className="absolute inset-0">
        <motion.div style={{ rotateX: rx, rotateY: ry }} className="absolute -inset-[4%]">
          <motion.img src={IMG.hero} alt="Villa Rêve Noir infinity pool at twilight" className="h-full w-full object-cover"
            initial={{ scale: 1.25 }} animate={{ scale: 1.04 }} transition={{ duration: 3, delay: d - 0.4, ease: [0.22, 1, 0.36, 1] }} />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--noir)] via-[#0b0c0e]/30 to-black/50" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,transparent_20%,rgba(11,12,14,0.55)_75%)]" />

      <motion.div style={{ y: textY, opacity: fade }} className="relative min-h-[100svh] mx-auto max-w-[1600px] px-6 lg:px-12 flex flex-col justify-end pt-32 pb-14 sm:pb-20">
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: d, duration: 0.8 }}>
          Black Garden · Anguilla
        </motion.p>
        <h1 data-testid="hero-title" className="mt-6 font-display text-[clamp(2.75rem,min(13vw,14vh),7.75rem)] leading-[0.9] text-[var(--bone)]">
          <MaskLines delay={d + 0.1} stagger={0.14} lines={["Your private", <em key="e" className="text-[var(--gold)]">luxury retreat</em>, "in Anguilla."]} />
        </h1>
        <div className="mt-10 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: d + 0.7, duration: 1 }} className="max-w-md">
            <p className="text-base md:text-lg text-[var(--stone)] leading-relaxed">Exquisite four-bedroom oceanfront villa built in 2024 — secluded from the noise of the world.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => openReserve()} data-testid="hero-reserve-cta" className="group inline-flex items-center gap-4 bg-[var(--bone)] text-[var(--noir)] px-7 py-4 font-mono text-xs tracking-[0.25em] uppercase hover:bg-[var(--gold)] transition-colors duration-500">
                Reservation request <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
              </button>
              <Link to="/gallery" data-testid="hero-explore-gallery-cta" className="inline-flex items-center gap-3 border border-[#ece2d0]/40 px-7 py-4 font-mono text-xs tracking-[0.25em] uppercase text-[var(--bone)] hover:border-[var(--bone)] transition-colors duration-500">
                View gallery
              </Link>
            </div>
          </motion.div>
          <motion.dl initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: d + 0.9, duration: 1 }} className="grid grid-cols-4 gap-4 sm:gap-10 border-t border-[var(--line)] pt-6" data-testid="hero-stats">
            {STATS.map(([n, l]) => (
              <div key={l}>
                <dt className="font-display text-3xl sm:text-4xl text-[var(--bone)]">{n}</dt>
                <dd className="font-mono text-[11px] tracking-[0.2em] uppercase text-[var(--mist)] mt-1">{l}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </motion.div>
      <motion.div className="absolute right-6 lg:right-12 top-1/2 hidden md:flex flex-col items-center gap-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: d + 1.2 }}>
        <span className="font-mono text-[11px] tracking-[0.3em] uppercase text-[var(--stone)] [writing-mode:vertical-rl]">Scroll</span>
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2.4 }}><ArrowDown className="h-4 w-4 text-[var(--gold)]" /></motion.span>
      </motion.div>
    </section>
  );
};
