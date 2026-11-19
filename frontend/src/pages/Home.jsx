import { Hero } from "../components/home/Hero";
import { Intro } from "../components/home/Intro";
import { Bento } from "../components/home/Bento";
import { Amenities } from "../components/home/Amenities";
import { Services } from "../components/home/Services";
import { Showcase, FinalCta } from "../components/home/Showcase";
import { Marquee } from "../components/Marquee";
import { JournalTeaser } from "../components/Journal";

export default function Home() {
  return (
    <main data-testid="home-page">
      <Hero />
      <Marquee />
      <Intro />
      <Bento />
      <Amenities />
      <Services />
      <Showcase />
      <JournalTeaser />
      <FinalCta />
    </main>
  );
}
