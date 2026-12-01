import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Backpack,
  BarChart3,
  BookOpen,
  Calendar,
  Check,
  Clock,
  Eye,
  Globe,
  GraduationCap,
  HandHeart,
  Heart,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
  Users,
  Wallet,
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { CtaBand } from "@/components/site/blocks";
import { SITE } from "@/lib/site";
import type { VidyaGalleryPhoto } from "@/lib/vidya-gallery";

export type VidyaTrackId = "krishi" | "khel" | "anubhav" | "samskriti";

export const VIDYA_TRACKS: {
  id: VidyaTrackId;
  name: string;
  to: "/krishi-vidya" | "/khel-vidya" | "/anubhav-vidya" | "/samskriti-vidya";
  dotVar: string;
  sub: string;
}[] = [
  { id: "krishi", name: "Krishi Vidya", to: "/krishi-vidya", dotVar: "#2f7d4a", sub: "Farming, horticulture & ecology" },
  { id: "khel", name: "Khel Vidya", to: "/khel-vidya", dotVar: "#d9482b", sub: "Sports, fitness & wellbeing" },
  { id: "anubhav", name: "Anubhav Vidya", to: "/anubhav-vidya", dotVar: "#4352d1", sub: "Experiential learning & labs" },
  { id: "samskriti", name: "Samskriti Vidya", to: "/samskriti-vidya", dotVar: "#a3264f", sub: "Culture, arts & heritage" },
];

export type GlanceIconKey =
  | "users"
  | "clock"
  | "pin"
  | "teacher"
  | "wallet"
  | "bag"
  | "book"
  | "star"
  | "globe"
  | "heart"
  | "calendar"
  | "chart"
  | "first"
  | "eye"
  | "mail";

export type GlanceItem = {
  icon: GlanceIconKey;
  label: string;
  value: string;
};

export type GradeBandContent = {
  focus: string;
  doItems: string[];
  often: string;
  home: string;
};

export type FaqItem = {
  q: string;
  a: string;
};

const GLANCE_ICONS: Record<GlanceIconKey, typeof Users> = {
  users: Users,
  clock: Clock,
  pin: MapPin,
  teacher: GraduationCap,
  wallet: Wallet,
  bag: Backpack,
  book: BookOpen,
  star: Star,
  globe: Globe,
  heart: Heart,
  calendar: Calendar,
  chart: BarChart3,
  first: Award,
  eye: Eye,
  mail: Mail,
};

const GRADE_BANDS = [
  { label: "Nursery – Grade 2", ages: "Ages 3 to 7" },
  { label: "Grades 3 – 5", ages: "Ages 8 to 10" },
  { label: "Grades 6 – 8", ages: "Ages 11 to 13" },
  { label: "Grades 9 – 10", ages: "Ages 14 to 15" },
  { label: "Grades 11 – 12", ages: "Ages 16 to 17" },
] as const;

/** Triggers once when an element enters the viewport (SSR-safe). */
export function useInViewOnce<T extends HTMLElement>(threshold = 0.08) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            obs.disconnect();
            break;
          }
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, inView };
}

