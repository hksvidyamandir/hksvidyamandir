import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, FileText } from "lucide-react";
import { img } from "@/assets/site";
import { seo } from "@/lib/seo";
import { CardGrid, PageHero, Section, SectionHead } from "@/components/site/blocks";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/admissions")({
  head: () =>
    seo(
      "Admissions 2026-27 - Nursery to Grade 12",
      "Admissions open at HKS Vidyamandir for 2026-27. Admission process, age criteria, documents required, scholarships and enquiry form.",
      "/admissions",
    ),
  component: Admissions,
});

const steps = [
  ["Enquire", "Fill the enquiry form or call our admissions office."],
  ["Campus Visit", "Tour the campus and meet our team."],
  ["Application", "Submit the admission form with documents."],
  ["Interaction", "Age-appropriate interaction / assessment."],
  ["Confirmation", "Receive offer and complete fee payment."],
] as const;

const ages = [
  ["Nursery", "3+ years"],
  ["LKG", "4+ years"],
  ["UKG", "5+ years"],
  ["Grade 1", "6+ years"],
  ["Grade 2 onwards", "As per CBSE norms & previous class"],
] as const;

const documents = [
  "Birth certificate",
  "Aadhaar card of student and parents",
  "Previous school report card",
  "Transfer certificate (Grade 2 onwards)",
  "4 passport-size photographs",
  "Medical / immunisation record",
] as const;

const faqs: [string, string][] = [
  [
    "When do admissions open?",
    "Admissions for 2026-27 are open now for Nursery to Grade 12, subject to seat availability.",
  ],
  [
    "Which curriculum does HKS follow?",
    "HKS Vidyamandir follows the CBSE curriculum from Nursery to Grade 12, enriched with experiential learning and our Four Vidyas.",
  ],
  ["Is transport available?", "Yes, school buses cover the city and surrounding areas."],
  [
    "Are scholarships available?",
    "Merit-based and sibling concessions are available. Please contact the admissions office for details.",
  ],
];

function Admissions() {
  return (
    <>
      <PageHero
        crumb="Admissions"
        eyebrow="Admissions open 2026-27"
        title="Begin your child's HKS journey"
        intro="Nursery to Grade 12 · Holistic CBSE education in Kengeri, Bengaluru."
        image={img.building}
      />

      <Section>
        <SectionHead center eyebrow="Admission journey" title="Five simple steps" />
        <ol className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map(([t, d], i) => (
            <li
              key={t}
              className="relative flex min-w-0 flex-col rounded-2xl border border-border bg-card p-5 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-navy/30 hover:shadow-soft"
            >
              <span className="font-display text-4xl font-semibold leading-none text-gold">
                0{i + 1}
              </span>
              <h3 className="mt-3 font-display text-lg font-medium text-navy">{t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="cream" id="enquire">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <SectionHead
              eyebrow="Requirements"
              title="Age criteria & documents"
              intro="Clear CBSE age norms and simple documentation so your admission process stays effortless."
            />

            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[300px] text-left text-sm">
                  <thead className="bg-navy text-navy-foreground">
                    <tr>
                      <th className="px-5 py-3.5 font-semibold">Class</th>
                      <th className="px-5 py-3.5 font-semibold">Age (as on 1 June)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ages.map(([c, a]) => (
                      <tr
                        key={c}
                        className="border-t border-border odd:bg-card even:bg-background/60"
                      >
                        <td className="px-5 py-3.5 font-semibold text-navy">{c}</td>
                        <td className="px-5 py-3.5 text-foreground tabular-nums">{a}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 shadow-xs">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cream text-navy">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-xl font-medium text-navy">Documents required</h3>
              </div>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {documents.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-lg bg-background/70 px-3.5 py-2.5 text-sm leading-snug text-foreground"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2f7d4a]"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="min-w-0 lg:sticky lg:top-28 lg:col-span-5">
            <EnquiryForm />
          </div>
        </div>
      </Section>

      <Section tone="muted" id="application-form">
        <div className="mx-auto flex max-w-4xl flex-col gap-6 rounded-2xl border border-border bg-card p-6 shadow-xs md:flex-row md:items-center md:justify-between md:p-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-muted-foreground">
              Interactive 5-step online application
            </p>
            <h2 className="mt-1 font-display text-2xl font-medium text-navy md:text-3xl">
              Students Admission Kit Form
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Ready to apply? Complete the learner profile, academic history, health &amp;
              vaccination record, support services questionnaire and parents&apos; undertaking on
              our dedicated application page.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs font-medium text-navy">
              <Link to="/terms-and-conditions" className="underline underline-offset-4 hover:text-cta">
                Terms &amp; Conditions
              </Link>
              <Link to="/privacy-policy" className="underline underline-offset-4 hover:text-cta">
                Privacy Policy
              </Link>
            </div>
          </div>
          <Link
            to="/application-form"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-cta px-6 text-sm font-semibold text-cta-foreground transition-colors hover:bg-cta/90"
          >
            Open Application Form
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </div>
      </Section>

      <Section>
        <SectionHead center eyebrow="Support" title="Scholarships & policies" />
        <CardGrid
          items={[
            {
              title: "Merit Scholarships",
              text: "Recognising outstanding academic and sports achievers.",
            },
            {
              title: "Sibling Concession",
              text: "Fee benefits for families with more than one child at HKS.",
            },
            {
              title: "School Policies",
              text: "Clear code of conduct, attendance and fee policies shared at admission.",
            },
          ]}
        />
        <div className="mx-auto mt-16 max-w-3xl">
          <SectionHead center eyebrow="Questions" title="Frequently asked questions" />
          <Accordion type="single" collapsible className="mt-8 space-y-3">
            {faqs.map(([q, a]) => (
              <AccordionItem
                key={q}
                value={q}
                className="rounded-xl border border-border bg-card px-5 data-[state=open]:border-navy/30"
              >
                <AccordionTrigger className="py-4 text-left text-base font-semibold text-navy hover:no-underline">
                  {q}
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-sm leading-relaxed text-foreground">
                  {a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>
    </>
  );
}
