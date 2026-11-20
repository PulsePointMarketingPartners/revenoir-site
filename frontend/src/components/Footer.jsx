import { Link } from "react-router-dom";
import { Facebook, Instagram } from "lucide-react";
import { NAV, SOCIAL } from "../data/content";
import { useReserve } from "./ReserveProvider";

export const Footer = () => {
  const { openReserve } = useReserve();
  return (
    <footer className="relative bg-[#080808] border-t border-[var(--line)] overflow-hidden" data-testid="site-footer">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12 pt-24 pb-10">
        <div className="grid lg:grid-cols-12 gap-14">
          <div className="lg:col-span-6">
            <p className="text-base text-[var(--stone)]">Villa Rêve Noir, Black Garden, Anguilla, British West Indies</p>
            <button onClick={() => openReserve()} data-testid="footer-reserve-button" className="mt-8 bg-[var(--bone)] text-[var(--noir)] px-7 py-4 font-mono text-xs tracking-[0.18em] uppercase hover:bg-[var(--gold)] transition-colors duration-300">
              Request your dates
            </button>
          </div>
          <div className="lg:col-span-3">
            <p className="field-label mb-6">Explore</p>
            <ul className="space-y-6">
              {NAV.map((n) => (
                <li key={n.to}><Link to={n.to} data-testid={`footer-${n.label.toLowerCase()}-link`} className="tap link-line text-[var(--stone)] hover:text-[var(--bone)]">{n.label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-3">
            <p className="field-label mb-6">Follow</p>
            <div className="flex gap-3">
              <a href={SOCIAL.facebook} target="_blank" rel="noreferrer" data-testid="footer-facebook-link" aria-label="Facebook" className="h-12 w-12 grid place-items-center border border-[var(--line)] hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors"><Facebook className="h-4 w-4" /></a>
              <a href={SOCIAL.instagram} target="_blank" rel="noreferrer" data-testid="footer-instagram-link" aria-label="Instagram" className="h-12 w-12 grid place-items-center border border-[var(--line)] hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors"><Instagram className="h-4 w-4" /></a>
            </div>
            <p className="mt-8 text-base text-[var(--mist)] leading-relaxed">Check-in 4:00 p.m. Check-out 11:00 a.m.<br />Non-smoking. No pets.</p>
          </div>
        </div>
        <div className="mt-20 pt-6 border-t border-[var(--line)] flex flex-col sm:flex-row justify-between gap-3 text-sm text-[var(--mist)]">
          <span>© 2026 Villa Rêve Noir</span>
          <Link to="/admin" data-testid="footer-admin-link" className="tap self-start hover:text-[var(--bone)]">Owner login</Link>
        </div>
      </div>
    </footer>
  );
};