export function VidyaGlance({ name, items }: { name: string; items: GlanceItem[] }) {
  return (
    <section className="vk-glance" aria-label={`${name} at a glance`}>
      <div className="container-site vk-glance-grid">
        <div className="vk-glance-ttl">
          <h2>{name} at a glance</h2>
        </div>
        {items.map((item) => {
          const Icon = GLANCE_ICONS[item.icon];
          return (
            <div key={item.label} className="vk-glance-cell">
              <Icon className="h-4 w-4" style={{ color: "var(--vt)" }} strokeWidth={1.6} />
              <small>{item.label}</small>
              <b>{item.value}</b>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function VidyaGradeFinder({
  name,
  grades,
}: {
  name: string;
  grades: GradeBandContent[];
}) {
  const [selected, setSelected] = useState(1);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("hksGrade");
      if (saved !== null) {
        const idx = Number(saved);
        if (!Number.isNaN(idx) && grades[idx]) setSelected(idx);
      }
    } catch {
      // ignore storage errors
    }
  }, [grades]);

  const choose = (idx: number) => {
    setSelected(idx);
    try {
      window.localStorage.setItem("hksGrade", String(idx));
    } catch {
      // ignore storage errors
    }
  };

  const currentBand = GRADE_BANDS[selected] ?? GRADE_BANDS[0];
  const current = grades[selected] ?? grades[0]!;

  return (
    <section className="vk-band vk-ground-soft border-y border-border" id="your-child">
      <div className="container-site">
        <div className="vk-head">
          <div>
            <p className="vk-kicker">For parents</p>
            <h2>What will my child do in {name}?</h2>
          </div>
          <p className="vk-lede">
            Choose your child&apos;s grade to see weekly activities, timetable rhythm, and what
            you&apos;re likely to notice at home.
          </p>
        </div>

        <div className="vk-finder">
          <div>
            <div className="vk-gpick" role="tablist" aria-label="Choose your child's grade">
              {GRADE_BANDS.map((band, i) => (
                <button
                  key={band.label}
                  type="button"
                  role="tab"
                  aria-selected={selected === i}
                  onClick={() => choose(i)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                      e.preventDefault();
                      choose((i + 1) % GRADE_BANDS.length);
                    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                      e.preventDefault();
                      choose((i + GRADE_BANDS.length - 1) % GRADE_BANDS.length);
                    }
                  }}
                >
                  <span>{band.label}</span>
                  <small>{band.ages}</small>
                </button>
              ))}
            </div>
            <p className="mt-2.5 px-1 text-xs text-muted-foreground">
              Your selection stays remembered across all four Vidya pages.
            </p>
          </div>

          <div className="vk-gpanel" role="tabpanel" aria-live="polite">
            <div key={selected} className="vk-fadeswap">
              <span
                className="font-mono text-xs font-medium tabular-nums"
                style={{ color: "var(--vt)" }}
              >
                {currentBand.label} · {currentBand.ages}
              </span>
              <h3 className="mt-2 font-display text-2xl font-medium text-navy md:text-3xl">
                {current.focus}
              </h3>

              <div className="mt-6 grid gap-6 border-t border-border pt-6 md:grid-cols-[1.2fr_0.8fr]">
                <div>
                  <h4 className="mb-3 font-sans text-xs font-medium text-muted-foreground">
                    What they do
                  </h4>
                  <ul className="space-y-2.5">
                    {current.doItems.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: "var(--vt)" }}
                          strokeWidth={1.7}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-4">
                  <div className="rounded-lg border border-border p-4" style={{ backgroundColor: "var(--vt-soft)" }}>
                    <h4 className="font-sans text-xs font-medium text-navy">How often</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground">{current.often}</p>
                  </div>
                  <div className="rounded-lg border border-border p-4" style={{ backgroundColor: "var(--vt-soft)" }}>
                    <h4 className="font-sans text-xs font-medium text-navy">
                      What you may notice at home
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground">{current.home}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Word-by-word scroll-lit editorial statement band (faithful to artifacts). */
export function VidyaTagline({ text, note }: { text: string; note?: string }) {
  const cleanText = text.replace(/\*/g, "");
  const words = text.split(" ").map((raw) => ({
    accent: raw.startsWith("*"),
    word: raw.replace(/^\*/, ""),
  }));
  const sectionRef = useRef<HTMLElement | null>(null);
  const [litCount, setLitCount] = useState(words.length);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const progress = Math.min(1, Math.max(0, (vh * 0.82 - rect.top) / (vh * 0.55)));
      setLitCount(Math.max(2, Math.round(progress * words.length)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [words.length]);

  return (
    <section ref={sectionRef} className="vk-tagline" aria-label={cleanText}>
      <div className="container-site max-w-4xl text-center">
        <p className="vk-tagline-text mx-auto">
          {words.map((item, i) => (
            <span
              key={`${item.word}-${i}`}
              className={`vk-tw ${item.accent ? "is-acc" : ""} ${i < litCount ? "is-lit" : ""}`}
            >
              {item.word}
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </p>
        {note && <p className="mx-auto mt-5 max-w-xl text-sm text-muted-foreground">{note}</p>}
      </div>
    </section>
  );
}

export function VidyaEssentials({
  kit,
  progress,
  join,
  safety,
}: {
  kit: string[];
  progress: string[];
  join: string[];
  safety: string[];
}) {
  return (
    <section className="vk-band vk-ground-paper">
      <div className="container-site">
        <div className="vk-head">
          <div>
            <p className="vk-kicker">Practical details</p>
            <h2>Everything parents usually ask us first</h2>
          </div>
          <p className="vk-lede">
            What to send with your child, how progress is shared, and how families take part.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <article className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6">
            <div className="flex items-center gap-3">
              <span
                className="grid h-10 w-10 place-items-center rounded-lg"
                style={{ backgroundColor: "var(--vt-soft)", color: "var(--vt)" }}
              >
                <Backpack className="h-4 w-4" strokeWidth={1.6} />
              </span>
              <h3 className="font-display text-lg font-medium text-navy">What to send</h3>
            </div>
            <ul className="space-y-2.5 border-t border-border pt-4">
              {kit.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--vt)" }} strokeWidth={1.7} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6">
            <div className="flex items-center gap-3">
              <span
                className="grid h-10 w-10 place-items-center rounded-lg"
                style={{ backgroundColor: "var(--vt-soft)", color: "var(--vt)" }}
              >
                <Eye className="h-4 w-4" strokeWidth={1.6} />
              </span>
              <h3 className="font-display text-lg font-medium text-navy">
                How you&apos;ll see progress
              </h3>
            </div>
            <ul className="space-y-2.5 border-t border-border pt-4">
              {progress.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--vt)" }} strokeWidth={1.7} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6">
            <div className="flex items-center gap-3">
              <span
                className="grid h-10 w-10 place-items-center rounded-lg"
                style={{ backgroundColor: "var(--vt-soft)", color: "var(--vt)" }}
              >
                <HandHeart className="h-4 w-4" strokeWidth={1.6} />
              </span>
              <h3 className="font-display text-lg font-medium text-navy">How you can join in</h3>
            </div>
            <ul className="space-y-2.5 border-t border-border pt-4">
              {join.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--vt)" }} strokeWidth={1.7} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="mt-5 grid gap-6 rounded-xl bg-ink p-6 text-white md:grid-cols-[0.65fr_1.35fr] md:p-8">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-[#ffd27a]" strokeWidth={1.6} />
            <div>
              <h3 className="font-display text-xl font-medium text-white">Safety and care</h3>
              <p className="mt-1 text-sm text-white/85">
                Standard supervision and wellbeing safeguards across every session.
              </p>
            </div>
          </div>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {safety.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-white/95">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#ffd27a]" strokeWidth={1.7} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function VidyaFaqSection({
  name,
  intro,
  faqs,
}: {
  name: string;
  intro: string;
  faqs: FaqItem[];
  tone?: "soft" | "paper";
}) {
  return (
    <section className="vk-band border-t border-border bg-card">
      <div className="container-site grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="vk-kicker">Parent guide</p>
          <h2 className="font-display text-3xl font-medium leading-[1.12] text-navy">
            Common questions about {name}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-foreground">{intro}</p>

          <aside
            aria-label="Contact the school"
            className="mt-8 space-y-2 rounded-xl border border-border bg-background p-5"
          >
            <h3 className="font-display text-lg font-medium text-navy">Still have a question?</h3>
            <p className="pb-2 text-xs text-muted-foreground">
              Our admissions team is happy to walk you through {name} in person.
            </p>
            <a
              href={SITE.phoneHref}
              className="flex items-center gap-3 rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm font-medium text-navy transition-colors hover:border-navy/40"
            >
              <Phone className="h-4 w-4 shrink-0" style={{ color: "var(--vt)" }} strokeWidth={1.6} />
              <span>
                Call admissions
                <small className="block text-xs font-normal text-muted-foreground">
                  {SITE.phone}
                </small>
              </span>
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="flex items-center gap-3 rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm font-medium text-navy transition-colors hover:border-navy/40"
            >
              <Mail className="h-4 w-4 shrink-0" style={{ color: "var(--vt)" }} strokeWidth={1.6} />
              <span className="min-w-0 break-all">
                Email us
                <small className="block text-xs font-normal text-muted-foreground">
                  {SITE.email}
                </small>
              </span>
            </a>
            <Link
              to="/admissions"
              hash="enquire"
              className="flex items-center gap-3 rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm font-medium text-navy transition-colors hover:border-navy/40"
            >
              <Calendar className="h-4 w-4 shrink-0" style={{ color: "var(--vt)" }} strokeWidth={1.6} />
              <span>
                Book a campus tour
                <small className="block text-xs font-normal text-muted-foreground">
                  See a session in action
                </small>
              </span>
            </Link>
          </aside>
        </div>

        <div>
          <Accordion
            type="single"
            collapsible
            {...(faqs[0]?.q ? { defaultValue: faqs[0].q } : {})}
            className="border-t border-border"
          >
            {faqs.map((faq) => (
              <AccordionItem key={faq.q} value={faq.q} className="border-border">
                <AccordionTrigger className="py-4 text-left font-display text-lg font-medium text-navy hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-sm leading-relaxed text-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

const MARQUEE_HALF_COUNT = 6;

function buildMarqueeRows(
  photos: VidyaGalleryPhoto[],
): [VidyaGalleryPhoto[], VidyaGalleryPhoto[]] {
  const n = photos.length;
  if (n === 0) return [[], []];

  const halfStart = n >= 2 ? Math.floor(n / 2) : 0;
  const rowOne: VidyaGalleryPhoto[] = [];
  const rowTwo: VidyaGalleryPhoto[] = [];

  for (let i = 0; i < MARQUEE_HALF_COUNT; i++) {
    const p1 = photos[i % n];
    const p2 = photos[(halfStart + i) % n];
    if (p1) rowOne.push(p1);
    if (p2) rowTwo.push(p2);
  }
  return [rowOne, rowTwo];
}

export function VidyaPhotoMarquee({
  name,
  photos,
}: {
  name: string;
  photos: VidyaGalleryPhoto[];
}) {
  const [zoomed, setZoomed] = useState<VidyaGalleryPhoto | null>(null);

  if (photos.length === 0) return null;

  const [rowOneHalf, rowTwoHalf] = buildMarqueeRows(photos);

  return (
    <section className="vk-pmq" aria-label={`${name} photo gallery`}>
      <div className="vk-pmq-rows">
        {/* Row 1 — single locked track gliding left (0 -> -50%) */}
        <div className="vk-pmq-row">
          <div className="vk-pmq-track is-left">
            {[0, 1].map((dup) => (
              <div key={`r1-set-${dup}`} className="vk-pmq-set" aria-hidden={dup === 1 ? true : undefined}>
                {rowOneHalf.map((photo, idx) => (
                  <button
                    key={`r1-${dup}-${idx}-${photo.src}`}
                    type="button"
                    tabIndex={dup === 1 ? -1 : 0}
                    aria-label={`View ${photo.title} photo`}
                    onClick={() => setZoomed(photo)}
                    className="vk-pmq-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                  >
                    <img src={photo.src} alt={dup === 0 ? photo.title : ""} loading="eager" />
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 — single locked track gliding right (-50% -> 0) */}
        <div className="vk-pmq-row">
          <div className="vk-pmq-track is-right">
            {[0, 1].map((dup) => (
              <div key={`r2-set-${dup}`} className="vk-pmq-set" aria-hidden={dup === 1 ? true : undefined}>
                {rowTwoHalf.map((photo, idx) => (
                  <button
                    key={`r2-${dup}-${idx}-${photo.src}`}
                    type="button"
                    tabIndex={dup === 1 ? -1 : 0}
                    aria-label={`View ${photo.title} photo`}
                    onClick={() => setZoomed(photo)}
                    className="vk-pmq-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                  >
                    <img src={photo.src} alt={dup === 0 ? photo.title : ""} loading="eager" />
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <Dialog open={zoomed !== null} onOpenChange={(open) => { if (!open) setZoomed(null); }}>
        <DialogContent className="max-w-3xl overflow-hidden rounded-2xl border border-border bg-card p-3 sm:p-4">
          {zoomed && (
            <>
              <DialogTitle className="sr-only">{zoomed.title}</DialogTitle>
              <DialogDescription className="sr-only">{zoomed.caption}</DialogDescription>
              <div className="overflow-hidden rounded-xl bg-muted">
                <img
                  src={zoomed.src}
                  alt={zoomed.title}
                  className="max-h-[75dvh] w-full object-contain"
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

export function VidyaPhotoGallery({
  kicker,
  title,
  lede,
  photos,
  id,
}: {
  kicker: string;
  title: string;
  lede: string;
  photos: VidyaGalleryPhoto[];
  id?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState<number | null>(null);

  const scrollByCard = (dir: number) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.getBoundingClientRect().width + 20 : 340;
    const nextIdx = (active + dir + photos.length) % photos.length;
    setActive(nextIdx);
    if (nextIdx === 0 && dir > 0) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else if (nextIdx === photos.length - 1 && dir < 0) {
      el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    } else {
      el.scrollBy({ left: dir * step, behavior: "smooth" });
    }
  };

  const jumpTo = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.children[idx] as HTMLElement | undefined;
    setActive(idx);
    if (card) {
      el.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
    }
  };

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    if (!firstCard) return;
    const step = firstCard.getBoundingClientRect().width + 20;
    if (step <= 0) return;
    const idx = Math.max(0, Math.min(photos.length - 1, Math.round(el.scrollLeft / step)));
    if (idx !== active) setActive(idx);
  };

  const zoomedPhoto = zoomed !== null ? photos[zoomed] : undefined;

  return (
    <section
      id={id}
      className="vk-band vk-ground-paper border-t border-border"
      aria-roledescription="carousel"
      aria-label={title}
    >
      <div className="container-site">
        <div className="vk-head">
          <div>
            <p className="vk-kicker">{kicker}</p>
            <h2>{title}</h2>
          </div>
          <p className="vk-lede">{lede}</p>
        </div>

        <div className="mb-4 flex items-center justify-between gap-4">
          <p className="font-mono text-xs font-medium text-muted-foreground tabular-nums" role="status" aria-live="polite">
            {String(active + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")} · Swipe or tap any photo
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label={`Previous ${title} photo`}
              className="grid h-11 w-11 touch-manipulation place-items-center rounded-full border border-border bg-card text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label={`Next ${title} photo`}
              className="grid h-11 w-11 touch-manipulation place-items-center rounded-full border border-border bg-card text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={handleScroll}
          tabIndex={0}
          role="group"
          aria-label={`${title} slides`}
          className="vk-hs vk-hs-gallery"
        >
          {photos.map((photo, idx) => (
            <figure
              key={photo.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${photos.length}: ${photo.title}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
            >
              <button
                type="button"
                onClick={() => setZoomed(idx)}
                aria-label={`View ${photo.title} full size`}
                className="relative aspect-[4/3] w-full touch-manipulation overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                <img
                  src={photo.src}
                  alt={`${photo.title} — ${photo.caption}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 [@media(hover:hover)]:group-hover:scale-105"
                />
                <span
                  className="absolute bottom-3 left-3 rounded-full px-3 py-1 text-xs font-semibold text-white"
                  style={{ backgroundColor: "var(--vt-deep)" }}
                >
                  {photo.tag}
                </span>
              </button>
              <figcaption className="flex flex-1 flex-col gap-1.5 p-5">
                <h3 className="font-display text-lg font-medium leading-snug text-navy">
                  {photo.title}
                </h3>
                <p className="text-sm leading-relaxed text-foreground/90">{photo.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <nav aria-label={`Choose ${title} photo`} className="mt-4 flex flex-wrap justify-center gap-1.5">
          {photos.map((photo, idx) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => jumpTo(idx)}
              aria-label={`Show ${photo.title}`}
              aria-current={idx === active ? "true" : undefined}
              className="grid h-7 min-w-7 touch-manipulation place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              <span
                className={`block h-2 rounded-full transition-all ${
                  idx === active ? "w-6" : "w-2 bg-border"
                }`}
                style={idx === active ? { backgroundColor: "var(--vt)" } : undefined}
              />
            </button>
          ))}
        </nav>
      </div>

      <Dialog open={zoomed !== null} onOpenChange={(open) => { if (!open) setZoomed(null); }}>
        <DialogContent className="max-w-3xl overflow-hidden rounded-2xl border border-border bg-card p-3 sm:p-5">
          {zoomedPhoto && (
            <>
              <div className="overflow-hidden rounded-xl bg-muted">
                <img
                  src={zoomedPhoto.src}
                  alt={`${zoomedPhoto.title} — ${zoomedPhoto.caption}`}
                  className="max-h-[70dvh] w-full object-contain"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-1">
                <div>
                  <span
                    className="inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold"
                    style={{ backgroundColor: "var(--vt-soft)", color: "var(--vt-deep)" }}
                  >
                    {zoomedPhoto.tag}
                  </span>
                  <DialogTitle className="mt-1.5 font-display text-xl font-medium text-navy">
                    {zoomedPhoto.title}
                  </DialogTitle>
                  <DialogDescription className="mt-1 text-sm text-foreground">
                    {zoomedPhoto.caption}
                  </DialogDescription>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() => setZoomed((z) => (z === null ? 0 : (z - 1 + photos.length) % photos.length))}
                    className="grid h-10 w-10 touch-manipulation place-items-center rounded-full border border-border bg-background text-navy hover:bg-navy hover:text-white"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => setZoomed((z) => (z === null ? 0 : (z + 1) % photos.length))}
                    className="grid h-10 w-10 touch-manipulation place-items-center rounded-full border border-border bg-background text-navy hover:bg-navy hover:text-white"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

export function VidyaTail({ active }: { active: VidyaTrackId }) {
  const idx = VIDYA_TRACKS.findIndex((t) => t.id === active);
  const prev = VIDYA_TRACKS[(idx + 3) % 4]!;
  const next = VIDYA_TRACKS[(idx + 1) % 4]!;

  return (
    <>
      <section className="border-t border-border bg-background">
        <div className="container-site flex flex-wrap items-center justify-between gap-6 py-8">
          <Link to={prev.to} className="group flex flex-col gap-1">
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
              Previous Vidya
            </span>
            <span className="font-display text-xl font-medium text-navy transition-colors group-hover:text-cta sm:text-2xl">
              {prev.name}
            </span>
          </Link>
          <Link to={next.to} className="group flex flex-col items-end gap-1 text-right">
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              Next Vidya
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </span>
            <span className="font-display text-xl font-medium text-navy transition-colors group-hover:text-cta sm:text-2xl">
              {next.name}
            </span>
          </Link>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
