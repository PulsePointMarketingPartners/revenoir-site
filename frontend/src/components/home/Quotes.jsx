import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import { http, asList } from "../../lib/api";
import { Reveal } from "../Reveal";
import { GOOGLE_URL } from "../GoogleReviews";

const Quote = ({ q, big, i }) => (
  <Reveal delay={i * 0.08} className={big ? "lg:col-span-7" : "lg:col-span-5"} data-testid={`home-quote-${i}`}>
    <figure className="border-t border-[var(--line)] pt-8">
      <span className="inline-flex gap-1" aria-label={`${q?.rating ?? 5} out of 5 stars`}>
        {[1, 2, 3, 4, 5].map((n) => <Star key={n} className={`h-4 w-4 ${n <= (q?.rating ?? 5) ? "fill-[var(--gold)] text-[var(--gold)]" : "text-[var(--mist)]"}`} />)}
      </span>
      <blockquote className={`mt-6 font-display text-[var(--bone)] leading-snug ${big ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"}`}>“{q?.quote || q?.text}”</blockquote>
      <figcaption className="mt-6 text-sm text-[var(--mist)]">{q?.name}{q?.location ? `, ${q.location}` : ""}{q?.source === "google" ? " · Google review" : ""}</figcaption>
      <Link to="/reviews" data-testid={`home-quote-read-${i}`} className="tap mt-4 inline-block text-sm text-[var(--gold)] link-line">Read the full review</Link>
    </figure>
  </Reveal>
);

export const Quotes = () => {
  const [list, setList] = useState([]);
  useEffect(() => {
    http.get("/reviews/featured").then((r) => setList(asList(r))).catch(() => setList([]));
    return undefined;
  }, []);
  if (!list.length) return null;
  const [first, ...rest] = list;
  return (
    <section className="theme-ivory" data-testid="home-quotes">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12 py-28 lg:py-36">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
        <h2 className="font-display text-3xl sm:text-4xl text-[var(--bone)]">From our guests</h2>
        <a href={GOOGLE_URL} target="_blank" rel="noreferrer" data-testid="home-quotes-google-link" className="tap eyebrow link-line self-start sm:self-auto">All 11 reviews on Google</a>
      </div>
      <div className="grid lg:grid-cols-12 gap-12">
        <Quote q={first} big i={0} />
        <div className="lg:col-span-5 grid gap-12">{rest.map((q, i) => <Quote key={q.id} q={q} i={i + 1} />)}</div>
      </div>
      </div>
    </section>
  );
};
