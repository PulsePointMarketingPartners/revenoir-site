import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { PostCard, fmtDate } from "../components/Journal";
import { Reveal } from "../components/Reveal";
import { POSTS } from "../data/posts";
import { IMG } from "../data/content";
import { useReserve } from "../components/ReserveProvider";

const sorted = () => [...POSTS].sort((a, b) => b.date.localeCompare(a.date));

export function Blog() {
  const [first, ...rest] = sorted();
  return (
    <main data-testid="blog-page">
      <PageHero testId="blog-hero" img={IMG.lounge} lines={["Journal"]} intro="News from the villa and ideas for your time on Anguilla." />
      <section className="mx-auto max-w-[1600px] px-6 lg:px-12 py-24">
        <h2 className="font-display text-3xl sm:text-4xl text-[var(--bone)] mb-12">Latest posts</h2>
        <div className="mb-20"><PostCard p={first} i={0} large /></div>
        <div className="grid md:grid-cols-3 gap-10">{rest.map((p, i) => <PostCard key={p.slug} p={p} i={i} />)}</div>
      </section>
    </main>
  );
}

const Block = ({ b }) => {
  if (b.t === "h2") return <h2 className="!mt-16 !mb-2 font-display text-2xl sm:text-3xl text-[var(--bone)]">{b.x}</h2>;
  if (b.t === "h3") return <h3 className="!mt-12 font-display text-xl sm:text-2xl text-[var(--bone)]">{b.x}</h3>;
  if (b.t === "li") return <li className="ml-1 flex gap-4 text-[var(--stone)]"><span className="mt-3 h-px w-4 bg-[var(--gold)] shrink-0" />{b.x}</li>;
  return <p className="text-base md:text-lg text-[var(--stone)] leading-relaxed">{b.x}</p>;
};

export function BlogPost() {
  const { slug } = useParams();
  const { openReserve } = useReserve();
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) return <main className="min-h-[70vh] grid place-items-center pt-32" data-testid="post-not-found"><Link to="/blog" className="eyebrow link-line">Back to journal</Link></main>;
  const more = sorted().filter((p) => p.slug !== slug).slice(0, 3);
  return (
    <main data-testid="blog-post-page">
      <PageHero testId="post-hero" img={post.image} lines={[post.title]} intro={fmtDate(post.date)} />
      <article className="mx-auto max-w-[680px] px-6 py-20 space-y-6" data-testid="post-body">
        <Link to="/blog" data-testid="post-back-link" className="tap inline-flex items-center gap-2 eyebrow text-[var(--bone)] mb-8"><ArrowLeft className="h-3.5 w-3.5" /> Journal</Link>
        {post.blocks.map((b, i) => <Block key={i} b={b} />)}
        <Reveal className="mt-16 border-t border-[var(--line)] pt-10">
          <p className="font-display text-2xl text-[var(--bone)]">Planning a stay?</p>
          <button onClick={() => openReserve()} data-testid="post-reserve-button" className="mt-6 bg-[var(--bone)] text-[var(--noir)] px-7 py-4 font-mono text-xs tracking-[0.18em] uppercase hover:bg-[var(--gold)] transition-colors duration-300">Request your dates</button>
        </Reveal>
      </article>
      <section className="mx-auto max-w-[1600px] px-6 lg:px-12 pb-28 border-t border-[var(--line)] pt-20">
        <h2 className="font-display text-2xl sm:text-3xl text-[var(--bone)] mb-10">More from the journal</h2>
        <div className="grid md:grid-cols-3 gap-10">{more.map((p, i) => <PostCard key={p.slug} p={p} i={i} />)}</div>
      </section>
    </main>
  );
}
