import { useEffect, useId, useRef, useState, type ChangeEvent, type DragEvent, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  Clock,
  FileText,
  Loader2,
  Phone,
  Send,
  ShieldCheck,
  Trash2,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CAREER_DEPARTMENTS,
  EXPERIENCE_OPTIONS,
  NOTICE_PERIOD_OPTIONS,
  formatFileSize,
  validateCvFile,
} from "@/lib/careers-data";
import {
  fileToBase64,
  saveLastSubmission,
  submitToGoogleSheet,
} from "@/lib/google-sheets";
import { SITE } from "@/lib/site";

type FormValues = {
  fullName: string;
  email: string;
  phone: string;
  role: string;
  experience: string;
  qualification: string;
  city: string;
  noticePeriod: (typeof NOTICE_PERIOD_OPTIONS)[number];
  portfolioUrl: string;
  coverNote: string;
};

type FieldKey = keyof FormValues | "cv";

const INITIAL_VALUES: FormValues = {
  fullName: "",
  email: "",
  phone: "",
  role: "",
  experience: "",
  qualification: "",
  city: "Bengaluru",
  noticePeriod: "Immediate",
  portfolioUrl: "",
  coverNote: "",
};

function validateField(key: FieldKey, values: FormValues, cvFile: File | null): string | null {
  switch (key) {
    case "fullName":
      if (values.fullName.trim().length < 2) return "Enter your full name (at least 2 characters).";
      return null;
    case "email": {
      const trimmed = values.email.trim();
      if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return "Enter a valid email address in the format you@example.com.";
      }
      return null;
    }
    case "phone": {
      const digits = values.phone.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 15) {
        return "Enter a valid 10-digit phone or WhatsApp number.";
      }
      return null;
    }
    case "role":
      if (!values.role) return "Select the role you are applying for.";
      return null;
    case "experience":
      if (!values.experience) return "Select your years of experience.";
      return null;
    case "qualification":
      if (values.qualification.trim().length < 2) {
        return "Enter your highest educational qualification (e.g., B.Ed., M.Sc., B.Com.).";
      }
      return null;
    case "portfolioUrl": {
      const trimmed = values.portfolioUrl.trim();
      if (trimmed && !/^https?:\/\/.+\..+/i.test(trimmed)) {
        return "Enter a valid link starting with https:// (or leave blank).";
      }
      return null;
    }
    case "cv":
      if (!cvFile) return "Upload your CV / Resume (PDF, DOC, or DOCX up to 5 MB).";
      return validateCvFile(cvFile);
    default:
      return null;
  }
}

