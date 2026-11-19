import { Link } from "react-router-dom";

export const Logo = ({ testId = "brand-logo", onClick }) => (
  <Link to="/" onClick={onClick} data-testid={testId} className="group flex items-center gap-3" aria-label="Villa Rêve Noir home">
    <img src="/images/logo-mark.png" alt="" className="h-7 w-auto" />
    <span className="hidden sm:flex flex-col leading-none">
      <span className="font-display text-[20px] text-[var(--bone)] tracking-[0.04em]">Rêve Noir</span>
      <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-[var(--stone)] mt-1">Anguilla</span>
    </span>
  </Link>
);
