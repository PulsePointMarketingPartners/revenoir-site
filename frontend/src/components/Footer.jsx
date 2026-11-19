import { Link } from "react-router-dom";
import { Facebook, Instagram, ArrowUpRight } from "lucide-react";
import { NAV, SOCIAL } from "../data/content";
import { useReserve } from "./ReserveProvider";
import { MaskLines } from "./Reveal";

export const Footer = () => {
  const { openReserve } = useReserve();
  return (
    <footer className="relative bg-[#070809] border-t border-[var(--line)] overflow-hidden" data-testid="site-footer">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12 pt-24 pb-10">
        <div className="grid lg:grid-cols-12 gap-14">
          <div className="lg:col-span-6">
            <p className="eyebrow">Black Garden · Anguilla · BWI</p>
            <button onClick={() => openReserve()} data-testid="footer-reserve-button" className="group mt-8 text-left">
              <span className="font-display text-5xl sm:text-6xl text-[var(--bone)] leading-[0.95] block">Begin your <em className="text-[var(--gold)]">rêve.</em></span>
              <span className="mt-6 inline-flex items-center gap-3 eyebrow text-[var(--bone)]">Reservation request <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" /></span>
            </button>
          </div>
          <div className="lg:col-span-3">
            <p className="field-label mb-6">Explore</p>
            <ul className="space-y-3">
              {NAV.map((n) => (
                <li key={n.to}><Link to={n.to} data-testid={`footer-${n.label.toLowerCase()}-link`} className="link-line text-[var(--stone)] hover:text-[var(--bone)]">{n.label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-3">
            <p className="field-label mb-6">Follow</p>
            <div className="flex gap-3">
              <a href={SOCIAL.facebook} target="_blank" rel="noreferrer" data-testid="footer-facebook-link" aria-label="Facebook" className="h-12 w-12 grid place-items-center border border-[var(--line)] hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors"><Facebook className="h-4 w-4" /></a>
              <a href={SOCIAL.instagram} target="_blank" rel="noreferrer" data-testid="footer-instagram-link" aria-label="Instagram" className="h-12 w-12 grid place-items-center border border-[var(--line)] hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors"><Instagram className="h-4 w-4" /></a>
            </div>
            <p className="mt-8 text-sm text-[var(--mist)] leading-relaxed">Check-in 4:00 p.m. · Check-out 11:00 a.m.<br />Non-smoking · No pets</p>
          </div>
        </div>
        <div className="mt-24 select-none" aria-hidden>
          <MaskLines inView lines={["Rêve Noir"]} className="font-display text-[22vw] leading-[0.8] text-[#ece2d0]/[0.08] whitespace-nowrap" />
        </div>
        <div className="mt-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-[var(--mist)] font-mono tracking-[0.15em] uppercase">
          <span>© 2026 Villa Rêve Noir</span>
          <Link to="/admin" data-testid="footer-admin-link" className="hover:text-[var(--bone)]">Owner login</Link>
        </div>
      </div>
    </footer>
  );
};
