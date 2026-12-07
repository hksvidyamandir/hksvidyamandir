import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Home,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { img } from "@/assets/site";
import { Button } from "@/components/ui/button";
import { DoodleUnderline } from "@/components/site/EducationDoodles";
import {
  readLastSubmission,
  type LastSubmissionSummary,
  type SheetFormType,
} from "@/lib/google-sheets";
import { seo } from "@/lib/seo";
import { SITE } from "@/lib/site";

type ThankYouSearch = {
  type?: SheetFormType | undefined;
  ref?: string | undefined;
};

const VALID_TYPES = new Set<SheetFormType>(["enquiry", "hero_enquiry", "admission_kit", "career"]);

export const Route = createFileRoute("/thank-you")({
  validateSearch: (search: Record<string, unknown>): ThankYouSearch => {
    const rawType = typeof search["type"] === "string" ? search["type"] : undefined;
    const type = rawType && VALID_TYPES.has(rawType as SheetFormType) ? (rawType as SheetFormType) : undefined;
    const ref = typeof search["ref"] === "string" ? search["ref"] : undefined;
    return { type, ref };
  },
  head: () => {
    const base = seo(
      "Thank You — Submission Received",
      "Thank you for contacting HKS Vidyamandir. Connect with our team directly on WhatsApp or by phone.",
      "/thank-you",
    );
    return {
      ...base,
      meta: [...base.meta, { name: "robots", content: "noindex, nofollow" }],
    };
  },
  component: ThankYouRoutePage,
});

function ThankYouRoutePage() {
  const { type, ref } = Route.useSearch();
  return <ThankYouView type={type} refId={ref} />;
}

const COPY_BY_TYPE: Record<
  SheetFormType,
  { badge: string; heading: string; message: string; nextStep: string; whatsappLabel: string }
> = {
  enquiry: {
    badge: "Admissions Enquiry Received",
    heading: "Thank you for reaching out!",
    message:
      "Your enquiry has been recorded with our admissions team. Our counsellor will call you back shortly with the fee structure, curriculum brochure, and campus tour slots.",
    nextStep: "Want an instant reply? Continue on WhatsApp or call our admissions desk right away.",
    whatsappLabel: "Chat with Admissions on WhatsApp",
  },
  hero_enquiry: {
    badge: "Callback Request Received",
    heading: "Thank you — we'll connect shortly!",
    message:
      "Your callback request is logged with our admissions desk. Expect a call within 2 working hours during school hours.",
    nextStep: "Prefer chatting now? Tap WhatsApp below or call us directly.",
    whatsappLabel: "Continue on WhatsApp",
  },
  admission_kit: {
    badge: "Online Admission Application Submitted",
    heading: "Application submitted successfully!",
    message:
      "Your 5-step Students Admission Kit form has been recorded. Keep your reference number handy for your campus visit and document verification.",
    nextStep: "Share your application reference on WhatsApp or call our admissions desk to schedule your interaction.",
    whatsappLabel: "Share Application on WhatsApp",
  },
  career: {
    badge: "Career Application & CV Received",
    heading: "Thank you for applying to HKS Vidyamandir!",
    message:
      "Your career application and CV have been submitted to our HR team. We review every profile carefully and connect with shortlisted candidates within 3–5 working days.",
    nextStep: "Have a quick question about the role? Message our campus desk on WhatsApp or give us a call.",
    whatsappLabel: "Message HR Desk on WhatsApp",
  },
};

