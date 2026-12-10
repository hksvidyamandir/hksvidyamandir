import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { VIDYA_ASSETS } from "@/lib/vidya-gallery";
import { seo } from "@/lib/seo";
import { ROUTES } from "@/lib/seo-routes";
import { COCURRICULAR_PAGES } from "@/lib/cocurricular-pages-data";
import { CardGrid, CtaBand, PillList, Section, SectionHead, Split } from "@/components/site/blocks";
import { HeroEnquiryCard } from "@/components/site/CroEnquiryBanner";
import { DoodleUnderline } from "@/components/site/EducationDoodles";
import { CoCurricularWidget } from "@/components/site/cocurricular/CoCurricularWidgets";

export const Route = createFileRoute("/co-curricular-activities-in-schools-in-bangalore")({
  head: () =>
    seo(
      "Co-Curricular Activities in Schools in Bangalore | HKS",
      "Extracurricular activities in schools in Bangalore and CBSE student development beyond the syllabus at HKS, Kengeri, for South & West. Admissions open.",
      ROUTES.campusLife,
    ),
  component: Life,
});

const TRACK_PANELS = [
  {
    id: "krishi",
    num: "01",
    label: "Farming, horticulture & ecology",
    name: "Krishi Vidya",
    to: "/schools-with-organic-farming-in-bangalore" as const,
    image: VIDYA_ASSETS.krishiPlanting,
    text: "Organic farming, horticulture, composting and environmental science in our campus gardens.",
  },
  {
    id: "khel",
    num: "02",
    label: "Sports, fitness & wellbeing",
    name: "Khel Vidya",
    to: "/school-sports-programs-in-bangalore" as const,
    image: VIDYA_ASSETS.khelRunningRace,
    text: "Twenty-four sports and disciplines with trained coaches, plus yoga, meditation and Sports Day.",
  },
  {
    id: "anubhav",
    num: "03",
    label: "Experiential learning & labs",
    name: "Anubhav Vidya",
    to: "/stem-schools-in-bangalore" as const,
    image: VIDYA_ASSETS.labVr,
    text: "Nine experiential zones and thirteen labs: VR, AR, astronomy, robotics, business and debate.",
  },
  {
    id: "samskriti",
    num: "04",
    label: "Culture, arts & heritage",
    name: "Samskriti Vidya",
    to: "/arts-culture-school-in-bangalore" as const,
    image: VIDYA_ASSETS.samDanceStudio,
    text: "Music, dance, theatre, art, three languages, the festival year and Karnataka's heritage.",
  },
] as const;

function Life() {
  return (
    <div className="vk-page bg-background text-foreground">
      {/* Unified Co-Curricular Hero + Full CRO Form on same ground */}
      <section className="ac-hero pt-8 pb-12 md:pt-12 md:pb-16">
        <div className="container-site">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-white/80">
            <Link to="/" className="transition-colors hover:text-white">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-[#ffd27a]">Co-Curricular</span>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="inline-flex flex-wrap items-center gap-2 text-sm font-semibold text-[#ffd27a]">
                <span className="rounded-full bg-white/12 px-3 py-1 text-xs font-semibold text-[#ffd27a]">
                  Four Vidyas
                </span>
                <span>Nursery to Grade 12</span>
              </p>
              <h1 className="mt-4 max-w-[14ch] font-display text-4xl font-medium leading-[1.06] tracking-[-0.02em] text-white sm:text-5xl md:text-6xl">
                Four ways to grow beyond the classroom
              </h1>
              <DoodleUnderline className="mt-3 w-32" color="#ffd27a" />
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90 md:text-lg">
                Every child learns through four timetabled pillars: the soil, the field, the lab and
                the stage.
              </p>
            </div>
            <div className="lg:col-span-5">
              <HeroEnquiryCard
                context="Co-Curricular — Four Vidyas"
                title="Visit Our Campus & Four Vidyas"
                subtitle="Book a tour of our gardens, sports grounds, 13 labs and auditorium."
                ctaLabel="Book a Campus Tour"
                accentColor="#303783"
              />
            </div>
          </div>

          <div className="vk-hub-panels mt-12">
            {TRACK_PANELS.map((panel, i) => (
              <Link
                key={panel.id}
                to={panel.to}
                className={`vk-hub-panel border border-border bg-ink ${i === 0 ? "is-first" : ""}`}
              >
                <img
                  src={panel.image}
                  alt={panel.name}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(16, 20, 48, 0.14) 0%, rgba(16, 20, 48, 0.65) 55%, rgba(16, 20, 48, 0.94) 100%)",
                  }}
                />
                <div className="relative z-10">
                  <small className="font-mono text-xs text-[#ffd27a]">
                    {panel.num} · {panel.label}
                  </small>
                  <h2 className="mt-1 font-display text-2xl font-medium text-white md:text-3xl">
                    {panel.name}
                  </h2>
                  <div className="vk-hub-more">
                    <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-white/95">
                      {panel.text}
                    </p>
                    <span className="mt-3.5 inline-flex items-center gap-1.5 border-b border-[#ffd27a] pb-0.5 text-sm font-medium text-white">
                      Explore {panel.name}
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {COCURRICULAR_PAGES["index"]?.widgets["dir"] && (
        <section className="vk-band vk-ground-soft border-b border-border" data-sec="overview">
          <div className="container-site">
            <div className="vk-head">
              <div>
                <p className="vk-kicker">Explore all 26 co-curricular pages</p>
                <h2>Nine areas of campus life</h2>
              </div>
              <p className="vk-lede">
                Pick any area to explore its dedicated pages, interactive planners, lab directories
                and parent FAQs.
              </p>
            </div>
            <CoCurricularWidget config={COCURRICULAR_PAGES["index"].widgets["dir"]} />
          </div>
        </section>
      )}

      <Section>
        <SectionHead center eyebrow="Holistic development" title="Skills for life" />
        <CardGrid
          cols={4}
          items={[
            { title: "Leadership & Teamwork", text: "Student Leadership Council, houses and team-building camps." },
            { title: "Communication", text: "Debates, elocution and public speaking from early grades." },
            { title: "Critical Thinking", text: "Problem-solving challenges and innovation projects." },
            { title: "Emotional Intelligence", text: "Mindfulness, counselling and peer support." },
            { title: "Career Counselling", text: "Guidance on streams, careers and universities." },
            { title: "Life Skills", text: "Organic farming, horticulture and practical skills." },
            { title: "Community Service", text: "Social responsibility and outreach initiatives." },
            { title: "Creativity", text: "Art, craft, music, theatre and design." },
          ]}
        />
      </Section>

      <Section tone="cream">
        <Split image={VIDYA_ASSETS.samArtStudio} alt="Students taking part in club activities">
          <SectionHead eyebrow="Clubs & societies" title="Find your passion" />
          <PillList
            items={[
              "Debate & Public Speaking",
              "Creative Writing",
              "Reading & Literary",
              "Environmental",
              "Entrepreneurship",
              "Photography & Film",
              "Music & Performing Arts",
              "Theatre & Drama",
              "Art & Craft",
            ]}
          />
        </Split>
      </Section>

      <CtaBand />
    </div>
  );
}
