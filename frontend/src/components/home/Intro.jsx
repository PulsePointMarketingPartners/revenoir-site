import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal, ClipImage, MaskLines } from "../Reveal";
import { IMG } from "../../data/content";

export const Intro = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);
  return (
    <section ref={ref} className="relative mx-auto max-w-[1600px] px-6 lg:px-12 py-28 lg:py-44" data-testid="intro-section">
      <div className="grid lg:grid-cols-12 gap-14 lg:gap-8 items-start">
        <div className="lg:col-span-5 lg:pt-20">
          <p className="eyebrow">01 — Spectacular Views</p>
          <h2 className="mt-8 font-display text-4xl sm:text-5xl lg:text-6xl text-[var(--bone)] leading-[1.02]">
            <MaskLines inView lines={["Splendor,", <em key="s">serenity</em>, "& the open sea."]} />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-10 text-base md:text-lg text-[var(--stone)] leading-relaxed max-w-lg">
              7,000 square feet of modern luxury located in Anguilla, the hidden gem of the Caribbean. Rêve Noir is a private villa nestled within the expansive landscape of Black Garden and envelops you in splendor and serenity. Secluded from the noise of the world, this is the ultimate relaxing vacation destination.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="mt-8 text-sm text-[var(--mist)] max-w-md border-l border-[#d8b98c]/50 pl-5">Designed by Anguillian architect Raoul Vanterpool, with floor-to-ceiling windows that frame the horizon from every room.</p>
          </Reveal>
        </div>
        <div className="lg:col-span-7 relative">
          <ClipImage src={IMG.aerial} alt="Aerial view of Villa Rêve Noir above the cliffs at sunset" className="aspect-[4/3] lg:aspect-[5/4]" testId="intro-image-main" />
          <motion.div style={{ y }} className="absolute -bottom-16 -left-4 sm:-left-16 w-[46%] sm:w-[38%] border-[6px] border-[var(--noir)]">
            <ClipImage src={IMG.deck} alt="Ocean terrace" className="aspect-[3/4]" testId="intro-image-inset" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
