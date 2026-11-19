import { motion } from "framer-motion";

export const Preloader = () => (
  <motion.div
    className="fixed inset-0 z-[100] bg-[var(--noir)] grid place-items-center pointer-events-none"
    initial={{ y: 0 }}
    animate={{ y: "-100%" }}
    transition={{ delay: 1.3, duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
    data-testid="preloader"
  >
    <div className="flex flex-col items-center">
      <motion.img
        src="/images/logo-mark.png" alt="" className="h-16 w-auto"
        initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }}
        transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
      />
      <motion.span className="mt-6 font-mono text-[11px] tracking-[0.6em] uppercase text-[var(--mist)]"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.6 }}>
        Rêve Noir
      </motion.span>
    </div>
  </motion.div>
);
