import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { img } from "@/assets/site";

const SLIDES = [
  {
    id: "admissions",
    src: "/media/hks-admissions-hero-banner-v2.mp4",
    label: "HKS Vidyamandir Admissions Banner",
    bg: "#091d42",
    backdropImage: null,
  },
  {
    id: "legacy",
    src: "/media/hks-legacy-building-banner.mp4",
    label: "HKS Vidyamandir Campus Legacy Banner",
    bg: "#101a38",
    backdropImage: img.building,
  },
] as const;

export function HeroFilm() {
  const [active, setActive] = useState(0);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);

  const count = SLIDES.length;
  const go = (delta: number) => setActive((idx) => (idx + delta + count) % count);

  useEffect(() => {
    const vid = videoRefs.current[active];
    if (!vid) return;
    vid.muted = true;
    const p = vid.play();
    if (p && typeof p.catch === "function") {
      void p.catch(() => {});
    }
  }, [active]);

  return (
    <section
      className="relative w-full overflow-hidden bg-[#091d42]"
      aria-label="HKS Vidyamandir video showcase"
      aria-roledescription="carousel"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        else if (e.key === "ArrowRight") go(1);
      }}
      onTouchStart={(e) => {
        const t = e.touches[0];
        if (t) swipeStart.current = { x: t.clientX, y: t.clientY };
      }}
      onTouchEnd={(e) => {
        const start = swipeStart.current;
        swipeStart.current = null;
        const t = e.changedTouches[0];
        if (!start || !t) return;
        const dx = t.clientX - start.x;
        const dy = t.clientY - start.y;
        if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy)) {
          go(dx < 0 ? 1 : -1);
        }
      }}
    >
      <h1 className="sr-only">HKS Vidyamandir</h1>

      <div
        className="flex w-full transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${active * 100}%)` }}
      >
        {SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${idx + 1} of ${count}: ${slide.label}`}
            aria-hidden={active !== idx}
            style={{ backgroundColor: slide.bg }}
            className="relative flex w-full shrink-0 items-center justify-center overflow-hidden aspect-video max-h-[calc(100svh-5rem)] lg:max-h-[calc(100svh-8.25rem)]"
          >
            {slide.backdropImage && (
              <img
                src={slide.backdropImage}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover blur-2xl brightness-75"
              />
            )}
            <video
              ref={(el) => {
                videoRefs.current[idx] = el;
              }}
              src={slide.src}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              controlsList="nodownload noplaybackrate"
              disablePictureInPicture
              aria-label={slide.label}
              className="relative z-10 h-full w-auto max-w-full aspect-video object-contain"
            />
          </div>
        ))}
      </div>

      {/* Previous / Next slide controls */}
      <button
        type="button"
        onClick={() => go(-1)}
        aria-label="Previous video slide"
        className="absolute top-1/2 left-3 z-20 grid h-10 w-10 -translate-y-1/2 touch-manipulation place-items-center rounded-full bg-black/45 text-white backdrop-blur-xs transition hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:left-5 sm:h-11 sm:w-11"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={() => go(1)}
        aria-label="Next video slide"
        className="absolute top-1/2 right-3 z-20 grid h-10 w-10 -translate-y-1/2 touch-manipulation place-items-center rounded-full bg-black/45 text-white backdrop-blur-xs transition hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:right-5 sm:h-11 sm:w-11"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Slide indicator dots */}
      <div
        className="absolute inset-x-0 bottom-3 z-20 flex items-center justify-center gap-2 sm:bottom-5"
        role="tablist"
        aria-label="Choose video slide"
      >
        {SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            role="tab"
            aria-selected={active === idx}
            aria-label={`Show slide ${idx + 1}: ${slide.label}`}
            onClick={() => setActive(idx)}
            className={`h-2.5 touch-manipulation rounded-full transition-all ${
              active === idx
                ? "w-8 bg-gold shadow-xs"
                : "w-2.5 bg-white/60 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
