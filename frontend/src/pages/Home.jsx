import { Hero } from "../components/home/Hero";
import { Intro } from "../components/home/Intro";
import { Bento } from "../components/home/Bento";
import { Amenities } from "../components/home/Amenities";
import { Services } from "../components/home/Services";
import { Showcase, FinalCta } from "../components/home/Showcase";
import { JournalTeaser } from "../components/Journal";
import { Quotes } from "../components/home/Quotes";

export default function Home() {
  return (
    <main data-testid="home-page">
      <Hero />
      <Intro />
      <Bento />
      <Amenities />
      <Services />
      <Quotes />
      <Showcase />
      <JournalTeaser />
      <FinalCta />
    </main>
  );
}
