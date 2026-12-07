import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const SLIDES = [
  {
    id: "admissions",
    desktopSrc: "/media/hks-admissions-hero-desktop.mp4",
    mobileSrc: "/media/hks-admissions-hero-mobile.mp4",
    label: "HKS Vidyamandir Admissions Banner",
    bg: "#091d42",
  },
  {
    id: "legacy",
    desktopSrc: "/media/hks-legacy-hero-desktop.mp4",
    mobileSrc: "/media/hks-legacy-hero-mobile.mp4",
    label: "HKS Vidyamandir Campus Legacy Banner",
    bg: "#101a38",
  },
] as const;

const DESKTOP_MEDIA = "(min-width: 768px)";

function safePlay(vid: HTMLVideoElement | null) {
  if (!vid) return;
  vid.muted = true;
  const p = vid.play();
  if (p && typeof p.catch === "function") {
    void p.catch(() => {});
  }
}

export function HeroFilm() {
  const [active, setActive] = useState(0);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);

  const count = SLIDES.length;
  const go = (delta: number) => setActive((idx) => (idx + delta + count) % count);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mql = window.matchMedia(DESKTOP_MEDIA);

    const syncSources = (isDesktop: boolean, forceReload: boolean) => {
      SLIDES.forEach((slide, idx) => {
        const vid = videoRefs.current[idx];
        if (!vid) return;
        const target = isDesktop ? slide.desktopSrc : slide.mobileSrc;
        const alreadyLoaded = Boolean(vid.currentSrc && vid.currentSrc.endsWith(target));
        if (forceReload || (!alreadyLoaded && vid.currentSrc)) {
          vid.src = target;
          if (typeof vid.load === "function") vid.load();
          safePlay(vid);
        }
      });
    };

    syncSources(mql.matches, false);
    const onChange = (e: MediaQueryListEvent) => syncSources(e.matches, true);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    safePlay(videoRefs.current[active] ?? null);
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
            className="relative w-full shrink-0 overflow-hidden aspect-[4/5] md:aspect-[1920/760]"
          >
            <video
              ref={(el) => {
                videoRefs.current[idx] = el;
              }}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              controlsList="nodownload noplaybackrate"
              disablePictureInPicture
              aria-label={slide.label}
              className="block h-full w-full object-cover"
            >
              <source media={DESKTOP_MEDIA} src={slide.desktopSrc} type="video/mp4" />
              <source src={slide.mobileSrc} type="video/mp4" />
            </video>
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
