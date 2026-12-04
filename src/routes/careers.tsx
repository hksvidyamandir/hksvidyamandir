import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  Clock,
  GraduationCap,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Users,
} from "lucide-react";
import hiringBanner from "@/assets/generated/careers-hiring-banner.jpg";
import { img } from "@/assets/site";
import { CareerApplicationForm } from "@/components/site/CareerApplicationForm";
import { CardGrid, Section, SectionHead } from "@/components/site/blocks";
import { DoodleUnderline } from "@/components/site/EducationDoodles";
import { CAREER_DEPARTMENTS } from "@/lib/careers-data";
import { seo } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/careers")({
  head: () =>
    seo(
      "Careers — We Are Hiring",
      "Join HKS Vidyamandir in Kengeri, Bengaluru. Explore openings across Academic Professionals, Administrative Staff, and Admissions Advisors, and apply online with your CV.",
      "/careers",
    ),
  component: CareersPage,
});

const HIRING_STEPS = [
  {
    step: "01",
    title: "Submit form & CV",
    text: "Choose your preferred role and upload your latest resume in PDF, DOC, or DOCX format.",
  },
  {
    step: "02",
    title: "Profile screening",
    text: "Our HR and department leads review your qualifications and connect within 3–5 working days.",
  },
  {
    step: "03",
    title: "Demo & interaction",
    text: "Meet the team on campus at Kengeri for a subject demo or role-specific conversation.",
  },
  {
    step: "04",
    title: "Offer & onboarding",
    text: "Receive your formal offer and join our collaborative educators and campus staff.",
  },
] as const;

const DEPARTMENT_ICONS = {
  academic: GraduationCap,
  administrative: Building2,
  admissions: Users,
} as const;

