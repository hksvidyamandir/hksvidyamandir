import { useId, useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Clock, Loader2, Phone, Send, ShieldCheck } from "lucide-react";
import { SITE } from "@/lib/site";
import { saveLastSubmission, submitToGoogleSheet } from "@/lib/google-sheets";
import { Button } from "@/components/ui/button";

const grades = ["Nursery", "LKG", "UKG", ...Array.from({ length: 12 }, (_, i) => `Grade ${i + 1}`)];

const visitLabels = { virtual: "Virtual visit (online)", tour: "Campus tour (on campus)" } as const;

export function EnquiryForm({
  title = "Admission enquiry",
  visit,
}: {
  title?: string;
  visit?: keyof typeof visitLabels | undefined;
}) {
  const id = useId();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);

    const f = new FormData(e.currentTarget);
    const parent = String(f.get("parent") ?? "").trim();
    const student = String(f.get("student") ?? "").trim();
    const grade = String(f.get("grade") ?? "").trim();
    const phone = String(f.get("phone") ?? "").trim();
    const message = String(f.get("message") ?? "").trim();
    const refId = `HKS-ENQ-${Math.floor(1000 + Math.random() * 9000)}`;

    const msg = `Hello HKS Vidyamandir, I'd like to enquire about admission (${refId}).\nParent: ${parent}\nStudent: ${student}\nGrade: ${grade}\nPhone: ${phone}${visit ? `\nVisit requested: ${visitLabels[visit]}` : ""}${message ? `\n${message}` : ""}`;

    try {
      await submitToGoogleSheet({
        formType: "enquiry",
        refId,
        data: {
          formTitle: title,
          visit: visit ? visitLabels[visit] : "",
          parent,
          phone,
          student,
          grade,
          message,
        },
      });
    } catch {
      // Proceed to thank-you page even if network sync fails
    }

    saveLastSubmission({
      formType: "enquiry",
      refId,
      name: parent,
      whatsappText: msg,
      details: [
        { label: "Parent / Guardian", value: parent },
        { label: "Student", value: student },
        { label: "Grade Applying For", value: grade },
        { label: "Phone / WhatsApp", value: phone },
        ...(visit ? [{ label: "Visit Requested", value: visitLabels[visit] }] : []),
      ],
    });

    setSubmitting(false);
    void navigate({ to: "/thank-you", search: { type: "enquiry", ref: refId } });
  }

  const labelClass = "mb-1.5 block text-xs font-semibold text-navy";
  const field =
    "h-11 w-full rounded-lg border border-input bg-background px-3.5 text-sm text-navy placeholder:text-muted-foreground outline-none transition-colors focus:border-navy focus:ring-2 focus:ring-navy/15";

  return (
    <form
      onSubmit={onSubmit}
      className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
    >
      <div
        aria-hidden="true"
        className="h-1.5 w-full bg-gradient-to-r from-navy via-teal to-gold"
      />
      <div className="space-y-4 p-6 sm:p-7">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1 text-xs font-semibold text-navy">
            Admissions Desk · 2026–27
          </span>
          <h2 className="mt-3 font-display text-2xl font-medium leading-tight text-navy sm:text-3xl">
            {title}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            {visit
              ? `Requested: ${visitLabels[visit]}. Submit below and our admissions desk will connect on WhatsApp.`
              : "Share your details below and our admissions desk will connect with you on WhatsApp with fee guide and tour slots."}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-parent`} className={labelClass}>
              Parent / Guardian Name *
            </label>
            <input
              id={`${id}-parent`}
              name="parent"
              required
              maxLength={80}
              placeholder="Parent's name"
              className={field}
            />
          </div>
          <div>
            <label htmlFor={`${id}-phone`} className={labelClass}>
              Phone / WhatsApp *
            </label>
            <input
              id={`${id}-phone`}
              name="phone"
              required
              type="tel"
              pattern="[0-9+ ]{10,15}"
              placeholder="Phone number"
              className={field}
            />
          </div>
          <div>
            <label htmlFor={`${id}-student`} className={labelClass}>
              Student&apos;s Name *
            </label>
            <input
              id={`${id}-student`}
              name="student"
              required
              maxLength={80}
              placeholder="Student's name"
              className={field}
            />
          </div>
          <div>
            <label htmlFor={`${id}-grade`} className={labelClass}>
              Grade Applying For *
            </label>
            <select
              id={`${id}-grade`}
              name="grade"
              required
              className={field}
              defaultValue=""
            >
              <option value="" disabled>
                Grade applying for
              </option>
              {grades.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor={`${id}-message`} className={labelClass}>
            Questions or preferred visit time
          </label>
          <textarea
            id={`${id}-message`}
            name="message"
            rows={3}
            maxLength={500}
            placeholder="Message (optional)"
            className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-navy placeholder:text-muted-foreground outline-none transition-colors focus:border-navy focus:ring-2 focus:ring-navy/15"
          />
        </div>

        <Button
          type="submit"
          disabled={submitting}
          className="h-11 w-full gap-2 rounded-lg bg-navy text-sm font-semibold text-navy-foreground hover:bg-cta hover:text-cta-foreground"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Submitting...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Send Enquiry
            </>
          )}
        </Button>

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-border pt-4 text-xs text-muted-foreground">
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center gap-1.5 font-semibold text-navy transition-colors hover:text-cta"
          >
            <Phone className="h-3.5 w-3.5 text-cta" aria-hidden="true" />
            {SITE.phone}
          </a>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-navy/60" aria-hidden="true" />
            {SITE.hours}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[#2f7d4a]" aria-hidden="true" />
            No spam
          </span>
        </div>
      </div>
    </form>
  );
}
