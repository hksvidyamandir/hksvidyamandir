import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Cpu,
  FlaskConical,
  Globe2,
  Languages,
  Sparkles,
} from "lucide-react";
import { img } from "@/assets/site";
import { CardGrid, CtaBand, PageHero, Section, SectionHead } from "@/components/site/blocks";
import { seo } from "@/lib/seo";
import { ROUTES } from "@/lib/seo-routes";

export const Route = createFileRoute("/international-cbse-schools-curriculum-in-bangalore")({
  head: () =>
    seo(
      "International CBSE Schools Curriculum in Bangalore | HKS",
      "Explore the international CBSE schools curriculum and syllabus in Bangalore at HKS Vidyamandir, serving South Bangalore, West Bangalore & Kengeri. Visit us.",
      ROUTES.cbseCurriculum,
    ),
  component: InternationalCbseCurriculumPage,
});

const STAGES = [
  {
    code: "01",
    stage: "Foundational Stage",
    grades: "Nursery, LKG, UKG & Grades 1–2",
    to: ROUTES.earlyYears,
    focus:
      "Montessori-inspired, play- and inquiry-led learning focused on phonics, numeracy, storytelling, sensory play, and observation-led growth with zero written exams.",
  },
  {
    code: "02",
    stage: "Preparatory Stage",
    grades: "Grades 3, 4 & 5",
    to: ROUTES.primary,
    focus:
      "Connected NCERT & CBSE concepts paired with daily literacy, Vedic Maths, hands-on science labs, robotics introductions, Olympiads from Grade 4, and the Four Vidyas.",
  },
  {
    code: "03",
    stage: "Middle & High School",
    grades: "Grades 6, 7, 8, 9 & 10",
    to: ROUTES.highSchool,
    focus:
      "Deep CBSE subject mastery, coding & AI, ten bagless experiential days, integrated NEET/JEE foundation from Grade 6, Model UN, and structured Class 10 board readiness.",
  },
  {
    code: "04",
    stage: "Senior Secondary",
    grades: "Grades 11 & 12 (Science & Commerce)",
    to: ROUTES.seniorSecondary,
    focus:
      "CBSE Science (PCMB/PCMC) and Commerce streams with daily lab practicals, integrated NEET, JEE, CUET, Digital SAT & IELTS coaching, and university career counselling.",
  },
] as const;

const PILLARS = [
  {
    title: "NEP 2020-Aligned CBSE Syllabus",
    text: "Structured 5+3+3+4 progression balancing strong NCERT conceptual clarity with real-world application and competency-based assessments.",
    icon: <BookOpen className="h-5 w-5" aria-hidden="true" />,
  },
  {
    title: "Vedic Maths & Quantitative Thinking",
    text: "Mental agility, logical reasoning, and Olympiad problem-solving built into weekly classes from Primary through High School.",
    icon: <Brain className="h-5 w-5" aria-hidden="true" />,
  },
  {
    title: "Coding, AI & Robotics Labs",
    text: "Hands-on programming, AI & machine learning concepts, electronics, and maker studio projects woven directly into the school timetable.",
    icon: <Cpu className="h-5 w-5" aria-hidden="true" />,
  },
  {
    title: "Daily Science, Maths & VR/AR Labs",
    text: "Dedicated Physics, Chemistry, Biology, Maths, Astronomy, and immersive VR/AR discovery rooms where students learn by experimenting.",
    icon: <FlaskConical className="h-5 w-5" aria-hidden="true" />,
  },
  {
    title: "Three-Language Mastery",
    text: "Strong English communication alongside Hindi and Kannada, enriched by debate, public speaking, creative writing, and Model UN.",
    icon: <Languages className="h-5 w-5" aria-hidden="true" />,
  },
  {
    title: "Global Outlook & Four Vidyas",
    text: "Krishi, Khel, Anubhav, and Samskriti Vidya combine sustainability, sports, STEM innovation, and Indian heritage with international exam readiness.",
    icon: <Globe2 className="h-5 w-5" aria-hidden="true" />,
  },
];