export function CareerApplicationForm({ selectedRole }: { selectedRole?: string }) {
  const id = useId();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  const [values, setValues] = useState<FormValues>({
    ...INITIAL_VALUES,
    role: selectedRole ?? "",
  });
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [announcement, setAnnouncement] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!selectedRole) return;
    setValues((prev) => ({ ...prev, role: selectedRole }));
    setErrors((prev) => {
      if (!prev.role) return prev;
      const next = { ...prev };
      delete next.role;
      return next;
    });
  }, [selectedRole]);

  const fieldCls =
    "h-12 w-full rounded-lg border border-input bg-background px-3.5 text-base sm:text-sm text-navy placeholder:text-muted-foreground outline-none transition-colors focus:border-navy focus:ring-2 focus:ring-navy/15 aria-[invalid=true]:border-[#c92a2a] aria-[invalid=true]:bg-[#fff5f5]";
  const labelCls = "mb-1.5 block text-xs font-semibold text-navy";

  function updateValue<K extends keyof FormValues>(key: K, nextVal: FormValues[K]) {
    const nextValues = { ...values, [key]: nextVal };
    setValues(nextValues);
    if (errors[key]) {
      const err = validateField(key, nextValues, cvFile);
      setErrors((prev) => {
        const copy = { ...prev };
        if (err) copy[key] = err;
        else delete copy[key];
        return copy;
      });
    }
  }

  function handleBlur(key: FieldKey) {
    setTouched((prev) => ({ ...prev, [key]: true }));
    const err = validateField(key, values, cvFile);
    setErrors((prev) => {
      const copy = { ...prev };
      if (err) copy[key] = err;
      else delete copy[key];
      return copy;
    });
    if (err) setAnnouncement(err);
  }

  function handleCvSelected(file: File | null) {
    setTouched((prev) => ({ ...prev, cv: true }));
    if (!file) {
      setCvFile(null);
      const err = validateField("cv", values, null);
      setErrors((prev) => ({ ...prev, ...(err ? { cv: err } : {}) }));
      return;
    }

    const fileErr = validateCvFile(file);
    if (fileErr) {
      setCvFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      setErrors((prev) => ({ ...prev, cv: fileErr }));
      setAnnouncement(fileErr);
      return;
    }

    setCvFile(file);
    setErrors((prev) => {
      const copy = { ...prev };
      delete copy.cv;
      return copy;
    });
    setAnnouncement(`CV attached: ${file.name} (${formatFileSize(file.size)})`);
  }

  function onFileInputChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    if (file) handleCvSelected(file);
  }

  function onDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0] ?? null;
    if (file) handleCvSelected(file);
  }

  function clearCv() {
    setCvFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    setErrors((prev) => {
      const copy = { ...prev };
      delete copy.cv;
      return copy;
    });
    setAnnouncement("CV file removed.");
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;

    const requiredKeys: FieldKey[] = [
      "fullName",
      "email",
      "phone",
      "role",
      "experience",
      "qualification",
      "portfolioUrl",
      "cv",
    ];
    const nextErrors: Partial<Record<FieldKey, string>> = {};
    const nextTouched: Partial<Record<FieldKey, boolean>> = { ...touched };

    for (const key of requiredKeys) {
      nextTouched[key] = true;
      const err = validateField(key, values, cvFile);
      if (err) nextErrors[key] = err;
    }

    setTouched(nextTouched);
    setErrors(nextErrors);

    const firstErrorKey = requiredKeys.find((k) => Boolean(nextErrors[k]));
    if (firstErrorKey) {
      const targetId = firstErrorKey === "cv" ? `${id}-cv` : `${id}-${firstErrorKey}`;
      const el = document.getElementById(targetId);
      el?.focus();
      setAnnouncement(nextErrors[firstErrorKey] ?? "Please fix the highlighted fields.");
      return;
    }

    setSubmitting(true);
    const refId = `HKS-CAR-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const selectedFile = cvFile!;
    const cvSize = formatFileSize(selectedFile.size);
    let cvUrl: string | undefined;

    try {
      const cvBase64 = await fileToBase64(selectedFile);
      const res = await submitToGoogleSheet({
        formType: "career",
        refId,
        data: {
          ...values,
          cvName: selectedFile.name,
          cvMimeType: selectedFile.type || "application/pdf",
          cvBase64,
        },
      });
      cvUrl = res.cvUrl;
    } catch {
      // Proceed to thank-you page even if network sync fails
    }

    const summaryBody = [
      `HKS Vidyamandir Career Application (${refId})`,
      `Role: ${values.role}`,
      `Name: ${values.fullName}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone}`,
      `Experience: ${values.experience}`,
      `Qualification: ${values.qualification}`,
      `Location: ${values.city || "Bengaluru"}`,
      `Notice Period: ${values.noticePeriod}`,
      `CV File Attached: ${selectedFile.name} (${cvSize})`,
      cvUrl ? `CV Link: ${cvUrl}` : "",
      values.portfolioUrl ? `LinkedIn / Portfolio: ${values.portfolioUrl}` : "",
      values.coverNote ? `Note: ${values.coverNote}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const mailtoHref = `mailto:${SITE.email}?subject=${encodeURIComponent(
      `Career Application: ${values.role} — ${values.fullName} (${refId})`,
    )}&body=${encodeURIComponent(summaryBody)}`;

    saveLastSubmission({
      formType: "career",
      refId,
      name: values.fullName,
      whatsappText: summaryBody,
      mailtoHref,
      cvName: `${selectedFile.name} (${cvSize})`,
      cvUrl,
      details: [
        { label: "Position", value: values.role },
        { label: "Experience & Qualification", value: `${values.experience} · ${values.qualification}` },
        { label: "Contact", value: `${values.phone} · ${values.email}` },
        { label: "Availability", value: values.noticePeriod },
      ],
    });

    setSubmitting(false);
    void navigate({ to: "/thank-you", search: { type: "career", ref: refId } });
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      aria-labelledby={`${id}-heading`}
      className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
    >
      <div
        aria-hidden="true"
        className="h-1.5 w-full bg-gradient-to-r from-navy via-teal to-gold"
      />

      <div className="space-y-5 p-6 sm:p-8">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1 text-xs font-semibold text-navy">
            Careers Desk · HKS Vidyamandir
          </span>
          <h2
            id={`${id}-heading`}
            className="mt-3 font-display text-2xl font-medium leading-tight text-navy sm:text-3xl"
          >
            Apply online &amp; upload your CV
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            Fill in your details and attach your latest resume (PDF, DOC, or DOCX). Our hiring team
            reviews every application within 3–5 working days.
          </p>
        </div>

        {/* Polite screen-reader live region for blur/upload announcements */}
        <div aria-live="polite" className="sr-only">
          {announcement}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-fullName`} className={labelCls}>
              Full Name <span aria-hidden="true">*</span>
            </label>
            <input
              id={`${id}-fullName`}
              name="fullName"
              type="text"
              required
              autoComplete="name"
              maxLength={100}
              enterKeyHint="next"
              value={values.fullName}
              onChange={(e) => updateValue("fullName", e.target.value)}
              onBlur={() => handleBlur("fullName")}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? `${id}-fullName-err` : undefined}
              placeholder="Your full name"
              className={fieldCls}
            />
            {errors.fullName && (
              <p id={`${id}-fullName-err`} className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#c92a2a]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.fullName}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${id}-email`} className={labelCls}>
              Email Address <span aria-hidden="true">*</span>
            </label>
            <input
              id={`${id}-email`}
              name="email"
              type="email"
              required
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              value={values.email}
              onChange={(e) => updateValue("email", e.target.value)}
              onBlur={() => handleBlur("email")}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${id}-email-err` : undefined}
              placeholder="you@example.com"
              className={fieldCls}
            />
            {errors.email && (
              <p id={`${id}-email-err`} className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#c92a2a]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${id}-phone`} className={labelCls}>
              Phone / WhatsApp Number <span aria-hidden="true">*</span>
            </label>
            <input
              id={`${id}-phone`}
              name="phone"
              type="tel"
              inputMode="tel"
              required
              autoComplete="tel"
              enterKeyHint="next"
              value={values.phone}
              onChange={(e) => updateValue("phone", e.target.value)}
              onBlur={() => handleBlur("phone")}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? `${id}-phone-err` : undefined}
              placeholder="+91 98765 43210"
              className={fieldCls}
            />
            {errors.phone && (
              <p id={`${id}-phone-err`} className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#c92a2a]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.phone}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${id}-role`} className={labelCls}>
              Role Applying For <span aria-hidden="true">*</span>
            </label>
            <select
              id={`${id}-role`}
              name="role"
              required
              value={values.role}
              onChange={(e) => updateValue("role", e.target.value)}
              onBlur={() => handleBlur("role")}
              aria-invalid={Boolean(errors.role)}
              aria-describedby={errors.role ? `${id}-role-err` : undefined}
              className={fieldCls}
            >
              <option value="" disabled>
                Select a position
              </option>
              {CAREER_DEPARTMENTS.map((dept) => (
                <optgroup key={dept.id} label={dept.title}>
                  {dept.roles.map((r) => (
                    <option key={r.id} value={r.title}>
                      {r.title}
                    </option>
                  ))}
                </optgroup>
              ))}
              <optgroup label="Other">
                <option value="General Application">General Application / Other Role</option>
              </optgroup>
            </select>
            {errors.role && (
              <p id={`${id}-role-err`} className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#c92a2a]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.role}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${id}-experience`} className={labelCls}>
              Total Experience <span aria-hidden="true">*</span>
            </label>
            <select
              id={`${id}-experience`}
              name="experience"
              required
              value={values.experience}
              onChange={(e) => updateValue("experience", e.target.value)}
              onBlur={() => handleBlur("experience")}
              aria-invalid={Boolean(errors.experience)}
              aria-describedby={errors.experience ? `${id}-experience-err` : undefined}
              className={fieldCls}
            >
              <option value="" disabled>
                Select experience range
              </option>
              {EXPERIENCE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {errors.experience && (
              <p id={`${id}-experience-err`} className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#c92a2a]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.experience}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${id}-qualification`} className={labelCls}>
              Highest Qualification <span aria-hidden="true">*</span>
            </label>
            <input
              id={`${id}-qualification`}
              name="qualification"
              type="text"
              required
              maxLength={100}
              enterKeyHint="next"
              value={values.qualification}
              onChange={(e) => updateValue("qualification", e.target.value)}
              onBlur={() => handleBlur("qualification")}
              aria-invalid={Boolean(errors.qualification)}
              aria-describedby={errors.qualification ? `${id}-qualification-err` : undefined}
              placeholder="e.g., B.Ed., M.Sc., B.Com., MBA"
              className={fieldCls}
            />
            {errors.qualification && (
              <p id={`${id}-qualification-err`} className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#c92a2a]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.qualification}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${id}-city`} className={labelCls}>
              Current Location / City
            </label>
            <input
              id={`${id}-city`}
              name="city"
              type="text"
              autoComplete="address-level2"
              maxLength={80}
              enterKeyHint="next"
              value={values.city}
              onChange={(e) => updateValue("city", e.target.value)}
              placeholder="Bengaluru"
              className={fieldCls}
            />
          </div>

          <div>
            <label htmlFor={`${id}-portfolioUrl`} className={labelCls}>
              LinkedIn / Portfolio URL (optional)
            </label>
            <input
              id={`${id}-portfolioUrl`}
              name="portfolioUrl"
              type="url"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              value={values.portfolioUrl}
              onChange={(e) => updateValue("portfolioUrl", e.target.value)}
              onBlur={() => handleBlur("portfolioUrl")}
              aria-invalid={Boolean(errors.portfolioUrl)}
              aria-describedby={errors.portfolioUrl ? `${id}-portfolioUrl-err` : undefined}
              placeholder="https://linkedin.com/in/yourprofile"
              className={fieldCls}
            />
            {errors.portfolioUrl && (
              <p id={`${id}-portfolioUrl-err`} className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#c92a2a]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.portfolioUrl}</span>
              </p>
            )}
          </div>
        </div>

        {/* Notice period radio group (4 choices -> semantic radio buttons) */}
        <fieldset>
          <legend className={labelCls}>Availability / Notice Period</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {NOTICE_PERIOD_OPTIONS.map((option) => {
              const optId = `${id}-notice-${option.replace(/\W+/g, "").toLowerCase()}`;
              const checked = values.noticePeriod === option;
              return (
                <label
                  key={option}
                  htmlFor={optId}
                  className={`flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                    checked
                      ? "border-navy bg-navy text-navy-foreground"
                      : "border-input bg-background text-navy hover:border-navy/40"
                  }`}
                >
                  <input
                    id={optId}
                    type="radio"
                    name="noticePeriod"
                    value={option}
                    checked={checked}
                    onChange={() => updateValue("noticePeriod", option)}
                    className="sr-only"
                  />
                  <span>{option}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* CV / Resume Upload Dropzone */}
        <div>
          <label htmlFor={`${id}-cv`} className={labelCls}>
            Upload CV / Resume <span aria-hidden="true">*</span>
          </label>
          <p id={`${id}-cv-hint`} className="mb-2 text-xs text-muted-foreground">
            Accepted formats: PDF, DOC, DOCX · Maximum size 5 MB
          </p>

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={onDrop}
            className={`relative rounded-xl border-2 border-dashed p-5 transition-colors focus-within:ring-2 focus-within:ring-navy/25 ${
              errors.cv
                ? "border-[#c92a2a] bg-[#fff5f5]"
                : isDragging
                  ? "border-cta bg-cream/70"
                  : cvFile
                    ? "border-[#2f7d4a]/45 bg-[#f4faf5]"
                    : "border-border bg-background hover:border-navy/40"
            }`}
          >
            <input
              ref={fileInputRef}
              id={`${id}-cv`}
              name="cv"
              type="file"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              onChange={onFileInputChange}
              aria-invalid={Boolean(errors.cv)}
              aria-describedby={errors.cv ? `${id}-cv-hint ${id}-cv-err` : `${id}-cv-hint`}
              className="sr-only"
            />

            {cvFile ? (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#e6f1e6] text-[#1d4d2e]">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-navy">{cvFile.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatFileSize(cvFile.size)} · Ready to submit
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex h-9 cursor-pointer items-center rounded-lg border border-border bg-card px-3 text-xs font-semibold text-navy transition-colors hover:border-navy/40"
                  >
                    Replace CV
                  </button>
                  <button
                    type="button"
                    onClick={clearCv}
                    aria-label="Remove uploaded CV"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:border-[#c92a2a]/40 hover:text-[#c92a2a]"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center gap-2 py-2 text-center">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream text-navy">
                  <Upload className="h-5 w-5" aria-hidden="true" />
                </span>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="text-sm font-semibold text-navy underline decoration-navy/30 underline-offset-4 transition-colors hover:text-cta hover:decoration-cta"
                >
                  Click to choose your CV
                </button>
                <span className="text-xs text-muted-foreground">
                  or drag and drop PDF, DOC, or DOCX here (up to 5 MB)
                </span>
              </div>
            )}
          </div>

          {errors.cv && (
            <p
              id={`${id}-cv-err`}
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#c92a2a]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.cv}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${id}-coverNote`} className={labelCls}>
            Brief Introduction / Subjects Taught (optional)
          </label>
          <textarea
            id={`${id}-coverNote`}
            name="coverNote"
            rows={3}
            maxLength={600}
            value={values.coverNote}
            onChange={(e) => updateValue("coverNote", e.target.value)}
            placeholder="Share your subjects, key achievements, or why you would like to join HKS Vidyamandir..."
            className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-base sm:text-sm text-navy placeholder:text-muted-foreground outline-none transition-colors focus:border-navy focus:ring-2 focus:ring-navy/15"
          />
        </div>

        <Button
          type="submit"
          disabled={submitting}
          className="h-12 w-full gap-2 rounded-lg bg-navy text-sm font-semibold text-navy-foreground hover:bg-cta hover:text-cta-foreground"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Uploading CV &amp; Submitting...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Submit Application &amp; CV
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
            Used only for recruitment
          </span>
        </div>
      </div>
    </form>
  );
}
