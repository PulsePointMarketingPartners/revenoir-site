import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "./Logo";
import { NAV } from "../data/content";
import { useReserve } from "./ReserveProvider";

const MobileMenu = ({ onClose, onReserve }) => (
  <motion.div
    className="fixed inset-0 z-[70] bg-[var(--noir)] flex flex-col px-6 pt-28 pb-10"
    initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }}
    transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    data-testid="mobile-menu"
  >
    {NAV.map((n, i) => (
      <motion.div key={n.to} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 + i * 0.06, duration: 0.6 }}>
        <NavLink to={n.to} onClick={onClose} data-testid={`mobile-nav-${n.label.toLowerCase()}-link`} className="flex items-baseline gap-4 border-b border-[var(--line)] py-4">
          <span className="font-mono text-xs text-[var(--gold)]">0{i + 1}</span>
          <span className="font-display text-4xl text-[var(--bone)]">{n.label}</span>
        </NavLink>
      </motion.div>
    ))}
    <button onClick={onReserve} data-testid="mobile-nav-reserve-button" className="mt-auto bg-[var(--bone)] text-[var(--noir)] py-5 font-mono text-xs tracking-[0.25em] uppercase">Reservation Request</button>
  </motion.div>
);

export const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { openReserve } = useReserve();
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-[75] transition-[background-color,backdrop-filter,border-color,padding] duration-700 border-b ${scrolled || open ? "bg-[#0b0c0e]/75 backdrop-blur-xl border-[var(--line)] py-4" : "bg-transparent border-transparent py-6"}`}>
        <div className="mx-auto max-w-[1600px] px-6 lg:px-12 flex items-center justify-between">
          <Logo onClick={() => setOpen(false)} />
          <nav className="hidden lg:flex items-center gap-10">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end data-testid={`nav-${n.label.toLowerCase()}-link`}
                className={({ isActive }) => `link-line font-mono text-xs tracking-[0.22em] uppercase transition-colors duration-300 ${isActive ? "active text-[var(--bone)]" : "text-[var(--stone)] hover:text-[var(--bone)]"}`}>
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button onClick={() => openReserve()} data-testid="nav-reserve-button" className="hidden sm:inline-flex border border-[#ece2d0]/40 px-5 py-3 font-mono text-[11px] tracking-[0.25em] uppercase text-[var(--bone)] hover:bg-[var(--bone)] hover:text-[var(--noir)] transition-colors duration-500">
              Reserve
            </button>
            <button onClick={() => setOpen((o) => !o)} data-testid="mobile-menu-toggle" aria-label="Menu" className="lg:hidden h-11 w-11 grid place-items-center">
              <span className="relative block h-3 w-7">
                <span className={`absolute left-0 h-px w-7 bg-[var(--bone)] transition-transform duration-500 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-px w-7 bg-[var(--bone)] transition-transform duration-500 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>{open && <MobileMenu onClose={() => setOpen(false)} onReserve={() => { setOpen(false); openReserve(); }} />}</AnimatePresence>
    </>
  );
};