const HIGHLIGHTS = [
  "CBSE Affiliation No. 830417 — Nursery to Grade 12 on one Kengeri campus",
  "Ten NEP 2020 Bagless Days every year for field visits, crafts, and community projects",
  "Integrated IMO, NSO, IEO & IGKO Olympiad preparation starting Grade 4",
  "Built-in NEET & JEE foundation from Grade 6 and Digital SAT / IELTS guidance in Grades 9–12",
  "Serving families across Kengeri, Sulikere, RR Nagar, Mysore Road, South Bangalore & West Bangalore",
  "100% CBSE Board pass track record backed by small mentor-guided sections",
];

function InternationalCbseCurriculumPage() {
  return (
    <>
      <PageHero
        crumb="CBSE Curriculum"
        eyebrow="Nursery to Grade 12 · Kengeri, South & West Bangalore"
        title="International CBSE curriculum built for real-world thinkers"
        intro="Discover how HKS Vidyamandir pairs the NCERT & CBSE syllabus with Vedic Maths, coding and AI, ten bagless days, daily labs, NEET/JEE foundation, and our Four Vidyas."
        image={img.building}
      />

      {/* 1. 5+3+3+4 Stage-Wise Curriculum */}
      <Section>
        <SectionHead
          center
          eyebrow="NEP 2020 · 5+3+3+4 Framework"
          title="Stage-by-stage CBSE syllabus from Nursery to Grade 12"
          intro="Every stage builds smoothly on the previous one—nurturing joyful curiosity in Early Years through confident CBSE board and competitive exam mastery in Grade 12."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {STAGES.map((item) => (
            <article
              key={item.code}
              className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-navy/30 hover:shadow-soft"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-3xl font-semibold text-gold">
                    {item.code}
                  </span>
                  <span className="rounded-full bg-cream px-3 py-1 text-xs font-semibold text-navy">
                    {item.grades}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-medium text-navy">{item.stage}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground">{item.focus}</p>
              </div>
              <Link
                to={item.to}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-cta"
              >
                Explore {item.stage}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </Section>

      {/* 2. Beyond the Textbook Pillars */}
      <Section tone="cream">
        <SectionHead
          center
          eyebrow="Global outlook, CBSE depth"
          title="Six curriculum pillars that go beyond rote learning"
          intro="Families across South Bangalore, West Bangalore, and Kengeri choose HKS Vidyamandir for a syllabus that combines academic rigour with daily hands-on discovery."
        />
        <CardGrid cols={3} items={PILLARS} />
      </Section>

      {/* 3. Key Curriculum Highlights & Quick Links */}
      <Section>
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHead
              eyebrow="Why parents choose our syllabus"
              title="Designed for CBSE excellence and future readiness"
              intro="No external coaching rush—academics, labs, Olympiads, competitive exam foundations, and co-curricular growth all happen thoughtfully inside the school day."
            />
            <ul className="mt-6 space-y-3">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm leading-relaxed text-foreground"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#2f7d4a]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cream text-navy">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl font-medium text-navy">
                Explore connected programmes
              </h3>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Dive deeper into how our CBSE curriculum connects with laboratories, competitive
              exams, and our Four Vidyas.
            </p>
            <nav aria-label="Curriculum links" className="mt-5 space-y-2.5">
              {[
                { label: "CBSE Academics Overview", to: ROUTES.academics },
                { label: "Science, Maths & Astronomy Labs", to: ROUTES.coreScienceMathLabs },
                { label: "Coding, AI & Robotics Classes", to: ROUTES.technologyAiMakerLabs },
                { label: "Competitive Exams (NEET, JEE & SAT)", to: ROUTES.competitiveExams },
                { label: "Experiential Learning & VR/AR Zones", to: ROUTES.experientialLearning },
                { label: "Admissions 2026–27 & Age Criteria", to: ROUTES.admissions },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to as string}
                  className="flex items-center justify-between rounded-xl border border-border bg-background px-4 py-3 text-sm font-semibold text-navy transition-colors hover:border-navy/40 hover:text-cta"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </Section>

      <CtaBand
        title="Experience the HKS CBSE curriculum in person"
        text="Book a campus visit at our Kengeri campus in South-West Bangalore to tour our smart classrooms, robotics and VR/AR labs, and speak with our academic coordinators."
      />
    </>
  );
}
