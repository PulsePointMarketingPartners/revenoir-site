import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { SERVICES } from "../../data/content";

const Row = ({ s, i, open, onToggle }) => (
  <div className="border-t border-[var(--line)]" data-testid={`service-row-${i}`}>
    <button onClick={onToggle} data-testid={`service-toggle-${i}`} className="group w-full flex items-center gap-6 py-8 text-left">
      <span className="font-mono text-xs text-[var(--gold)] w-8">0{i + 1}</span>
      <span className={`font-display text-4xl sm:text-6xl flex-1 transition-[color,transform] duration-700 group-hover:translate-x-3 ${open ? "text-[var(--gold)] italic" : "text-[var(--bone)]"}`}>{s.title}</span>
      <Plus className={`h-5 w-5 text-[var(--bone)] transition-transform duration-500 ${open ? "rotate-45" : ""}`} />
    </button>
    <AnimatePresence initial={false}>
      {open && (
        <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }} className="overflow-hidden">
          <div className="grid md:grid-cols-[1fr_1.1fr] gap-8 pb-10 md:pl-14">
            <p className="text-base text-[var(--stone)] leading-relaxed max-w-lg">{s.text}</p>
            <img src={s.img} alt={s.title} loading="lazy" className="w-full aspect-[16/10] object-cover lg:hidden" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

export const Services = () => {
  const [open, setOpen] = useState(0);
  return (
    <section className="mx-auto max-w-[1600px] px-6 lg:px-12 py-28 lg:py-40" data-testid="services-section">
      <div className="grid lg:grid-cols-12 gap-14">
        <div className="lg:col-span-7">
          <p className="eyebrow">04 — At your service</p>
          <h2 className="mt-6 mb-14 font-display text-4xl sm:text-5xl text-[var(--bone)]">A dedicated team, <em>quietly present.</em></h2>
          {SERVICES.map((s, i) => <Row key={s.title} s={s} i={i} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />)}
          <div className="border-t border-[var(--line)]" />
        </div>
        <div className="hidden lg:block lg:col-span-5">
          <div className="sticky top-32 aspect-[3/4] overflow-hidden" data-testid="services-spotlight">
            {SERVICES.map((s, i) => (
              <motion.img key={s.title} src={s.img} alt="" className="absolute inset-0 h-full w-full object-cover"
                initial={false}
                animate={{ clipPath: open === i ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)", scale: open === i ? 1 : 1.15 }}
                transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }} />
            ))}
            {open < 0 && <img src={SERVICES[0].img} alt="" className="absolute inset-0 h-full w-full object-cover opacity-50" />}
          </div>
        </div>
      </div>
    </section>
  );
};
