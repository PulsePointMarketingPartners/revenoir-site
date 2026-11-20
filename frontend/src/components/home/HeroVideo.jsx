import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

const pickSrc = () => (window.innerWidth < 768 ? "/videos/hero-mobile.mp4" : "/videos/hero.mp4");
const reduced = () => window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;

export const HeroVideo = () => {
  const ref = useRef(null);
  const [src] = useState(pickSrc);
  const [playing, setPlaying] = useState(!reduced());

  useEffect(() => {
    const v = ref.current;
    if (!v) return undefined;
    if (playing) v.play().catch(() => setPlaying(false));
    else v.pause();
    return undefined;
  }, [playing]);

  return (
    <>
      <video
        ref={ref}
        src={src}
        poster="/images/hero-poster.jpg"
        muted
        loop
        playsInline
        preload="auto"
        aria-label="Drone film of Villa Rêve Noir on the cliffs of Black Garden"
        className="absolute inset-0 h-full w-full object-cover"
        data-testid="hero-video"
      />
      <button
        onClick={() => setPlaying((p) => !p)}
        data-testid="hero-video-toggle"
        aria-label={playing ? "Pause video" : "Play video"}
        className="absolute z-10 right-6 lg:right-12 bottom-8 sm:bottom-12 h-11 w-11 grid place-items-center border border-[#faf8f3]/40 text-[var(--bone)] hover:border-[var(--bone)] transition-colors duration-300"
      >
        {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      </button>
    </>
  );
};
