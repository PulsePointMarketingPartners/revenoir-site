import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowLeft, ArrowRight } from "lucide-react";
import { getLenis } from "./SmoothScroll";

export const Lightbox = ({ items, index, onClose, onIndex }) => {
  const open = index !== null && index >= 0;

  useEffect(() => {
    if (!open) return undefined;
    getLenis()?.stop();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((index + 1) % items.length);
      if (e.key === "ArrowLeft") onIndex((index - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); getLenis()?.start(); };
  }, [open, index, items.length, onClose, onIndex]);

  const item = open ? items[index] : null;
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[85] bg-black/95 backdrop-blur-xl flex items-center justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} data-testid="gallery-lightbox">
          <motion.img key={item.src} src={item.src} alt="" className="absolute max-h-[82vh] max-w-[92vw] object-contain"
            initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} />
          <button onClick={onClose} data-testid="lightbox-close" aria-label="Close" className="absolute top-5 right-5 h-12 w-12 grid place-items-center border border-white/20 text-[var(--bone)] hover:border-[var(--gold)]"><X className="h-4 w-4" /></button>
          <div className="absolute bottom-6 inset-x-0 flex items-center justify-center gap-6">
            <button onClick={() => onIndex((index - 1 + items.length) % items.length)} data-testid="lightbox-prev" aria-label="Previous" className="h-12 w-12 grid place-items-center border border-white/20 text-[var(--bone)] hover:border-[var(--gold)]"><ArrowLeft className="h-4 w-4" /></button>
            <span className="font-mono text-xs tracking-[0.25em] text-[var(--stone)]" data-testid="lightbox-counter">{String(index + 1).padStart(2, "0")} / {items.length}</span>
            <button onClick={() => onIndex((index + 1) % items.length)} data-testid="lightbox-next" aria-label="Next" className="h-12 w-12 grid place-items-center border border-white/20 text-[var(--bone)] hover:border-[var(--gold)]"><ArrowRight className="h-4 w-4" /></button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
