export type CareerRole = {
  id: string;
  title: string;
  department: "Academic Professionals" | "Administrative Staff" | "Admissions Advisors";
  type: string;
  location: string;
  summary: string;
};

export type CareerDepartment = {
  id: "academic" | "administrative" | "admissions";
  title: CareerRole["department"];
  tagline: string;
  roles: CareerRole[];
};

export const CAREER_DEPARTMENTS: CareerDepartment[] = [
  {
    id: "academic",
    title: "Academic Professionals",
    tagline: "Shape curious, confident learners across Nursery to Grade 12.",
    roles: [
      {
        id: "academic-coordinators",
        title: "Academic Coordinators",
        department: "Academic Professionals",
        type: "Full-time · On Campus",
        location: "Sulikere, NPKL, Kengeri",
        summary:
          "Lead stage-wise CBSE curriculum planning, instructional coaching, assessment quality, and faculty collaboration.",
      },
      {
        id: "teaching-professionals",
        title: "Teaching Professionals",
        department: "Academic Professionals",
        type: "Full-time · On Campus",
        location: "Sulikere, NPKL, Kengeri",
        summary:
          "Passionate CBSE educators across Early Years, Primary, High School, and Senior Secondary subjects.",
      },
      {
        id: "lab-technicians",
        title: "Lab Technicians",
        department: "Academic Professionals",
        type: "Full-time · On Campus",
        location: "Sulikere, NPKL, Kengeri",
        summary:
          "Support hands-on learning across Physics, Chemistry, Biology, Computer, Robotics, and Makerspace labs.",
      },
    ],
  },
  {
    id: "administrative",
    title: "Administrative Staff",
    tagline: "Keep our campus organized, welcoming, and running seamlessly.",
    roles: [
      {
        id: "administrative-professionals",
        title: "Administrative Professionals",
        department: "Administrative Staff",
        type: "Full-time · On Campus",
        location: "Sulikere, NPKL, Kengeri",
        summary:
          "Manage front-office coordination, parent records, CBSE compliance documentation, and school communications.",
      },
      {
        id: "operations-professionals",
        title: "Operations Professionals",
        department: "Administrative Staff",
        type: "Full-time · On Campus",
        location: "Sulikere, NPKL, Kengeri",
        summary:
          "Oversee campus infrastructure readiness, event logistics, vendor coordination, and daily facility workflows.",
      },
      {
        id: "accountants",
        title: "Accountants",
        department: "Administrative Staff",
        type: "Full-time · On Campus",
        location: "Sulikere, NPKL, Kengeri",
        summary:
          "Handle fee administration, payroll, statutory filings, budgeting, and accurate financial reporting.",
      },
    ],
  },
  {
    id: "admissions",
    title: "Admissions Advisors",
    tagline: "Welcome new families and care for every detail of campus life.",
    roles: [
      {
        id: "admissions-counsellors",
        title: "Admissions Counsellors",
        department: "Admissions Advisors",
        type: "Full-time · On Campus",
        location: "Sulikere, NPKL, Kengeri",
        summary:
          "Guide prospective parents through campus tours, CBSE programmes, Four Vidyas, and enrollment onboarding.",
      },
      {
        id: "transportation-professionals",
        title: "Transportation Professionals",
        department: "Admissions Advisors",
        type: "Full-time · On Campus",
        location: "Sulikere, NPKL, Kengeri",
        summary:
          "Coordinate safe, punctual school bus routes, fleet maintenance, and student commute supervision across Bengaluru.",
      },
      {
        id: "housekeeping-professionals",
        title: "Housekeeping Professionals",
        department: "Admissions Advisors",
        type: "Full-time · On Campus",
        location: "Sulikere, NPKL, Kengeri",
        summary:
          "Maintain clean, safe, hygienic classrooms, laboratories, dining areas, and green campus spaces.",
      },
    ],
  },
];

export const ALL_CAREER_ROLES: CareerRole[] = CAREER_DEPARTMENTS.flatMap((d) => d.roles);

export const NOTICE_PERIOD_OPTIONS = [
  "Immediate",
  "15 Days",
  "30 Days",
  "60+ Days",
] as const;

export const EXPERIENCE_OPTIONS = [
  "Fresher (0–1 year)",
  "1–3 years",
  "3–5 years",
  "5–10 years",
  "10+ years",
] as const;

export const ALLOWED_CV_EXTENSIONS = [".pdf", ".doc", ".docx"] as const;
export const MAX_CV_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export function validateCvFile(file: File): string | null {
  const lower = file.name.toLowerCase();
  const hasAllowedExt = ALLOWED_CV_EXTENSIONS.some((ext) => lower.endsWith(ext));
  if (!hasAllowedExt) {
    return "Please upload your CV as a PDF, DOC, or DOCX file.";
  }
  if (file.size === 0) {
    return "The selected file appears empty. Please choose a valid CV file.";
  }
  if (file.size > MAX_CV_SIZE_BYTES) {
    return "File exceeds the 5 MB limit. Please compress or upload a smaller CV.";
  }
  return null;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}
