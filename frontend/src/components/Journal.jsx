import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { POSTS } from "../data/posts";
import { Reveal } from "./Reveal";

export const fmtDate = (d) => new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

export const PostCard = ({ p, i, large }) => (
  <Reveal delay={(i % 3) * 0.08}>
    <Link to={`/blog/${p.slug}`} data-testid={`post-card-${p.slug}`} className="group block">
      <div className={`overflow-hidden ${large ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
        <img src={p.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105" />
      </div>
      <p className="mt-6 font-mono text-[11px] tracking-[0.25em] uppercase text-[var(--mist)]">{fmtDate(p.date)}</p>
      <h3 className={`mt-3 font-display text-[var(--bone)] leading-tight group-hover:text-[var(--gold)] transition-colors duration-500 ${large ? "text-4xl" : "text-2xl sm:text-3xl"}`}>{p.title}</h3>
      {large && <p className="mt-4 text-[var(--stone)] max-w-xl">{p.excerpt}</p>}
      <span className="mt-5 inline-flex items-center gap-2 eyebrow text-[var(--bone)]">Read <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-45" /></span>
    </Link>
  </Reveal>
);

export const JournalTeaser = () => {
  const latest = [...POSTS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return (
    <section className="mx-auto max-w-[1600px] px-6 lg:px-12 py-28 lg:py-40" data-testid="journal-teaser">
      <div className="flex items-end justify-between mb-14">
        <div>
          <p className="eyebrow">06 — Journal</p>
          <h2 className="mt-6 font-display text-4xl sm:text-5xl text-[var(--bone)]">Notes from <em>the island.</em></h2>
        </div>
        <Link to="/blog" data-testid="journal-all-link" className="hidden sm:inline-flex eyebrow text-[var(--bone)] link-line">All stories</Link>
      </div>
      <div className="grid md:grid-cols-3 gap-10">
        {latest.map((p, i) => <PostCard key={p.slug} p={p} i={i} />)}
      </div>
    </section>
  );
};