export function ThankYouView({
  type,
  refId,
}: {
  type?: SheetFormType | undefined;
  refId?: string | undefined;
}) {
  const [summary, setSummary] = useState<LastSubmissionSummary | null>(null);

  useEffect(() => {
    const stored = readLastSubmission();
    if (!stored) return;
    if (!refId || stored.refId === refId) {
      setSummary(stored);
    }
  }, [refId]);

  const effectiveType: SheetFormType = type ?? summary?.formType ?? "enquiry";
  const effectiveRef = refId ?? summary?.refId ?? "";
  const copy = COPY_BY_TYPE[effectiveType];

  const defaultWhatsappMsg =
    effectiveType === "career"
      ? `Hello HKS Vidyamandir HR, I just submitted my career application${effectiveRef ? ` (${effectiveRef})` : ""}.`
      : `Hello HKS Vidyamandir Admissions, I just submitted my enquiry${effectiveRef ? ` (${effectiveRef})` : ""} on your website.`;

  const whatsappHref = `${SITE.whatsapp}?text=${encodeURIComponent(
    summary?.whatsappText || defaultWhatsappMsg,
  )}`;

  return (
    <div className="bg-background text-foreground">
      {/* Dark Editorial Top Banner */}
      <section className="relative isolate overflow-hidden border-b border-border bg-ink py-12 md:py-16">
        <img
          src={img.building}
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 -z-10 bg-ink/84" aria-hidden="true" />

        <div className="container-site text-center text-white">
          <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#2f7d4a]/40 bg-[#e6f1e6] text-[#1d4d2e] shadow-soft">
            <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
          </div>

          <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-1 text-xs font-semibold text-[#ffd27a]">
            {copy.badge}
            {effectiveRef && <span className="font-mono text-white">· {effectiveRef}</span>}
          </p>

          <h1 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl">
            {summary?.name ? `Thank you, ${summary.name}!` : copy.heading}
          </h1>
          <DoodleUnderline className="mx-auto mt-3 w-32" color="#ffd27a" />
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/90">
            {copy.message}
          </p>
        </div>
      </section>

      {/* Main Confirmation + Direct Contact CTAs */}
      <section className="py-12 md:py-16">
        <div className="container-site mx-auto max-w-3xl space-y-6">
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
            <div
              aria-hidden="true"
              className="h-1.5 w-full bg-gradient-to-r from-[#2f7d4a] via-teal to-gold"
            />
            <div className="space-y-6 p-6 sm:p-8">
              <div>
                <h2 className="font-display text-2xl font-medium text-navy">
                  Connect with us directly
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {copy.nextStep}
                </p>
              </div>

              {/* Primary WhatsApp + Phone CTAs */}
              <div className="grid gap-3 sm:grid-cols-2">
                <Button
                  asChild
                  className="h-12 gap-2 rounded-xl bg-[#25D366] text-sm font-semibold text-[#0b2916] shadow-xs hover:bg-[#1fb858] hover:text-white"
                >
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    {copy.whatsappLabel}
                  </a>
                </Button>

                <Button
                  asChild
                  className="h-12 gap-2 rounded-xl bg-navy text-sm font-semibold text-navy-foreground hover:bg-cta hover:text-cta-foreground"
                >
                  <a href={SITE.phoneHref}>
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Call {SITE.phone}
                  </a>
                </Button>
              </div>

              {/* Secondary Phone / Email / Directions Strip */}
              <div className="grid gap-3 border-t border-border pt-5 sm:grid-cols-3">
                <a
                  href={SITE.phones[1]?.href ?? SITE.phoneHref}
                  className="flex items-center gap-2.5 rounded-xl border border-border bg-background px-4 py-3 text-xs font-semibold text-navy transition-colors hover:border-navy/40 hover:text-cta"
                >
                  <Phone className="h-4 w-4 shrink-0 text-cta" aria-hidden="true" />
                  <span>{SITE.phones[1]?.label ?? SITE.phone}</span>
                </a>

                <a
                  href={summary?.mailtoHref ?? `mailto:${SITE.email}`}
                  className="flex items-center gap-2.5 rounded-xl border border-border bg-background px-4 py-3 text-xs font-semibold text-navy transition-colors hover:border-navy/40 hover:text-cta"
                >
                  <Mail className="h-4 w-4 shrink-0 text-cta" aria-hidden="true" />
                  <span className="truncate">{SITE.email}</span>
                </a>

                <a
                  href={SITE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-xl border border-border bg-background px-4 py-3 text-xs font-semibold text-navy transition-colors hover:border-navy/40 hover:text-cta"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-cta" aria-hidden="true" />
                  <span>Get Directions</span>
                  <ExternalLink className="ml-auto h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden="true" />
                </a>
              </div>

              {/* Recorded Submission Summary (when navigated from a form) */}
              {summary && summary.details.length > 0 && (
                <div className="rounded-xl border border-border bg-background p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold tracking-wide text-navy uppercase">
                      Submission Summary
                    </p>
                    {effectiveRef && (
                      <span className="font-mono text-xs text-muted-foreground">
                        Ref: {effectiveRef}
                      </span>
                    )}
                  </div>
                  <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                    {summary.details.map((item) => (
                      <div key={item.label}>
                        <dt className="text-xs text-muted-foreground">{item.label}</dt>
                        <dd className="mt-0.5 font-medium text-navy">{item.value}</dd>
                      </div>
                    ))}
                    {summary.cvName && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs text-muted-foreground">Uploaded CV</dt>
                        <dd className="mt-0.5 flex flex-wrap items-center gap-2 font-medium text-navy">
                          <FileText className="h-4 w-4 shrink-0 text-cta" aria-hidden="true" />
                          <span>{summary.cvName}</span>
                          {summary.cvUrl && (
                            <a
                              href={summary.cvUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-cta underline underline-offset-4 hover:text-navy"
                            >
                              View CV
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          )}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-navy/70" aria-hidden="true" />
                  Campus hours: {SITE.hours}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-navy/70" aria-hidden="true" />
                  Sulikere, NPKL, Kengeri, Bengaluru
                </span>
              </div>
            </div>
          </div>

          {/* Helpful Next Actions */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button asChild variant="outline" className="h-11 gap-2 rounded-lg px-5 text-sm font-semibold">
              <Link to="/">
                <Home className="h-4 w-4" aria-hidden="true" />
                Back to Home
              </Link>
            </Button>

            {effectiveType === "career" ? (
              <Button asChild variant="outline" className="h-11 gap-2 rounded-lg px-5 text-sm font-semibold">
                <Link to="/careers">
                  View All Openings
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            ) : effectiveType !== "admission_kit" ? (
              <Button asChild className="h-11 gap-2 rounded-lg bg-cta px-5 text-sm font-semibold text-cta-foreground hover:bg-navy hover:text-white">
                <Link to="/application-form">
                  Complete Full Admission Application
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            ) : (
              <Button asChild variant="outline" className="h-11 gap-2 rounded-lg px-5 text-sm font-semibold">
                <Link to="/campus">
                  Explore Campus
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
