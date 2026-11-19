import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MaskLines, introDelay } from "./Reveal";

export const PageHero = ({ eyebrow, lines, intro, img, testId }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  return (
    <section ref={ref} className="relative min-h-[78vh] flex items-end overflow-hidden" data-testid={testId}>
      {img && (
        <motion.div style={{ y }} className="absolute inset-0">
          <motion.img src={img} alt="" className="h-full w-full object-cover" initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }} />
        </motion.div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--noir)] via-[#0b0c0e]/55 to-black/30" />
      <div className="relative mx-auto w-full max-w-[1600px] px-6 lg:px-12 pb-16 pt-40">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-6 font-display text-5xl sm:text-6xl lg:text-[88px] leading-[0.95] text-[var(--bone)]">
          <MaskLines lines={lines} delay={introDelay()} />
        </h1>
        {intro && <p className="mt-8 max-w-xl text-base md:text-lg text-[var(--stone)] leading-relaxed">{intro}</p>}
      </div>
    </section>
  );
};