export function CareersPage() {
  const [selectedRole, setSelectedRole] = useState<string>("");

  function handleApplyRole(roleTitle: string) {
    setSelectedRole(roleTitle);
    const section = document.getElementById("apply");
    section?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      {/* 1. Standardized Dark Editorial Hero */}
      <section className="relative isolate overflow-hidden border-b border-border bg-ink pt-8 pb-12 md:pt-12 md:pb-16">
        <img
          src={img.building}
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-ink/84" aria-hidden="true" />

        <div className="container-site text-white">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-sm text-white/80"
          >
            <Link to="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-[#ffd27a]">Careers</span>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <p className="inline-flex flex-wrap items-center gap-2 text-sm font-semibold text-[#ffd27a]">
                <span className="rounded-full bg-white/12 px-3 py-1 text-xs font-semibold text-[#ffd27a]">
                  We Are Hiring
                </span>
                <span>Sulikere, NPKL, Kengeri · Bengaluru</span>
              </p>
              <h1 className="mt-4 max-w-2xl font-display text-4xl font-medium leading-[1.06] tracking-[-0.02em] text-white sm:text-5xl md:text-6xl">
                Build a meaningful career at HKS Vidyamandir
              </h1>
              <DoodleUnderline className="mt-3 w-32" color="#ffd27a" />
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90 md:text-lg">
                15 years of educational legacy* and 100% CBSE Board results. Join our educators,
                administrative staff, and campus advisors nurturing confident learners from Nursery
                to Grade 12.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#apply"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#ee8a2c] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#ffd27a] hover:text-ink"
                >
                  Apply &amp; Upload CV
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#openings"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/35 bg-white/8 px-5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/15"
                >
                  Explore Open Roles
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="overflow-hidden rounded-2xl border border-white/15 bg-[#0a1b3b] shadow-2xl">
                <img
                  src={hiringBanner}
                  alt="HKS Vidyamandir — We Are Hiring across Academic Professionals, Administrative Staff, and Admissions Advisors"
                  className="block h-auto w-full object-contain"
                />
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Open Positions Grid */}
      <Section id="openings">
        <SectionHead
          center
          eyebrow="Current openings"
          title="Roles we are hiring for"
          intro="Select any role below to pre-fill the application form and upload your CV directly."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {CAREER_DEPARTMENTS.map((dept) => {
            const Icon = DEPARTMENT_ICONS[dept.id];
            return (
              <div
                key={dept.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs"
              >
                <div className="border-b border-border bg-cream/65 px-6 py-5">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-navy-foreground">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-medium text-navy">{dept.title}</h3>
                      <p className="text-xs text-muted-foreground">{dept.roles.length} open tracks</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/85">{dept.tagline}</p>
                </div>

                <ul className="flex flex-1 flex-col divide-y divide-border">
                  {dept.roles.map((role) => (
                    <li key={role.id} className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-display text-lg font-medium text-navy">
                            {role.title}
                          </h4>
                          <span className="rounded-full bg-background px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground">
                            {role.type}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {role.summary}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-3 pt-2">
                        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                          <MapPin className="h-3.5 w-3.5 text-cta" aria-hidden="true" />
                          {role.location}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleApplyRole(role.title)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-navy transition-colors hover:text-cta"
                        >
                          Apply now
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Section>

      {/* 3. Application Form + CV Upload */}
      <Section tone="cream" id="apply">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 space-y-6 lg:sticky lg:top-28 lg:col-span-5">
            <SectionHead
              eyebrow="Drop your CV"
              title="How our hiring process works"
              intro="A respectful, transparent process designed to get to know your strengths and classroom or operational craft."
            />

            <ol className="space-y-3">
              {HIRING_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="flex items-start gap-4 rounded-xl border border-border bg-card p-4 shadow-xs"
                >
                  <span className="font-display text-2xl font-semibold leading-none text-gold">
                    {item.step}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-medium text-navy">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="rounded-2xl border border-border bg-card p-6 shadow-xs">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cream text-navy">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-medium text-navy">
                  Direct HR &amp; Campus Desk
                </h3>
              </div>

              <div className="mt-4 space-y-3 text-sm">
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  {SITE.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="inline-flex items-center gap-2 font-semibold text-navy transition-colors hover:text-cta"
                    >
                      <Phone className="h-4 w-4 text-cta" aria-hidden="true" />
                      {phone.label}
                    </a>
                  ))}
                </div>
                <a
                  href={`mailto:${SITE.email}?subject=${encodeURIComponent("Career Application — HKS Vidyamandir")}`}
                  className="flex items-center gap-2 text-foreground transition-colors hover:text-navy"
                >
                  <Mail className="h-4 w-4 shrink-0 text-navy/70" aria-hidden="true" />
                  <span className="break-all">{SITE.email}</span>
                </a>
                <p className="flex items-start gap-2 text-muted-foreground">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-navy/70" aria-hidden="true" />
                  <span>{SITE.address}</span>
                </p>
                <p className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-4 w-4 shrink-0 text-navy/70" aria-hidden="true" />
                  <span>{SITE.hours}</span>
                </p>
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <CareerApplicationForm selectedRole={selectedRole} />
          </div>
        </div>
      </Section>

      {/* 4. Why Work at HKS Vidyamandir */}
      <Section>
        <SectionHead
          center
          eyebrow="Life as a team member"
          title="Why build your career with HKS"
        />
        <CardGrid
          cols={4}
          items={[
            {
              title: "15 Years of Legacy*",
              text: "Work with an established educational institution delivering 100% CBSE Board results.",
              icon: <Award className="h-5 w-5" aria-hidden="true" />,
            },
            {
              title: "Four Vidyas Culture",
              text: "Collaborate across Krishi, Khel, Anubhav, and Samskriti Vidya alongside strong CBSE academics.",
              icon: <Sparkles className="h-5 w-5" aria-hidden="true" />,
            },
            {
              title: "Continuous Growth",
              text: "Regular CBSE pedagogical workshops, mentoring from coordinators, and leadership pathways.",
              icon: <GraduationCap className="h-5 w-5" aria-hidden="true" />,
            },
            {
              title: "Supportive Community",
              text: "A green, welcoming campus in Sulikere, Kengeri where teachers and staff are deeply valued.",
              icon: <HeartHandshake className="h-5 w-5" aria-hidden="true" />,
            },
          ]}
        />
        <p className="mt-8 text-center text-xs text-muted-foreground">
          *15 years of legacy across the HKS educational group founded in {SITE.founded}.
        </p>
      </Section>
    </>
  );
}
