import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal, ClipImage } from "../Reveal";
import { IMG, DETAILS } from "../../data/content";

export const Bento = () => (
  <section className="mx-auto max-w-[1600px] px-6 lg:px-12 pb-28 lg:pb-40" data-testid="details-bento">
    <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
      <ClipImage src={IMG.pool} alt="Full-lap infinity pool overlooking the sea" className="lg:col-span-7 aspect-[4/3]" testId="bento-pool-image" />
      <Reveal className="lg:col-span-5">
        <h2 className="font-display text-3xl sm:text-4xl text-[var(--bone)]">Details</h2>
        <p className="mt-5 text-base text-[var(--stone)] leading-relaxed">Four bedrooms and five and a half baths across two floors.</p>
        <ul className="mt-8 divide-y divide-[var(--line)] border-y border-[var(--line)]" data-testid="details-list">
          {DETAILS.map((d) => <li key={d} className="py-4 text-base text-[var(--stone)]">{d}</li>)}
        </ul>
      </Reveal>
    </div>
    <div className="mt-10 lg:mt-12 grid md:grid-cols-12 gap-4">
      <ClipImage src={IMG.suite} alt="Primary suite on the upper floor" className="md:col-span-7 aspect-[16/10]" testId="bento-suite-image" />
      <ClipImage src={IMG.bath} alt="Marble bathroom with soaking tub" className="md:col-span-5 aspect-[16/10] md:aspect-auto" testId="bento-bath-image" />
    </div>
    <Link to="/gallery#rooms" data-testid="bento-room-tour-link" className="mt-8 inline-flex items-center gap-2 eyebrow link-line">Take the room-by-room tour <ArrowUpRight className="h-4 w-4" /></Link>
  </section>
);
