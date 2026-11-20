import { Link } from "react-router-dom";
import { POSTS } from "../data/posts";
import { Reveal } from "./Reveal";

export const fmtDate = (d) => new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

export const PostCard = ({ p, i, large }) => (
  <Reveal delay={(i % 3) * 0.08}>
    <Link to={`/blog/${p.slug}`} data-testid={`post-card-${p.slug}`} className="group block">
      <div className={`overflow-hidden ${large ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
        <img src={p.image} alt="" loading="lazy" className="h-full w-full object-cover" />
      </div>
      <p className="mt-6 text-sm text-[var(--mist)]">{fmtDate(p.date)}</p>
      <h3 className={`mt-2 font-display text-[var(--bone)] leading-snug group-hover:text-[var(--gold)] transition-colors duration-300 ${large ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl"}`}>{p.title}</h3>
      {large && <p className="mt-4 text-base text-[var(--stone)] max-w-xl leading-relaxed">{p.excerpt}</p>}
    </Link>
  </Reveal>
);

export const JournalTeaser = () => {
  const [first, ...rest] = [...POSTS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return (
    <section className="mx-auto max-w-[1600px] px-6 lg:px-12 py-28 lg:py-40" data-testid="journal-teaser">
      <div className="flex items-end justify-between mb-14">
        <h2 className="font-display text-3xl sm:text-4xl text-[var(--bone)]">Journal</h2>
        <Link to="/blog" data-testid="journal-all-link" className="tap hidden sm:inline-flex eyebrow text-[var(--bone)] link-line">All posts</Link>
      </div>
      <div className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7"><PostCard p={first} i={0} large /></div>
        <div className="lg:col-span-5 grid gap-10">{rest.map((p, i) => <PostCard key={p.slug} p={p} i={i + 1} />)}</div>
      </div>
    </section>
  );
};
