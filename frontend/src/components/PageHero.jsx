import { motion } from "framer-motion";
import { MaskLines, introDelay } from "./Reveal";

export const PageHero = ({ lines, intro, img, testId }) => {
  return (
    <section className="relative min-h-[62vh] flex items-end overflow-hidden" data-testid={testId}>
      {img && (
        <div className="absolute inset-0">
          <motion.img src={img} alt="" className="h-full w-full object-cover" initial={{ scale: 1.06 }} animate={{ scale: 1 }} transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }} />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--noir)] via-[#0b0b0b]/55 to-black/30" />
      <div className="relative mx-auto w-full max-w-[1600px] px-6 lg:px-12 pb-16 pt-40">
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-[var(--bone)] max-w-4xl">
          <MaskLines lines={lines} delay={introDelay()} />
        </h1>
        {intro && <p className="mt-8 max-w-xl text-base md:text-lg text-[var(--stone)] leading-relaxed">{intro}</p>}
      </div>
    </section>
  );
};
