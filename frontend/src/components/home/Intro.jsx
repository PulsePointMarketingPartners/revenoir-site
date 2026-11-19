import { Reveal, ClipImage } from "../Reveal";
import { IMG } from "../../data/content";

const Caption = ({ children }) => <figcaption className="mt-4 text-sm text-[var(--mist)] tracking-[0.04em]">{children}</figcaption>;

export const Intro = () => (
  <section className="mx-auto max-w-[1600px] px-6 lg:px-12 py-28 lg:py-44" data-testid="intro-section">
    <div className="grid lg:grid-cols-12 gap-14 lg:gap-12 items-center">
      <Reveal className="lg:col-span-5">
        <h2 className="font-display text-3xl sm:text-4xl text-[var(--bone)]">The villa</h2>
        <p className="mt-8 text-base md:text-lg text-[var(--stone)] leading-relaxed max-w-lg">
          7,000 square feet of modern luxury located in Anguilla, the hidden gem of the Caribbean. Rêve Noir is a private villa nestled within the expansive landscape of Black Garden and envelops you in splendor and serenity. Secluded from the noise of the world, this is the ultimate relaxing vacation destination.
        </p>
        <p className="mt-6 text-base text-[var(--mist)] max-w-lg leading-relaxed">
          Designed by Anguillian architect Raoul Vanterpool, with floor-to-ceiling windows that frame the ocean from every room.
        </p>
      </Reveal>
      <figure className="lg:col-span-6 lg:col-start-7">
        <ClipImage src={IMG.deck} alt="Ocean terrace on the upper floor" className="aspect-[4/3]" imgClass="object-[center_85%]" testId="intro-image-inset" />
        <Caption>The upper terrace, facing the Caribbean Sea</Caption>
      </figure>
    </div>
    <figure className="mt-20 lg:mt-28">
      <ClipImage src={IMG.aerial} alt="Aerial view of Villa Rêve Noir above the cliffs at sunset" className="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]" imgClass="object-[center_60%]" testId="intro-image-main" />
      <Caption>Villa Rêve Noir at sunset, Black Garden</Caption>
    </figure>
  </section>
);
