import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/Reveal";
import { http, asList, errMsg } from "../lib/api";
import { IMG } from "../data/content";

const Stars = ({ n, onSet, testId }) => (
  <div className="flex gap-1" data-testid={testId}>
    {[1, 2, 3, 4, 5].map((i) => (
      <button type="button" key={i} disabled={!onSet} onClick={() => onSet?.(i)} data-testid={onSet ? `review-star-${i}` : undefined} aria-label={`${i} stars`}>
        <Star className={`h-4 w-4 ${i <= n ? "fill-[var(--gold)] text-[var(--gold)]" : "text-[var(--mist)]"}`} />
      </button>
    ))}
  </div>
);

const EMPTY = { name: "", location: "", stay: "", rating: 5, text: "" };

const ReviewForm = () => {
  const [f, setF] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try { await http.post("/reviews", f); setSent(true); setF(EMPTY); toast.success("Thank you — your review will appear once approved."); }
    catch (err) { toast.error(errMsg(err)); }
    finally { setBusy(false); }
  };
  if (sent) return <p data-testid="review-success" className="font-display text-3xl text-[var(--bone)]">Thank you for sharing your stay. <em className="text-[var(--gold)]">It will appear here once approved.</em></p>;
  return (
    <form onSubmit={submit} className="grid gap-7" data-testid="review-form">
      <div className="grid sm:grid-cols-3 gap-7">
        <label><span className="field-label">Name</span><input required className="field" value={f.name} onChange={set("name")} data-testid="review-form-name" /></label>
        <label><span className="field-label">From</span><input className="field" value={f.location} onChange={set("location")} placeholder="City, country" data-testid="review-form-location" /></label>
        <label><span className="field-label">Stay</span><input className="field" value={f.stay} onChange={set("stay")} placeholder="e.g. March 2026" data-testid="review-form-stay" /></label>
      </div>
      <div><span className="field-label block mb-3">Rating</span><Stars n={f.rating} onSet={(r) => setF((x) => ({ ...x, rating: r }))} testId="review-form-rating" /></div>
      <label><span className="field-label">Your experience</span><textarea required minLength={10} rows={4} className="field resize-none" value={f.text} onChange={set("text")} data-testid="review-form-text" /></label>
      <button disabled={busy} data-testid="review-form-submit-button" className="justify-self-start bg-[var(--bone)] text-[var(--noir)] px-7 py-4 font-mono text-xs tracking-[0.25em] uppercase hover:bg-[var(--gold)] transition-colors duration-500 disabled:opacity-60">{busy ? "Sending…" : "Share review"}</button>
    </form>
  );
};

export default function Reviews() {
  const [list, setList] = useState(null);
  useEffect(() => {
    http.get("/reviews").then((r) => setList(asList(r))).catch(() => setList([]));
    return undefined;
  }, []);
  return (
    <main data-testid="reviews-page">
      <PageHero testId="reviews-hero" eyebrow="Guest reviews" img={IMG.sunset} lines={["Words from", <em key="g">our guests.</em>]} />
      <section className="mx-auto max-w-[1600px] px-6 lg:px-12 py-24" data-testid="reviews-list">
        {list === null ? (
          <p className="text-[var(--mist)]">Loading…</p>
        ) : list.length === 0 ? (
          <div className="border border-[var(--line)] p-12 text-center" data-testid="reviews-empty">
            <p className="font-display text-3xl text-[var(--bone)]">Guest stories are on their way.</p>
            <p className="mt-3 text-[var(--stone)]">Stayed with us? Be the first to share your experience below.</p>
          </div>
        ) : (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 [&>*]:mb-6">
            {list.map((r, i) => (
              <Reveal key={r.id} delay={(i % 3) * 0.06} className="break-inside-avoid border border-[var(--line)] p-8" data-testid={`review-card-${i}`}>
                <Stars n={r.rating} />
                <p className="mt-6 font-display text-2xl text-[var(--bone)] leading-snug">“{r.text}”</p>
                <p className="mt-6 font-mono text-[11px] tracking-[0.2em] uppercase text-[var(--mist)]">{r.name}{r.location ? ` · ${r.location}` : ""}{r.stay ? ` · ${r.stay}` : ""}</p>
              </Reveal>
            ))}
          </div>
        )}
      </section>
      <section className="border-t border-[var(--line)] bg-[var(--noir-2)]">
        <div className="mx-auto max-w-[1100px] px-6 lg:px-12 py-24">
          <p className="eyebrow">Share your stay</p>
          <h2 className="mt-6 mb-12 font-display text-4xl sm:text-5xl text-[var(--bone)]">Leave a <em>review.</em></h2>
          <ReviewForm />
        </div>
      </section>
    </main>
  );
}
