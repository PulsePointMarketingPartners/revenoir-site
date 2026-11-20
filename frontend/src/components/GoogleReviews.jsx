import { useEffect, useState } from "react";
import { Star, ArrowUpRight } from "lucide-react";
import { http } from "../lib/api";
import { Reveal } from "./Reveal";

const Stars = ({ n = 0, size = "h-4 w-4" }) => (
  <span className="inline-flex gap-1" aria-label={`${n} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((i) => <Star key={i} className={`${size} ${i <= Math.round(n) ? "fill-[var(--gold)] text-[var(--gold)]" : "text-[var(--mist)]"}`} />)}
  </span>
);

const GoogleReview = ({ r, i }) => (
  <Reveal delay={(i % 3) * 0.06} className="break-inside-avoid border-t border-[var(--line)] pt-8" data-testid={`google-review-${i}`}>
    <Stars n={r?.rating ?? 0} />
    <p className="mt-5 text-lg text-[var(--bone)] leading-relaxed whitespace-pre-line">{r?.text || "Rated without a comment."}</p>
    <p className="mt-5 text-sm text-[var(--mist)]">
      {r?.authorUri ? <a href={r.authorUri} target="_blank" rel="noreferrer" className="link-line text-[var(--stone)]">{r?.author ?? "Google reviewer"}</a> : <span className="text-[var(--stone)]">{r?.author ?? "Google reviewer"}</span>}
      {r?.relativeTime ? `, ${r.relativeTime}` : ""}
    </p>
  </Reveal>
);

export const GOOGLE_URL = "https://share.google/cb9CM4ipGptYPFXfo";
export const GOOGLE_RATING = 5.0;

export const GoogleBadge = ({ testId = "google-badge" }) => (
  <a href={GOOGLE_URL} target="_blank" rel="noreferrer" data-testid={testId} className="group inline-flex items-center gap-3 text-base text-[var(--bone)]">
    <Stars n={GOOGLE_RATING} />
    <span><span className="font-medium">{GOOGLE_RATING.toFixed(1)}</span> on Google</span>
    <span className="link-line text-[var(--gold)] inline-flex items-center gap-1">Read reviews <ArrowUpRight className="h-4 w-4" /></span>
  </a>
);

const GoogleFallback = () => (
  <section className="mx-auto max-w-[1600px] px-6 lg:px-12 pt-24" data-testid="google-reviews">
    <div className="grid lg:grid-cols-12 gap-10 items-end border-b border-[var(--line)] pb-16">
      <div className="lg:col-span-7">
        <h2 className="font-display text-3xl sm:text-4xl text-[var(--bone)]">Rated on Google</h2>
        <div className="mt-8 flex items-end gap-5">
          <p className="font-display text-6xl text-[var(--bone)] leading-none" data-testid="google-rating">{GOOGLE_RATING.toFixed(1)}</p>
          <div className="pb-1"><Stars n={GOOGLE_RATING} size="h-5 w-5" /><p className="mt-2 text-base text-[var(--stone)]">from 11 guest reviews on Google</p></div>
        </div>
      </div>
      <div className="lg:col-span-5 lg:text-right">
        <p className="text-base text-[var(--stone)] leading-relaxed">Read what our guests wrote about their stay, or share your own.</p>
        <a href={GOOGLE_URL} target="_blank" rel="noreferrer" data-testid="google-reviews-link" className="mt-6 inline-flex items-center gap-2 bg-[var(--bone)] text-[var(--noir)] px-7 py-4 font-mono text-xs tracking-[0.18em] uppercase hover:bg-[var(--gold)] transition-colors duration-300">
          Read our Google reviews <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  </section>
);

export const GoogleReviews = () => {
  const [data, setData] = useState(null);
  useEffect(() => {
    http.get("/google-reviews").then((r) => setData(r?.data ?? null)).catch(() => setData(null));
    return undefined;
  }, []);
  if (!data?.configured) return <GoogleFallback />;
  const reviews = Array.isArray(data?.reviews) ? data.reviews : [];
  return (
    <section className="mx-auto max-w-[1600px] px-6 lg:px-12 pt-24" data-testid="google-reviews">
      <div className="grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <h2 className="font-display text-3xl sm:text-4xl text-[var(--bone)]">Rated on Google</h2>
          <p className="mt-8 font-display text-6xl text-[var(--bone)]" data-testid="google-rating">{data?.rating ? Number(data.rating).toFixed(1) : "–"}</p>
          <div className="mt-3"><Stars n={data?.rating ?? 0} size="h-5 w-5" /></div>
          <p className="mt-3 text-base text-[var(--stone)]" data-testid="google-review-count">from {data?.reviewCount ?? 0} Google reviews</p>
          {data?.googleMapsUri && (
            <a href={data.googleMapsUri} target="_blank" rel="noreferrer" data-testid="google-reviews-link" className="tap mt-8 inline-flex items-center gap-2 eyebrow link-line">
              Read all on Google <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
        <div className="lg:col-span-8 grid md:grid-cols-2 gap-x-10 gap-y-12">
          {reviews.map((r, i) => <GoogleReview key={i} r={r} i={i} />)}
          {!reviews.length && <p className="text-base text-[var(--stone)]">No written Google reviews yet.</p>}
        </div>
      </div>
      <p className="mt-12 text-sm text-[var(--mist)]">Ratings and reviews provided by Google.</p>
    </section>
  );
};
