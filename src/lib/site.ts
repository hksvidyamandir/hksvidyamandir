export const SITE = {
  name: "HKS Vidyamandir",
  short: "HKS",
  tagline: "Strengthening Your Wings of Success",
  phone: "+91 95130 01414",
  phoneHref: "tel:+919513001414",
  phones: [
    { label: "+91 95130 01414", href: "tel:+919513001414" },
    { label: "+91 95130 01818", href: "tel:+919513001818" },
  ],
  whatsapp: "https://wa.me/919513001414",
  email: "info@hksvidyamandir.com",
  address: "Survey No. 28, Gram Panchayat, NPKL, S.M. Krishna Rd, near Sulikere, Kengeri, Bengaluru, Karnataka 560060",
  mapsUrl: "https://share.google/m9bKImJUMNet1FBQM",
  mapsEmbed:
    "https://www.google.com/maps?q=HKS+Vidyamandir,+Survey+No.+28,+NPKL,+S.M.+Krishna+Rd,+near+Sulikere,+Kengeri,+Bengaluru,+Karnataka+560060&ll=12.936901,77.4470444&z=16&output=embed",
  founded: 2010,
  hours: "Mon - Sat · 8:30 AM - 4:30 PM",
};

export type NavItem = { label: string; to: string; desc?: string };

import { AnubhavIcon, KhelIcon, KrishiIcon, SamskritiIcon } from "@/components/site/VidyaIcons";

// The school's four learning verticals, shown above the main menu.
export const VIDYA: {
  label: string;
  to: "/schools-with-organic-farming-in-bangalore" | "/school-sports-programs-in-bangalore" | "/stem-schools-in-bangalore" | "/arts-culture-school-in-bangalore";
  icon: typeof KrishiIcon;
  tone: string;
}[] = [
  { label: "Krishi Vidya", to: "/schools-with-organic-farming-in-bangalore", icon: KrishiIcon, tone: "text-teal" },
  { label: "Khel Vidya", to: "/school-sports-programs-in-bangalore", icon: KhelIcon, tone: "text-gold" },
  { label: "Anubhav Vidya", to: "/stem-schools-in-bangalore", icon: AnubhavIcon, tone: "text-navy" },
  { label: "Samskriti Vidya", to: "/arts-culture-school-in-bangalore", icon: SamskritiIcon, tone: "text-ink" },
];
export type NavGroup = { label: string; to: string; children?: NavItem[] };

export const NAV: NavGroup[] = [
  { label: "About", to: "/international-schools-in-bangalore" },
  {
    label: "Academics",
    to: "/cbse-school-academics-in-bangalore",
    children: [
      { label: "CBSE Academics", to: "/cbse-school-academics-in-bangalore", desc: "Nursery to Grade 12, stage by stage" },
      { label: "International CBSE Curriculum", to: "/international-cbse-schools-curriculum-in-bangalore", desc: "NEP 2020 syllabus, Vedic Maths, AI & labs" },
      { label: "Early Years", to: "/preschool-in-bangalore", desc: "Nursery to Grade 2 · Play & inquiry-led foundation" },
      { label: "Primary", to: "/cbse-class-5-4-3-schools-in-bangalore", desc: "Grades 3 to 5 · Literacy, numeracy & discovery" },
      { label: "High School", to: "/cbse-class-10-9-8-7-6-schools-in-bangalore", desc: "Grades 6 to 10 · Subject depth & innovation" },
      { label: "Senior Secondary", to: "/cbse-class-11-12-schools-in-bangalore", desc: "Grades 11 & 12 · Science, Commerce & career readiness" },
      { label: "Competitive Exams & Olympiads", to: "/competitive-exam-school-in-bangalore", desc: "NEET/JEE foundation, Olympiads, SAT & IELTS" },
    ],
  },
  {
    label: "Co-Curricular",
    to: "/co-curricular-activities-in-schools-in-bangalore",
    children: [
      { label: "Krishi Vidya", to: "/schools-with-organic-farming-in-bangalore", desc: "Organic farming, horticulture & sustainability" },
      { label: "Khel Vidya", to: "/school-sports-programs-in-bangalore", desc: "Sports, fitness, yoga & Olympic disciplines" },
      { label: "Anubhav Vidya", to: "/stem-schools-in-bangalore", desc: "Skills, VR/AR, robotics, STEM & labs" },
      { label: "Samskriti Vidya", to: "/arts-culture-school-in-bangalore", desc: "Art, culture, clubs & leadership" },
      { label: "Campus & Gallery", to: "/campus", desc: "Explore our infrastructure" },
    ],
  },
  { label: "Admissions", to: "/admissions" },
  { label: "Careers", to: "/careers" },
  { label: "Contact", to: "/contact" },
];
