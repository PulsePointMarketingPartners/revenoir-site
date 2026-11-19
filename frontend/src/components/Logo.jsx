import { Link } from "react-router-dom";

export const Logo = ({ testId = "brand-logo", onClick }) => (
  <Link to="/" onClick={onClick} data-testid={testId} className="group flex items-center gap-3" aria-label="Villa Rêve Noir home">
    <img src="/images/logo-mark.png" alt="" className="h-7 w-auto transition-transform duration-700 group-hover:scale-105" />
    <span className="hidden sm:flex flex-col leading-none">
      <span className="font-display text-[22px] text-[var(--bone)] tracking-[0.02em]">Rêve Noir</span>
      <span className="font-mono text-[10px] tracking-[0.35em] uppercase text-[var(--mist)] mt-1">Anguilla</span>
    </span>
  </Link>
);
