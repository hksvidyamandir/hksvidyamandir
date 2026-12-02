import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

type HorizontalVideo = {
  id: string;
  title: string;
  tag: string;
};

/** Official HKS horizontal (16:9) YouTube videos from @HKSIS-25 */
const videos: HorizontalVideo[] = [
  { id: "WTGqcrcynnk", title: "16th Annual School Day Celebration", tag: "Annual Day" },
  { id: "-Eiq04VMJQQ", title: "Annual Sports Day 2024–25", tag: "Sports" },
  { id: "zS7A1zjeNc4", title: "Investiture Ceremony — Campus Drone View", tag: "Leadership" },
  { id: "1kKYQtg_GOk", title: "Skating & Athletics in Action", tag: "Khel Vidya" },
  { id: "nr4u3z5o2tc", title: "Kashmiri Folk Dance Performance", tag: "Cultural Arts" },
  { id: "40nIUypwxXU", title: "Sayonara Farewell Celebration", tag: "School Community" },
];

export function VideoStack() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const gesture = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const n = videos.length;
  const cur = open !== null ? videos[open] : undefined;
  const go = (d: number) => setActive((a) => (a + d + n) % n);

  return (
    <section className="vstack-section" aria-labelledby="vstack-title">
      <div className="container-site">
        <div className="vstack-head">
          <div>
            <span className="home-kicker">Watch HKS on YouTube</span>
            <h2 id="vstack-title">Moments in motion</h2>
          </div>
          <span className="vstack-count">
            {active + 1} / {n}
          </span>
        </div>
        <div
          className="vstack-stage"
          onPointerDown={(event) => {
            swiped.current = false;
            if (
              event.pointerType === "mouse" ||
              !window.matchMedia("(max-width: 767px)").matches ||
              (event.target as HTMLElement).closest(".vstack-arrow")
            )
              return;
            gesture.current = { x: event.clientX, y: event.clientY };
            const card = (event.target as HTMLElement).closest<HTMLElement>(".vstack-card");
            card?.setPointerCapture(event.pointerId);
          }}
          onPointerUp={(event) => {
            const start = gesture.current;
            gesture.current = null;
            if (!start) return;
            const dx = event.clientX - start.x;
            const dy = event.clientY - start.y;
            if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
              swiped.current = true;
              go(dx < 0 ? 1 : -1);
            }
          }}
          onPointerCancel={() => {
            gesture.current = null;
          }}
          onClickCapture={(event) => {
            if (swiped.current) {
              event.preventDefault();
              event.stopPropagation();
              swiped.current = false;
            }
          }}
        >
          {videos.map((v, i) => {
            const d = (i - active + n) % n;
            const pos = d > n / 2 ? d - n : d;
            const clampedPos = Math.max(-2, Math.min(2, pos));
            const hidden = Math.abs(pos) > 2;
            return (
              <Button
                variant="ghost"
                key={v.id}
                type="button"
                className="vstack-card"
                data-pos={hidden ? undefined : clampedPos}
                style={hidden ? { opacity: 0, pointerEvents: "none" } : undefined}
                tabIndex={pos === 0 ? 0 : -1}
                aria-hidden={pos !== 0}
                aria-label={`Play ${v.title}`}
                onClick={() => (pos === 0 ? setOpen(i) : setActive(i))}
              >
                <img
                  src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                  alt={v.title}
                  loading="lazy"
                />
                <span className="vstack-shade photo-shade" />
                <span className="vstack-play">
                  <Play fill="currentColor" />
                </span>
                <span className="vstack-cap">
                  <em>{v.tag}</em>
                  <strong>{v.title}</strong>
                </span>
              </Button>
            );
          })}
          <Button
            variant="ghost"
            size="icon"
            type="button"
            className="vstack-arrow is-prev"
            aria-label="Previous video"
            onClick={() => go(-1)}
          >
            <ChevronLeft />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            type="button"
            className="vstack-arrow is-next"
            aria-label="Next video"
            onClick={() => go(1)}
          >
            <ChevronRight />
          </Button>
        </div>
      </div>

      <Dialog
        open={open !== null}
        onOpenChange={(o) => {
          if (!o) setOpen(null);
        }}
      >
        <DialogContent className="max-w-4xl border border-white/15 bg-black p-2 sm:p-3">
          <DialogTitle className="sr-only">{cur?.title ?? "HKS YouTube video"}</DialogTitle>
          <DialogDescription className="sr-only">
            Horizontal YouTube video from HKS school channel.
          </DialogDescription>
          {cur && (
            <div className="aspect-video w-full overflow-hidden rounded-lg bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${cur.id}?autoplay=1&rel=0`}
                title={cur.title}
                className="h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
