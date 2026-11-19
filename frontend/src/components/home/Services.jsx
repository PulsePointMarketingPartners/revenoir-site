import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { SERVICES } from "../../data/content";

const Row = ({ s, i, open, onToggle }) => (
  <div className="border-t border-[var(--line)]" data-testid={`service-row-${i}`}>
    <button onClick={onToggle} aria-expanded={open} data-testid={`service-toggle-${i}`} className="w-full flex items-center justify-between gap-6 py-7 text-left">
      <span className={`font-display text-2xl sm:text-3xl transition-colors duration-300 ${open ? "text-[var(--gold)]" : "text-[var(--bone)]"}`}>{s.title}</span>
      <Plus className={`h-5 w-5 text-[var(--bone)] transition-transform duration-300 ${open ? "rotate-45" : ""}`} />
    </button>
    <AnimatePresence initial={false}>
      {open && (
        <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }} className="overflow-hidden">
          <div className="pb-8 grid gap-6">
            <p className="text-base text-[var(--stone)] leading-relaxed max-w-xl">{s.text}</p>
            <img src={s.img} alt={s.title} loading="lazy" className="w-full aspect-[16/10] object-cover lg:hidden" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

export const Services = () => {
  const [open, setOpen] = useState(0);
  const shown = SERVICES[open < 0 ? 0 : open];
  return (
    <section className="mx-auto max-w-[1600px] px-6 lg:px-12 py-28 lg:py-40" data-testid="services-section">
      <div className="grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6">
          <h2 className="font-display text-3xl sm:text-4xl text-[var(--bone)]">Services</h2>
          <p className="mt-5 mb-12 text-base text-[var(--stone)] max-w-lg leading-relaxed">Our team meets you at the villa and arranges what you need during your stay. Chef and spa services are booked separately.</p>
          {SERVICES.map((s, i) => <Row key={s.title} s={s} i={i} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />)}
          <div className="border-t border-[var(--line)]" />
        </div>
        <div className="hidden lg:block lg:col-span-6">
          <div className="sticky top-32 aspect-[4/5] overflow-hidden" data-testid="services-spotlight">
            <AnimatePresence initial={false}>
              <motion.img key={shown.title} src={shown.img} alt={shown.title} className="absolute inset-0 h-full w-full object-cover"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
