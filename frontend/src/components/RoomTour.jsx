import { Reveal, ClipImage } from "./Reveal";

const ROOMS = [
  {
    title: "Bedroom with terrace doors",
    text: "Floor-to-ceiling sliding doors open straight onto a covered terrace above the sea.",
    img: "/images/vrn-44.jpg",
    bath: "/images/vrn-34.jpg",
    bathText: "Marble walk-in shower with its own glass door to the terrace.",
  },
  {
    title: "Bedroom with pendant lights",
    text: "Upholstered bed under geometric pendants, with a wide window to the ocean and cliffs.",
    img: "/images/vrn-8.jpg",
    bath: "/images/vrn-68.jpg",
    bathText: "Freestanding dark-stone soaking tub beside a window onto the palms.",
  },
  {
    title: "Bedroom with walk-in closet",
    text: "A calm, open room with a walk-in closet and sliding barn door through to the bathroom.",
    img: "/images/vrn-24.jpg",
    bath: "/images/vrn-31.jpg",
    bathText: "Floor-to-ceiling marble, a long vanity and a walk-in shower.",
  },
  {
    title: "Bedroom facing the open sea",
    text: "The bed faces glass doors and a horizon of open Caribbean water.",
    img: "/images/vrn-1.jpg",
    bath: "/images/vrn-35.jpg",
    bathText: "Marble vanity with a framed window over the sea.",
  },
];

const Room = ({ r, i }) => {
  const flip = i % 2 === 1;
  return (
    <article className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end" data-testid={`room-tour-${i}`}>
      <figure className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <ClipImage src={r.img} alt={r.title} className="aspect-[4/3]" />
      </figure>
      <Reveal className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <h3 className="font-display text-2xl sm:text-3xl text-[var(--bone)]">{r.title}</h3>
        <p className="mt-4 text-base text-[var(--stone)] leading-relaxed max-w-md">{r.text}</p>
        <figure className="mt-8">
          <img src={r.bath} alt={`Bathroom: ${r.bathText}`} loading="lazy" className="w-full aspect-[16/10] object-cover" />
          <figcaption className="mt-3 text-sm text-[var(--mist)]">{r.bathText}</figcaption>
        </figure>
      </Reveal>
    </article>
  );
};

export const RoomTour = () => (
  <section id="rooms" className="mx-auto max-w-[1600px] px-6 lg:px-12 py-24 lg:py-32 scroll-mt-24" data-testid="room-tour">
    <div className="max-w-2xl mb-16 lg:mb-24">
      <h2 className="font-display text-3xl sm:text-4xl text-[var(--bone)]">Room by room</h2>
      <p className="mt-5 text-base md:text-lg text-[var(--stone)] leading-relaxed">
        Four bedrooms and five spa-quality marble bathrooms. The main floor has one king and two queen suites; the entire upper floor is a king suite with his and her bathrooms and a kitchenette.
      </p>
    </div>
    <div className="space-y-24 lg:space-y-32">
      {ROOMS.map((r, i) => <Room key={r.title} r={r} i={i} />)}
    </div>
  </section>
);
