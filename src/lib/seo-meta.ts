import { ROUTES, SEO_DEFAULT_IMAGE, SEO_SITE_ORIGIN } from "@/lib/seo-routes";

export { SEO_DEFAULT_IMAGE, SEO_SITE_ORIGIN };

export type BreadcrumbCrumb = {
  name: string;
  path: string;
};

export type FaqItem = {
  q: string;
  a: string;
};

export type PageSeoMeta = {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  twitterTitle: string;
  twitterDescription: string;
  section: string;
  breadcrumbs: BreadcrumbCrumb[];
  faqs?: FaqItem[];
};

/**
 * Exact Meta Title, Meta Description, Open Graph, Twitter, BreadcrumbList,
 * and FAQPage schema data for all 49 indexable pages of HKS Vidyamandir.
 */
export const SEO_META_BY_PATH: Record<string, PageSeoMeta> = {
  [ROUTES.home]: {
    title: "Best CBSE Schools in Bangalore | HKS Vidyamandir Kengeri",
    description:
      "HKS Vidyamandir is among the best CBSE schools in Bangalore, serving South Bangalore, West Bangalore & Kengeri. Nursery to Grade 12. Admissions open 2026-27",
    ogTitle: "HKS Vidyamandir | Admissions Open 2026-27",
    ogDescription:
      "Nursery to Grade 12 in Kengeri, Bangalore. NEET/JEE foundation, robotics labs and sports. Book a campus visit.",
    twitterTitle: "HKS Vidyamandir | Admissions Open 2026-27",
    twitterDescription:
      "Nursery to Grade 12 in Kengeri, Bangalore. NEET/JEE foundation, robotics labs and sports. Book a campus visit.",
    section: "Home",
    breadcrumbs: [{ name: "Home", path: ROUTES.home }],
    faqs: [
      {
        q: "Where is HKS Vidyamandir located in Bangalore?",
        a: "HKS Vidyamandir is located at Survey No. 28, Gram Panchayat, NPKL, S.M. Krishna Road, near Sulikere, Kengeri, Bengaluru, Karnataka 560060, serving families across Kengeri, South Bangalore, and West Bangalore.",
      },
      {
        q: "Which curriculum and grades does HKS Vidyamandir offer?",
        a: "HKS Vidyamandir is a CBSE-affiliated school (Affiliation No. 830417) offering holistic education from Nursery to Grade 12, including Early Years, Primary, High School, and Senior Secondary (Science and Commerce) alongside integrated NEET/JEE foundation and Four Vidyas.",
      },
      {
        q: "Are admissions open for 2026-27 at HKS Vidyamandir Kengeri?",
        a: "Yes, CBSE school admissions for the 2026-27 academic year are open for Nursery to Grade 12. Parents can enquire online, schedule a campus tour, or submit the online application form.",
      },
    ],
  },
  [ROUTES.about]: {
    title: "International Schools in Bangalore | HKS Vidyamandir",
    description:
      "Discover HKS Vidyamandir, one of the best international schools in Bangalore for South Bangalore, West Bangalore & Kengeri. Global outlook, CBSE curriculum.",
    ogTitle: "Meet HKS Vidyamandir | Kengeri, Bangalore",
    ogDescription:
      "A CBSE school in Kengeri since 2010, with a global outlook, modern labs, sports and four Vidyas. Come visit us.",
    twitterTitle: "Meet HKS Vidyamandir | Kengeri, Bangalore",
    twitterDescription:
      "A CBSE school in Kengeri since 2010, with a global outlook, modern labs, sports and four Vidyas. Come visit us.",
    section: "About",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "About HKS Vidyamandir", path: ROUTES.about },
    ],
  },
  [ROUTES.academics]: {
    title: "CBSE School Academics in Bangalore | HKS Vidyamandir",
    description:
      "Explore CBSE school academic programmes in Bangalore at HKS Vidyamandir, Kengeri. Full CBSE school education from Nursery to Grade 12 with NEET/JEE prep.",
    ogTitle: "Academics at HKS Vidyamandir | Nursery to Grade 12",
    ogDescription:
      "Five learning stages, Science & Commerce streams, NEET/JEE foundation and modern labs, on one Kengeri campus.",
    twitterTitle: "Academics at HKS Vidyamandir | Nursery to Grade 12",
    twitterDescription:
      "Five learning stages, Science & Commerce streams, NEET/JEE foundation and modern labs, on one Kengeri campus.",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Academics", path: ROUTES.academics },
    ],
  },
  [ROUTES.cbseCurriculum]: {
    title: "International CBSE Schools Curriculum in Bangalore | HKS",
    description:
      "Explore the international CBSE schools curriculum and syllabus in Bangalore at HKS Vidyamandir, serving South Bangalore, West Bangalore & Kengeri. Visit us.",
    ogTitle: "The HKS Vidyamandir Curriculum | Nursery to Grade 12",
    ogDescription:
      "CBSE learning with a global outlook: Vedic Maths, coding and AI, bagless days, daily labs and NEET/JEE foundation.",
    twitterTitle: "The HKS Vidyamandir Curriculum | Nursery to Grade 12",
    twitterDescription:
      "CBSE learning with a global outlook: Vedic Maths, coding and AI, bagless days, daily labs and NEET/JEE foundation.",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Academics", path: ROUTES.academics },
      { name: "CBSE Curriculum", path: ROUTES.cbseCurriculum },
    ],
    faqs: [
      {
        q: "How does HKS Vidyamandir combine CBSE with an international outlook?",
        a: "HKS Vidyamandir follows the NEP 2020-aligned CBSE curriculum from Nursery to Grade 12 enriched with Vedic Maths, coding and AI, robotics and VR/AR labs, ten bagless days, global Olympiad/SAT/IELTS prep, and our Four Vidyas.",
      },
      {
        q: "What languages are taught under the CBSE syllabus at HKS?",
        a: "Students build strong proficiency in English along with Hindi and Kannada, following the CBSE three-language framework.",
      },
    ],
  },
  [ROUTES.earlyYears]: {
    title: "Preschool & Nursery Schools in Bangalore | HKS Kengeri",
    description:
      "HKS Vidyamandir: Montessori nursery & play school in Kengeri, among the best kindergarten schools in Bangalore for South & West Bangalore. Admissions open.",
    ogTitle: "Little Learners at HKS Vidyamandir | Admissions Open",
    ogDescription:
      "Montessori-inspired play, caring teachers and a safe green campus for Nursery to Grade 2. Book a campus visit.",
    twitterTitle: "Little Learners at HKS Vidyamandir | Admissions Open",
    twitterDescription:
      "Montessori-inspired play, caring teachers and a safe green campus for Nursery to Grade 2. Book a campus visit.",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Academics", path: ROUTES.academics },
      { name: "Early Years (Nursery – Grade 2)", path: ROUTES.earlyYears },
    ],
    faqs: [
      {
        q: "What is the admission age for Nursery, LKG, and UKG at HKS Vidyamandir Kengeri?",
        a: "As on 1 June, children should be 3+ years for Nursery, 4+ years for LKG, 5+ years for UKG, and 6+ years for Grade 1.",
      },
    ],
  },
  [ROUTES.primary]: {
    title: "CBSE Class 5 Schools in Bangalore | Class 3 & 4 | HKS",
    description:
      "Looking for CBSE class 5, class 4 or class 3 schools in Bangalore? HKS Vidyamandir, Kengeri, offers CBSE syllabus to South & West Bangalore. Admissions open",
    ogTitle: "Primary Years at HKS Vidyamandir | Grades 3, 4 & 5",
    ogDescription:
      "Hands-on CBSE learning with labs, sports, arts and the four Vidyas that grow curious, confident kids.",
    twitterTitle: "Primary Years at HKS Vidyamandir | Grades 3, 4 & 5",
    twitterDescription:
      "Hands-on CBSE learning with labs, sports, arts and the four Vidyas that grow curious, confident kids.",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Academics", path: ROUTES.academics },
      { name: "Primary (Grades 3 – 5)", path: ROUTES.primary },
    ],
  },
  [ROUTES.highSchool]: {
    title: "CBSE Class 10 Schools in Bangalore | Class 6 to 9 | HKS",
    description:
      "Looking for CBSE class 10, 9, 8, 7 & class 6 schools in Bangalore? HKS Vidyamandir, Kengeri, offers CBSE syllabus to South & West Bangalore. Admissions open",
    ogTitle: "High School at HKS Vidyamandir | Grades 6 to 10",
    ogDescription:
      "Board exam readiness, coding and AI, bagless days and Olympiad prep that build confident, future-ready teens.",
    twitterTitle: "High School at HKS Vidyamandir | Grades 6 to 10",
    twitterDescription:
      "Board exam readiness, coding and AI, bagless days and Olympiad prep that build confident, future-ready teens.",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Academics", path: ROUTES.academics },
      { name: "High School (Grades 6 – 10)", path: ROUTES.highSchool },
    ],
  },
  [ROUTES.seniorSecondary]: {
    title: "CBSE Class 11 & 12 Schools in Bangalore | HKS Kengeri",
    description:
      "Looking for CBSE class 11 & 12 school admissions in Bangalore? HKS Vidyamandir, Kengeri, offers CBSE syllabus to South & West Bangalore. Science & Commerce.",
    ogTitle: "Senior Secondary at HKS Vidyamandir | Grades 11 & 12",
    ogDescription:
      "Science and Commerce streams, career counselling and integrated NEET/JEE prep for the next big step.",
    twitterTitle: "Senior Secondary at HKS Vidyamandir | Grades 11 & 12",
    twitterDescription:
      "Science and Commerce streams, career counselling and integrated NEET/JEE prep for the next big step.",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Academics", path: ROUTES.academics },
      { name: "Senior Secondary (Grades 11 & 12)", path: ROUTES.seniorSecondary },
    ],
    faqs: [
      {
        q: "Which streams are available in CBSE Class 11 and 12 at HKS Vidyamandir?",
        a: "HKS Vidyamandir offers Science (PCMB and PCMC combinations) and Commerce streams with integrated NEET, JEE, CUET, and career counselling support.",
      },
    ],
  },
  [ROUTES.campusLife]: {
    title: "Co-Curricular Activities in Schools in Bangalore | HKS",
    description:
      "Extracurricular activities in schools in Bangalore and CBSE student development beyond the syllabus at HKS, Kengeri, for South & West. Admissions open.",
    ogTitle: "Life Beyond the Classroom at HKS Vidyamandir",
    ogDescription:
      "Farming, sports, robotics, arts, clubs and leadership through our four Vidyas. Something for every child.",
    twitterTitle: "Life Beyond the Classroom at HKS Vidyamandir",
    twitterDescription:
      "Farming, sports, robotics, arts, clubs and leadership through our four Vidyas. Something for every child.",
    section: "Co-Curricular",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Co-Curricular", path: ROUTES.campusLife },
    ],
  },
  [ROUTES.experientialLearning]: {
    title: "Experiential Learning Schools in Bangalore | HKS Kengeri",
    description:
      "Experiential learning solutions in South Bangalore, West Bangalore & Kengeri: CBSE syllabus taught through projects and discovery zones. Admissions open.",
    ogTitle: "Learning by Doing at HKS Vidyamandir",
    ogDescription:
      "Projects, discovery zones, field trips and hands-on activities that make every lesson feel real.",
    twitterTitle: "Learning by Doing at HKS Vidyamandir",
    twitterDescription:
      "Projects, discovery zones, field trips and hands-on activities that make every lesson feel real.",
    section: "Experiential Learning",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Co-Curricular", path: ROUTES.campusLife },
      { name: "Experiential Learning", path: ROUTES.experientialLearning },
    ],
  },
  [ROUTES.immersiveDiscoveryZones]: {
    title: "International Schools with VR & AR Rooms in Bangalore",
    description:
      "HKS Vidyamandir, Kengeri, brings the CBSE syllabus alive in VR and AR rooms and discovery zones for South & West Bangalore students. Admissions open.",
    ogTitle: "Step Inside Our VR & AR Discovery Zones",
    ogDescription:
      "Immersive VR and AR rooms and discovery zones where students explore, experiment and learn by seeing.",
    twitterTitle: "Step Inside Our VR & AR Discovery Zones",
    twitterDescription:
      "Immersive VR and AR rooms and discovery zones where students explore, experiment and learn by seeing.",
    section: "Experiential Learning",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Experiential Learning", path: ROUTES.experientialLearning },
      { name: "Immersive & Discovery Zones", path: ROUTES.immersiveDiscoveryZones },
    ],
  },
  [ROUTES.creativeSpeechEnterprise]: {
    title: "CBSE School Public Speaking Programs in Bangalore | HKS",
    description:
      "CBSE school communication programs in Bangalore: debate, creative writing and young entrepreneurs at HKS, Kengeri, for South & West. Admissions open.",
    ogTitle: "Find Your Voice at HKS Vidyamandir",
    ogDescription:
      "Public speaking, debate, creative writing and young-entrepreneur projects that build confident communicators.",
    twitterTitle: "Find Your Voice at HKS Vidyamandir",
    twitterDescription:
      "Public speaking, debate, creative writing and young-entrepreneur projects that build confident communicators.",
    section: "Experiential Learning",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Experiential Learning", path: ROUTES.experientialLearning },
      { name: "Creative, Speech & Entrepreneurship", path: ROUTES.creativeSpeechEnterprise },
    ],
  },
  [ROUTES.laboratories]: {
    title: "CBSE & International School Labs in Bangalore | HKS",
    description:
      "Modern science, maths, robotics and AI labs at HKS Vidyamandir, Kengeri, for South & West Bangalore. Hands-on CBSE syllabus learning. Admissions open.",
    ogTitle: "Explore the Labs at HKS Vidyamandir",
    ogDescription:
      "Science, maths, robotics and AI labs where students experiment, build and learn by doing.",
    twitterTitle: "Explore the Labs at HKS Vidyamandir",
    twitterDescription:
      "Science, maths, robotics and AI labs where students experiment, build and learn by doing.",
    section: "Laboratories",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Co-Curricular", path: ROUTES.campusLife },
      { name: "Laboratories", path: ROUTES.laboratories },
    ],
  },
  [ROUTES.coreScienceMathLabs]: {
    title: "CBSE School Science & Maths Labs in Bangalore | HKS",
    description:
      "Science, maths and astronomy labs at HKS Vidyamandir, a CBSE school with an international outlook in Kengeri, for South & West Bangalore. Admissions open.",
    ogTitle: "Science, Maths & Astronomy Labs at HKS",
    ogDescription:
      "Real experiments, maths models and stargazing tools that turn lessons into discoveries.",
    twitterTitle: "Science, Maths & Astronomy Labs at HKS",
    twitterDescription:
      "Real experiments, maths models and stargazing tools that turn lessons into discoveries.",
    section: "Laboratories",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Laboratories", path: ROUTES.laboratories },
      { name: "Core Science & Maths Labs", path: ROUTES.coreScienceMathLabs },
    ],
  },
  [ROUTES.technologyAiMakerLabs]: {
    title: "CBSE School Coding, AI & Robotics Classes in Bangalore",
    description:
      "Coding, AI and robotics, plus AI and machine learning classes at HKS Vidyamandir, Kengeri, for South & West Bangalore. Beyond the syllabus. Admissions open.",
    ogTitle: "Code, Build & Invent at HKS Vidyamandir",
    ogDescription:
      "Coding, robotics, AI and maker labs where students turn ideas into working projects.",
    twitterTitle: "Code, Build & Invent at HKS Vidyamandir",
    twitterDescription:
      "Coding, robotics, AI and maker labs where students turn ideas into working projects.",
    section: "Laboratories",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Laboratories", path: ROUTES.laboratories },
      { name: "Technology, AI & Maker Labs", path: ROUTES.technologyAiMakerLabs },
    ],
  },
  [ROUTES.olympiadPreparation]: {
    title: "Olympiad Coaching Schools in Bangalore | HKS Kengeri",
    description:
      "CBSE school with Olympiad coaching for IMO, NSO and IEO from Grade 4 at HKS Vidyamandir, Kengeri, for South & West Bangalore. Admissions open.",
    ogTitle: "Olympiad Champions Start Here | HKS",
    ogDescription:
      "Maths, science, English and cyber Olympiad coaching from Grade 4, with mock tests and mentoring.",
    twitterTitle: "Olympiad Champions Start Here | HKS",
    twitterDescription:
      "Maths, science, English and cyber Olympiad coaching from Grade 4, with mock tests and mentoring.",
    section: "Olympiads",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Co-Curricular", path: ROUTES.campusLife },
      { name: "Olympiad Preparation", path: ROUTES.olympiadPreparation },
    ],
  },
  [ROUTES.olympiadTracks]: {
    title: "IMO & NSO Olympiad Classes in Bangalore | HKS Kengeri",
    description:
      "Level-wise IMO, NSO, IEO and IGKO Olympiad classes from Grade 4 at HKS Vidyamandir, Kengeri, for South & West Bangalore. Admissions open.",
    ogTitle: "Olympiad Tracks from Grade 4 | HKS",
    ogDescription:
      "Level-wise Olympiad tracks in maths, science, English and GK with regular mock tests.",
    twitterTitle: "Olympiad Tracks from Grade 4 | HKS",
    twitterDescription:
      "Level-wise Olympiad tracks in maths, science, English and GK with regular mock tests.",
    section: "Olympiads",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Olympiad Preparation", path: ROUTES.olympiadPreparation },
      { name: "Olympiad Tracks", path: ROUTES.olympiadTracks },
    ],
  },
  [ROUTES.internationalOlympiadsMun]: {
    title: "Model United Nations Schools in Bangalore | HKS",
    description:
      "MUN and international Olympiads at HKS Vidyamandir, a CBSE school in Kengeri for South & West Bangalore, building global skills. Admissions open.",
    ogTitle: "Model UN & Global Olympiads at HKS",
    ogDescription:
      "Students debate world issues at Model UN and compete in international Olympiads.",
    twitterTitle: "Model UN & Global Olympiads at HKS",
    twitterDescription:
      "Students debate world issues at Model UN and compete in international Olympiads.",
    section: "Olympiads",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Olympiad Preparation", path: ROUTES.olympiadPreparation },
      { name: "International Olympiads & MUN", path: ROUTES.internationalOlympiadsMun },
    ],
  },
  [ROUTES.sports]: {
    title: "CBSE Schools with Sports Facilities in Bangalore | HKS",
    description:
      "Skating rink, sports grounds, indoor games and coaching at HKS Vidyamandir, Kengeri, for South & West Bangalore. Sport alongside syllabus. Admissions open.",
    ogTitle: "Sports & Fitness at HKS Vidyamandir",
    ogDescription:
      "Skating, outdoor sports, indoor games and yoga with trained coaches for every age.",
    twitterTitle: "Sports & Fitness at HKS Vidyamandir",
    twitterDescription:
      "Skating, outdoor sports, indoor games and yoga with trained coaches for every age.",
    section: "Sports",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Co-Curricular", path: ROUTES.campusLife },
      { name: "Sports", path: ROUTES.sports },
    ],
  },
  [ROUTES.outdoorSports]: {
    title: "Outdoor Sports Coaching Schools in Bangalore | HKS",
    description:
      "Professional outdoor sports and skating coaching on spacious grounds at HKS Vidyamandir, Kengeri, for South & West Bangalore. Admissions open.",
    ogTitle: "Play Outdoors at HKS Vidyamandir",
    ogDescription:
      "Spacious grounds, a skating rink and expert coaches that build fitness and teamwork.",
    twitterTitle: "Play Outdoors at HKS Vidyamandir",
    twitterDescription:
      "Spacious grounds, a skating rink and expert coaches that build fitness and teamwork.",
    section: "Sports",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Sports", path: ROUTES.sports },
      { name: "Outdoor Sports", path: ROUTES.outdoorSports },
    ],
  },
  [ROUTES.indoorWellnessOlympicSports]: {
    title: "Indoor Sports & Yoga Schools in Bangalore | HKS Kengeri",
    description:
      "Indoor games, yoga, wellness and Olympic-sport training at HKS Vidyamandir, Kengeri, for South & West Bangalore students. Admissions open.",
    ogTitle: "Indoor Sports & Wellness at HKS",
    ogDescription:
      "Indoor games, yoga and Olympic-sport training that keep students fit, calm and focused.",
    twitterTitle: "Indoor Sports & Wellness at HKS",
    twitterDescription:
      "Indoor games, yoga and Olympic-sport training that keep students fit, calm and focused.",
    section: "Sports",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Sports", path: ROUTES.sports },
      { name: "Indoor, Wellness & Olympic Sports", path: ROUTES.indoorWellnessOlympicSports },
    ],
  },
  [ROUTES.competitiveExams]: {
    title: "Competitive Exam CBSE School in Bangalore | NEET & JEE",
    description:
      "Competitive exam prep: NEET & JEE foundation from Grade 6, Olympiads from Grade 4 at HKS Vidyamandir, Kengeri, for South & West Bangalore. Admissions open.",
    ogTitle: "Olympiads, NEET & JEE Prep at HKS Vidyamandir",
    ogDescription:
      "Competitive exam prep from Grade 4, NEET/JEE foundation from Grade 6 and SAT/IELTS prep, all in the school day.",
    twitterTitle: "Olympiads, NEET & JEE Prep at HKS Vidyamandir",
    twitterDescription:
      "Competitive exam prep from Grade 4, NEET/JEE foundation from Grade 6 and SAT/IELTS prep, all in the school day.",
    section: "Competitive Exams",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Academics", path: ROUTES.academics },
      { name: "Competitive Exams", path: ROUTES.competitiveExams },
    ],
    faqs: [
      {
        q: "From which grade does NEET and JEE foundation start at HKS Vidyamandir?",
        a: "Structured NEET and JEE foundation begins in Grade 6, Olympiad preparation begins in Grade 4, and Digital SAT, ACT, AP, TOEFL, and IELTS guidance runs for Grades 9 to 12 during the school day.",
      },
    ],
  },
  [ROUTES.nationalExams]: {
    title: "NEET, JEE & CUET Coaching School in Bangalore | HKS",
    description:
      "Integrated NEET, JEE and CUET coaching with CBSE syllabus, foundation from Grade 6, at HKS Vidyamandir, Kengeri, South & West Bangalore. Admissions open.",
    ogTitle: "NEET, JEE & CUET Prep at HKS Vidyamandir",
    ogDescription:
      "Foundation from Grade 6 and full exam prep in Grades 11 and 12, built into the school day.",
    twitterTitle: "NEET, JEE & CUET Prep at HKS Vidyamandir",
    twitterDescription:
      "Foundation from Grade 6 and full exam prep in Grades 11 and 12, built into the school day.",
    section: "Competitive Exams",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Competitive Exams", path: ROUTES.competitiveExams },
      { name: "National Exams", path: ROUTES.nationalExams },
    ],
  },
  [ROUTES.internationalExams]: {
    title: "SAT, IELTS & TOEFL Coaching School in Bangalore | HKS",
    description:
      "Digital SAT, ACT, AP, TOEFL and IELTS prep for Grades 9-12 at HKS Vidyamandir, Kengeri, for South & West Bangalore. Study abroad ready. Admissions open.",
    ogTitle: "Study Abroad Prep at HKS Vidyamandir",
    ogDescription:
      "Digital SAT, ACT, AP, TOEFL and IELTS preparation for Grades 9 to 12, inside the school day.",
    twitterTitle: "Study Abroad Prep at HKS Vidyamandir",
    twitterDescription:
      "Digital SAT, ACT, AP, TOEFL and IELTS preparation for Grades 9 to 12, inside the school day.",
    section: "Competitive Exams",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Competitive Exams", path: ROUTES.competitiveExams },
      { name: "International Exams", path: ROUTES.internationalExams },
    ],
  },
  [ROUTES.studentDevelopment]: {
    title: "Personality Development School in Bangalore | HKS",
    description:
      "Leadership, life skills, clubs and arts that build confident students at HKS Vidyamandir, Kengeri, for South & West Bangalore. Admissions open.",
    ogTitle: "Growing Confident Students at HKS",
    ogDescription:
      "Leadership roles, life skills, clubs and arts that help every child find their strengths.",
    twitterTitle: "Growing Confident Students at HKS",
    twitterDescription:
      "Leadership roles, life skills, clubs and arts that help every child find their strengths.",
    section: "Student Development",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Co-Curricular", path: ROUTES.campusLife },
      { name: "Student Development & Clubs", path: ROUTES.studentDevelopment },
    ],
  },
  [ROUTES.leadershipLifeSkills]: {
    title: "Life Skills & Leadership School in Bangalore | HKS",
    description:
      "Student council, life-skills workshops and leadership roles at HKS Vidyamandir, Kengeri, for South & West Bangalore. Beyond the syllabus. Admissions open.",
    ogTitle: "Leaders in the Making at HKS",
    ogDescription:
      "Student council roles and life-skills workshops that build responsibility and teamwork.",
    twitterTitle: "Leaders in the Making at HKS",
    twitterDescription:
      "Student council roles and life-skills workshops that build responsibility and teamwork.",
    section: "Student Development",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Student Development", path: ROUTES.studentDevelopment },
      { name: "Leadership & Life Skills", path: ROUTES.leadershipLifeSkills },
    ],
  },
  [ROUTES.clubsArtsExpression]: {
    title: "School Clubs & Arts Activities in Bangalore | HKS",
    description:
      "Art, music, dance, drama and hobby clubs at HKS Vidyamandir, a CBSE school in Kengeri for South & West Bangalore. Room for every talent. Admissions open.",
    ogTitle: "Clubs, Arts & Expression at HKS",
    ogDescription:
      "Art, music, dance, drama and clubs where every child finds a way to shine.",
    twitterTitle: "Clubs, Arts & Expression at HKS",
    twitterDescription:
      "Art, music, dance, drama and clubs where every child finds a way to shine.",
    section: "Student Development",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Student Development", path: ROUTES.studentDevelopment },
      { name: "Clubs, Arts & Expression", path: ROUTES.clubsArtsExpression },
    ],
  },
  [ROUTES.studentWelfare]: {
    title: "Safe CBSE Schools in Bangalore | Student Welfare | HKS",
    description:
      "Transport, CCTV, medical care, a dining hall and student support at HKS Vidyamandir, Kengeri, for South & West Bangalore families. Admissions open.",
    ogTitle: "Safe and Cared For, Every Day | HKS",
    ogDescription:
      "School transport, CCTV security, medical care and healthy meals for peace of mind.",
    twitterTitle: "Safe and Cared For, Every Day | HKS",
    twitterDescription:
      "School transport, CCTV security, medical care and healthy meals for peace of mind.",
    section: "Student Welfare",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Co-Curricular", path: ROUTES.campusLife },
      { name: "Student Welfare & Facilities", path: ROUTES.studentWelfare },
    ],
  },
  [ROUTES.learningCampusInfrastructure]: {
    title: "Smart Classroom Schools in Bangalore | HKS Kengeri",
    description:
      "Smart classrooms, a library, dining hall and modern learning spaces at HKS Vidyamandir, Kengeri, for South & West Bangalore. Admissions open.",
    ogTitle: "Smart Classrooms & Library at HKS",
    ogDescription:
      "Bright smart classrooms, a well-stocked library and modern spaces built for learning.",
    twitterTitle: "Smart Classrooms & Library at HKS",
    twitterDescription:
      "Bright smart classrooms, a well-stocked library and modern spaces built for learning.",
    section: "Student Welfare",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Student Welfare", path: ROUTES.studentWelfare },
      { name: "Learning & Campus Infrastructure", path: ROUTES.learningCampusInfrastructure },
    ],
  },
  [ROUTES.healthSupportSafety]: {
    title: "School Health & Safety in Bangalore | HKS Vidyamandir",
    description:
      "CCTV-monitored campus, trained security, first aid, medical support and supervised transport at HKS, Kengeri, for South & West Bangalore. Admissions open.",
    ogTitle: "Health & Safety at HKS Vidyamandir",
    ogDescription:
      "CCTV, trained security, first aid and supervised transport keep every child safe.",
    twitterTitle: "Health & Safety at HKS Vidyamandir",
    twitterDescription:
      "CCTV, trained security, first aid and supervised transport keep every child safe.",
    section: "Student Welfare",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Student Welfare", path: ROUTES.studentWelfare },
      { name: "Health, Support & Safety", path: ROUTES.healthSupportSafety },
    ],
  },
  [ROUTES.eventsAchievements]: {
    title: "School Events & Achievements in Bangalore | HKS",
    description:
      "Annual Day, Union Day, exhibitions, trips and student achievements at HKS Vidyamandir, a CBSE school in Kengeri for South & West Bangalore. Admissions open.",
    ogTitle: "Events & Achievements at HKS",
    ogDescription:
      "Annual Day, Union Day, exhibitions and proud student moments from our school year.",
    twitterTitle: "Events & Achievements at HKS",
    twitterDescription:
      "Annual Day, Union Day, exhibitions and proud student moments from our school year.",
    section: "Events",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Co-Curricular", path: ROUTES.campusLife },
      { name: "Events & Achievements", path: ROUTES.eventsAchievements },
    ],
  },
  [ROUTES.celebrationsExhibitionsTrips]: {
    title: "School Field Trips & Exhibitions in Bangalore | HKS",
    description:
      "Festivals, science exhibitions and field trips at HKS Vidyamandir, Kengeri, linking the syllabus to real life for South & West Bangalore. Admissions open.",
    ogTitle: "Celebrations & Field Trips at HKS",
    ogDescription:
      "Festivals, science exhibitions and field trips that make school memorable.",
    twitterTitle: "Celebrations & Field Trips at HKS",
    twitterDescription:
      "Festivals, science exhibitions and field trips that make school memorable.",
    section: "Events",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Events & Achievements", path: ROUTES.eventsAchievements },
      { name: "Celebrations, Exhibitions & Trips", path: ROUTES.celebrationsExhibitionsTrips },
    ],
  },
  [ROUTES.recognitionToursInitiatives]: {
    title: "School Awards & Recognition in Bangalore | HKS",
    description:
      "Student awards, school recognitions, educational tours and community initiatives at HKS Vidyamandir, Kengeri, South & West Bangalore. Admissions open.",
    ogTitle: "Awards & Initiatives at HKS",
    ogDescription:
      "Student awards, educational tours and community projects our school is proud of.",
    twitterTitle: "Awards & Initiatives at HKS",
    twitterDescription:
      "Student awards, educational tours and community projects our school is proud of.",
    section: "Events",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Events & Achievements", path: ROUTES.eventsAchievements },
      { name: "Recognition, Tours & Initiatives", path: ROUTES.recognitionToursInitiatives },
    ],
  },
  [ROUTES.additionalServices]: {
    title: "After School Programs in Bangalore | HKS Kengeri",
    description:
      "After-school activities, holiday camps, care and parent sessions at HKS Vidyamandir, Kengeri, for South & West Bangalore families. Admissions open.",
    ogTitle: "Beyond School Hours at HKS",
    ogDescription:
      "After-school activities, holiday camps and parent sessions that support busy families.",
    twitterTitle: "Beyond School Hours at HKS",
    twitterDescription:
      "After-school activities, holiday camps and parent sessions that support busy families.",
    section: "Additional Services",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Co-Curricular", path: ROUTES.campusLife },
      { name: "Additional Services", path: ROUTES.additionalServices },
    ],
  },
  [ROUTES.afterSchoolCampsCare]: {
    title: "Summer Camp & After-School Care in Bangalore | HKS",
    description:
      "Supervised after-school care, hobby classes and summer camps at HKS Vidyamandir, Kengeri, for South & West Bangalore families. Admissions open.",
    ogTitle: "Summer Camps & After-School Care at HKS",
    ogDescription:
      "Safe, fun after-school care, hobby classes and holiday camps for children of working parents.",
    twitterTitle: "Summer Camps & After-School Care at HKS",
    twitterDescription:
      "Safe, fun after-school care, hobby classes and holiday camps for children of working parents.",
    section: "Additional Services",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Additional Services", path: ROUTES.additionalServices },
      { name: "After-School, Camps & Care", path: ROUTES.afterSchoolCampsCare },
    ],
  },
  [ROUTES.enrichmentParentSessions]: {
    title: "Parenting Workshops & Enrichment Classes in Bangalore",
    description:
      "Enrichment classes for students and parenting workshops at HKS Vidyamandir, Kengeri, for South & West Bangalore families. Admissions open.",
    ogTitle: "Enrichment & Parent Sessions at HKS",
    ogDescription:
      "Enrichment classes for students and workshops that help parents support learning at home.",
    twitterTitle: "Enrichment & Parent Sessions at HKS",
    twitterDescription:
      "Enrichment classes for students and workshops that help parents support learning at home.",
    section: "Additional Services",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Additional Services", path: ROUTES.additionalServices },
      { name: "Enrichment & Parent Sessions", path: ROUTES.enrichmentParentSessions },
    ],
  },
  [ROUTES.krishiVidya]: {
    title: "Schools with Organic Farming in Bangalore | Krishi Vidya",
    description:
      "Krishi Vidya at HKS Vidyamandir, Kengeri: organic farming, horticulture and composting for South & West Bangalore students. Admissions open.",
    ogTitle: "Krishi Vidya: Little Farmers at HKS",
    ogDescription:
      "Children grow food, compost and care for our organic Krishi garden, learning ecology by doing.",
    twitterTitle: "Krishi Vidya: Little Farmers at HKS",
    twitterDescription:
      "Children grow food, compost and care for our organic Krishi garden, learning ecology by doing.",
    section: "Four Vidyas",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Co-Curricular", path: ROUTES.campusLife },
      { name: "Krishi Vidya", path: ROUTES.krishiVidya },
    ],
  },
  [ROUTES.khelVidya]: {
    title: "School Sports Programs in Bangalore | Khel Vidya | HKS",
    description:
      "Khel Vidya at HKS Vidyamandir, Kengeri: structured coaching in skating, outdoor and indoor sports and yoga for South & West Bangalore. Admissions open.",
    ogTitle: "Khel Vidya: Fit, Strong & Confident",
    ogDescription:
      "Structured coaching in skating, team sports, indoor games and yoga for every child.",
    twitterTitle: "Khel Vidya: Fit, Strong & Confident",
    twitterDescription:
      "Structured coaching in skating, team sports, indoor games and yoga for every child.",
    section: "Four Vidyas",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Co-Curricular", path: ROUTES.campusLife },
      { name: "Khel Vidya", path: ROUTES.khelVidya },
    ],
  },
  [ROUTES.anubhavVidya]: {
    title: "STEM Schools in Bangalore | Anubhav Vidya | HKS Kengeri",
    description:
      "Anubhav Vidya: robotics, coding, AI, VR/AR and maker labs at HKS Vidyamandir, Kengeri, for South & West Bangalore. Beyond the syllabus. Admissions open.",
    ogTitle: "Anubhav Vidya: Learn by Making",
    ogDescription:
      "Robotics, coding, AI and maker labs that turn curious kids into young innovators.",
    twitterTitle: "Anubhav Vidya: Learn by Making",
    twitterDescription:
      "Robotics, coding, AI and maker labs that turn curious kids into young innovators.",
    section: "Four Vidyas",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Co-Curricular", path: ROUTES.campusLife },
      { name: "Anubhav Vidya", path: ROUTES.anubhavVidya },
    ],
  },
  [ROUTES.samskritiVidya]: {
    title: "Arts & Culture School in Bangalore | Samskriti Vidya",
    description:
      "Samskriti Vidya: music, dance, theatre, Indian heritage and leadership at HKS Vidyamandir, Kengeri, for South & West Bangalore. Admissions open.",
    ogTitle: "Samskriti Vidya: Arts, Culture & Values",
    ogDescription:
      "Music, dance, theatre and Indian heritage that build confident, rooted young people.",
    twitterTitle: "Samskriti Vidya: Arts, Culture & Values",
    twitterDescription:
      "Music, dance, theatre and Indian heritage that build confident, rooted young people.",
    section: "Four Vidyas",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Co-Curricular", path: ROUTES.campusLife },
      { name: "Samskriti Vidya", path: ROUTES.samskritiVidya },
    ],
  },
  [ROUTES.admissions]: {
    title: "CBSE School Admissions in Bangalore 2026-27 | HKS",
    description:
      "International CBSE school admissions in Bangalore for Nursery to Grade 12 at HKS Vidyamandir, Kengeri, South & West Bangalore. Enquire or book a visit.",
    ogTitle: "Admissions Open 2026-27 | HKS Vidyamandir",
    ogDescription:
      "Nursery to Grade 12 seats open. See the process, enquire online or book a campus visit.",
    twitterTitle: "Admissions Open 2026-27 | HKS Vidyamandir",
    twitterDescription:
      "Nursery to Grade 12 seats open. See the process, enquire online or book a campus visit.",
    section: "Admissions",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Admissions", path: ROUTES.admissions },
    ],
    faqs: [
      {
        q: "When do admissions open at HKS Vidyamandir?",
        a: "Admissions for 2026-27 are open now for Nursery to Grade 12, subject to seat availability.",
      },
      {
        q: "Which curriculum does HKS follow?",
        a: "HKS Vidyamandir follows the CBSE curriculum from Nursery to Grade 12, enriched with experiential learning and our Four Vidyas.",
      },
      {
        q: "Is school bus transport available across South and West Bangalore?",
        a: "Yes, GPS-tracked and supervised school buses cover Kengeri, South Bangalore, West Bangalore, and surrounding neighbourhoods.",
      },
      {
        q: "Are scholarships or sibling concessions available?",
        a: "Merit-based scholarships and sibling concessions are available. Please contact the admissions office at +91 95130 01414 for details.",
      },
    ],
  },
  [ROUTES.contact]: {
    title: "Contact HKS Vidyamandir | CBSE School in Kengeri",
    description:
      "Call +91 95130 01414 or visit HKS Vidyamandir on S.M. Krishna Road near Sulikere, Kengeri, Bengaluru 560060. Schedule a campus visit or send an enquiry.",
    ogTitle: "Visit HKS Vidyamandir, Kengeri",
    ogDescription:
      "Call +91 95130 01414 or drop by our campus on S.M. Krishna Road, Kengeri.",
    twitterTitle: "Visit HKS Vidyamandir, Kengeri",
    twitterDescription:
      "Call +91 95130 01414 or drop by our campus on S.M. Krishna Road, Kengeri.",
    section: "Contact",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Contact Us", path: ROUTES.contact },
    ],
  },
  [ROUTES.campus]: {
    title: "CBSE School Campus in Bangalore | HKS Vidyamandir",
    description:
      "Tour the HKS Vidyamandir campus in Kengeri, South & West Bangalore: smart classrooms, labs, library, skating rink, sports grounds and an organic garden.",
    ogTitle: "Take a Tour of the HKS Campus",
    ogDescription:
      "Smart classrooms, labs, a skating rink, sports grounds and an organic Krishi garden.",
    twitterTitle: "Take a Tour of the HKS Campus",
    twitterDescription:
      "Smart classrooms, labs, a skating rink, sports grounds and an organic Krishi garden.",
    section: "Campus",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Campus & Infrastructure", path: ROUTES.campus },
    ],
  },
  [ROUTES.applicationForm]: {
    title: "Online Admission Application Form | HKS Vidyamandir",
    description:
      "Apply online for admission to HKS Vidyamandir, a CBSE school in Kengeri, Bengaluru. Fill in the application form for Nursery to Grade 12 in minutes.",
    ogTitle: "Apply Online to HKS Vidyamandir",
    ogDescription: "Fill in the admission form for Nursery to Grade 12 in a few minutes.",
    twitterTitle: "Apply Online to HKS Vidyamandir",
    twitterDescription: "Fill in the admission form for Nursery to Grade 12 in a few minutes.",
    section: "Admissions",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Admissions", path: ROUTES.admissions },
      { name: "Application Form", path: ROUTES.applicationForm },
    ],
  },
  [ROUTES.mandatoryDisclosure]: {
    title: "CBSE Mandatory Public Disclosure | HKS Vidyamandir",
    description:
      "CBSE Mandatory Public Disclosure (Appendix-IX) for HKS Vidyamandir, Kengeri, Bengaluru: school details, documents, staff, infrastructure and results.",
    ogTitle: "CBSE Mandatory Disclosure | HKS Vidyamandir",
    ogDescription: "School details, documents, staff and infrastructure as required by CBSE.",
    twitterTitle: "CBSE Mandatory Disclosure | HKS Vidyamandir",
    twitterDescription: "School details, documents, staff and infrastructure as required by CBSE.",
    section: "Statutory",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Mandatory Public Disclosure", path: ROUTES.mandatoryDisclosure },
    ],
  },
  [ROUTES.privacyPolicy]: {
    title: "Privacy Policy | HKS Vidyamandir",
    description:
      "Read how HKS Vidyamandir collects, uses and protects personal information shared by parents, students and visitors on our website and admission forms.",
    ogTitle: "Privacy Policy | HKS Vidyamandir",
    ogDescription: "How we collect, use and protect information shared with HKS Vidyamandir.",
    twitterTitle: "Privacy Policy | HKS Vidyamandir",
    twitterDescription: "How we collect, use and protect information shared with HKS Vidyamandir.",
    section: "Legal",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Privacy Policy", path: ROUTES.privacyPolicy },
    ],
  },
  [ROUTES.termsAndConditions]: {
    title: "Terms & Conditions | HKS Vidyamandir",
    description:
      "School policies, admission undertaking and website terms of use for HKS Vidyamandir, a CBSE school in Kengeri, Bengaluru. Please read before applying.",
    ogTitle: "Terms & Conditions | HKS Vidyamandir",
    ogDescription: "School policies, admission undertaking and website terms of use.",
    twitterTitle: "Terms & Conditions | HKS Vidyamandir",
    twitterDescription: "School policies, admission undertaking and website terms of use.",
    section: "Legal",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Terms & Conditions", path: ROUTES.termsAndConditions },
    ],
  },
  [ROUTES.sitemap]: {
    title: "Sitemap | HKS Vidyamandir",
    description:
      "Browse every page of the HKS Vidyamandir website: admissions, academics, the four Vidyas, co-curricular programmes, campus facilities and school policies.",
    ogTitle: "Sitemap | HKS Vidyamandir",
    ogDescription: "Every page of the HKS Vidyamandir website in one place.",
    twitterTitle: "Sitemap | HKS Vidyamandir",
    twitterDescription: "Every page of the HKS Vidyamandir website in one place.",
    section: "General",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Sitemap", path: ROUTES.sitemap },
    ],
  },
  [ROUTES.careers]: {
    title: "Teaching & School Jobs in Kengeri, Bangalore | HKS Careers",
    description:
      "We are hiring at HKS Vidyamandir, Kengeri, Bangalore: Academic Coordinators, Teachers, Lab Technicians, Admin, Accountants & Admissions Advisors. Apply with CV.",
    ogTitle: "Careers at HKS Vidyamandir | We Are Hiring",
    ogDescription:
      "Explore teaching, administrative and admissions roles at our CBSE campus in Kengeri, Bangalore and upload your CV online.",
    twitterTitle: "Careers at HKS Vidyamandir | We Are Hiring",
    twitterDescription:
      "Explore teaching, administrative and admissions roles at our CBSE campus in Kengeri, Bangalore and upload your CV online.",
    section: "Careers",
    breadcrumbs: [
      { name: "Home", path: ROUTES.home },
      { name: "Careers", path: ROUTES.careers },
    ],
  },
};
