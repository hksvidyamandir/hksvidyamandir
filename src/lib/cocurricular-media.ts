import type { CoCurricularSection } from "@/lib/cocurricular-pages-data";
import { VIDYA_ASSETS } from "@/lib/vidya-gallery";
import khelYoga from "@/assets/khel-yoga.jpg";
import olympiadImg from "@/assets/learning-olympiad.jpg";
import examImg from "@/assets/learning-exam-preparation.jpg";
import heroCampus from "@/assets/hero-campus-drawn.jpg";

export type CoCurricularPhoto = {
  src: string;
  caption: string;
  tag: string;
};

export type CoCurricularHighlight = {
  label: string;
  value: string;
  detail: string;
};

export type CoCurricularSectionMedia = {
  galleryTitle: string;
  galleryKicker: string;
  photos: [CoCurricularPhoto, CoCurricularPhoto, CoCurricularPhoto];
  highlights: [
    CoCurricularHighlight,
    CoCurricularHighlight,
    CoCurricularHighlight,
    CoCurricularHighlight,
  ];
};

const SECTION_MEDIA: Record<CoCurricularSection, CoCurricularSectionMedia> = {
  sports: {
    galleryKicker: "On the fields & courts",
    galleryTitle: "Active movement built into the school week",
    photos: [
      { src: VIDYA_ASSETS.khelRunningRace, tag: "Track & athletics", caption: "Structured track sprints, relays and conditioning with dedicated coaches" },
      { src: VIDYA_ASSETS.khelKabbadi, tag: "Traditional sports", caption: "Kabaddi, Kho-Kho and outdoor team games building agility and camaraderie" },
      { src: VIDYA_ASSETS.khelSkatingRink, tag: "Skating & fitness", caption: "Dedicated skating rink, obstacle courses and equestrian training" },
    ],
    highlights: [
      { label: "Participation", value: "Every child", detail: "Timetabled physical education from Nursery to Grade 12" },
      { label: "Coaching", value: "24 disciplines", detail: "Outdoor field sports, indoor courts, wellness and athletics" },
      { label: "Progression", value: "Skills to fixtures", detail: "Foundational coordination in early years to team selection" },
      { label: "Safety", value: "Trained coaches", detail: "Age-matched gear, warm-up routines and medical standby" },
    ],
  },
  experiential: {
    galleryKicker: "Learning by doing",
    galleryTitle: "Inside our nine experiential discovery zones",
    photos: [
      { src: VIDYA_ASSETS.labVr, tag: "VR Learning Lab", caption: "Virtual reality expeditions that turn science and geography into living scenes" },
      { src: VIDYA_ASSETS.labAr, tag: "AR Discovery Zone", caption: "Interactive augmented reality models for visual, hands-on inquiry" },
      { src: VIDYA_ASSETS.anubhavCreativeStudio, tag: "Maker Studio", caption: "Collaborative prototypes, model building and creative problem solving" },
    ],
    highlights: [
      { label: "Approach", value: "Hands-on first", detail: "Concepts explored through models, zones and live inquiry" },
      { label: "Spaces", value: "9 dedicated zones", detail: "VR/AR, astronomy, debate, studio, finance and maker studios" },
      { label: "Expression", value: "Voice & confidence", detail: "Presentations, debates and student-led showcase sessions" },
      { label: "Integration", value: "Linked to CBSE", detail: "Mapped to NCERT chapters so projects deepen subject mastery" },
    ],
  },
  labs: {
    galleryKicker: "Practical discovery",
    galleryTitle: "Modern, supervised science, math & technology labs",
    photos: [
      { src: VIDYA_ASSETS.labExperiment, tag: "Science practicals", caption: "Supervised benchwork and colourful experiments in Physics, Chemistry and Biology" },
      { src: VIDYA_ASSETS.labRobotics, tag: "Robotics & AI Lab", caption: "Hands-on robotics, circuits, coding and autonomous sensors" },
      { src: VIDYA_ASSETS.labRoboticsWorkshop, tag: "Collaborative STEM", caption: "Team workshops where students build, test and refine working prototypes" },
    ],
    highlights: [
      { label: "Access", value: "Weekly lab hours", detail: "Regular practicals rather than end-of-term demonstrations" },
      { label: "Breadth", value: "13 specialised labs", detail: "Core sciences, mathematics, language, AI and robotics" },
      { label: "Lab safety", value: "Supervised benches", detail: "Standard lab coats, safety protocols and trained lab assistants" },
      { label: "Outcome", value: "Board & beyond", detail: "Strong practical record for CBSE boards and STEM Olympiads" },
    ],
  },
  olympiad: {
    galleryKicker: "Analytical stretch",
    galleryTitle: "Calm, concept-first Olympiad & MUN mentoring",
    photos: [
      { src: olympiadImg, tag: "Olympiad circles", caption: "Non-routine problem solving in Maths, Science and reasoning" },
      { src: VIDYA_ASSETS.anubhavTeamwork, tag: "Peer inquiry", caption: "Small-group analytical workshops and collaborative proofs" },
      { src: VIDYA_ASSETS.anubhavPresentation, tag: "MUN & diplomacy", caption: "Research, confident presentations and committee debates" },
    ],
    highlights: [
      { label: "Starting point", value: "From Grade 4", detail: "Gentle curiosity-led puzzles before formal competition tracks" },
      { label: "Method", value: "Concept depth", detail: "Focus on reasoning steps rather than rote speed tricks" },
      { label: "Mentorship", value: "In-school faculty", detail: "Integrated practice circles without weekend coaching burnout" },
      { label: "Recognition", value: "National & global", detail: "SOF, SilverZone, national Olympiads and Model UN conferences" },
    ],
  },
  compete: {
    galleryKicker: "Structured readiness",
    galleryTitle: "Steady preparation inside the school timetable",
    photos: [
      { src: examImg, tag: "Focused mentoring", caption: "Concept reviews, mock analysis and individual doubt clearing" },
      { src: VIDYA_ASSETS.anubhavCareer, tag: "Career pathways", caption: "Aligned tracks for NEET, JEE, CUET, SAT and university admissions" },
      { src: VIDYA_ASSETS.labExperiment, tag: "Applied mastery", caption: "Deep practical understanding across Physics, Chemistry and Maths" },
    ],
    highlights: [
      { label: "Pacing", value: "Multi-year climb", detail: "Foundation from Grade 6 evolving into Grade 11–12 mastery" },
      { label: "Balance", value: "Zero burnout", detail: "Integrated with CBSE boards so school remains joyful" },
      { label: "Pathways", value: "India & abroad", detail: "Engineering, medicine, law, commerce and global admissions" },
      { label: "Guidance", value: "1-on-1 counselling", detail: "Stream choice, mock reviews and university shortlisting" },
    ],
  },
  development: {
    galleryKicker: "Character & creativity",
    galleryTitle: "Clubs, student leadership and expressive arts",
    photos: [
      { src: VIDYA_ASSETS.samDanceStudio, tag: "Performing arts", caption: "Music, classical and contemporary dance, theatre and stage presence" },
      { src: VIDYA_ASSETS.anubhavLeaders, tag: "Student leadership", caption: "House captains, student councils and collaborative team initiatives" },
      { src: VIDYA_ASSETS.samArtStudio, tag: "Visual arts & clubs", caption: "Vibrant art studios, eco-action, literature and creative societies" },
    ],
    highlights: [
      { label: "Voice", value: "Student councils", detail: "Houses, prefect roles and real campus responsibility" },
      { label: "Arts", value: "Music, dance & art", detail: "Dedicated studios for visual arts, rhythm and theatre" },
      { label: "Life skills", value: "Empathy & poise", detail: "Public speaking, teamwork, reflection and community service" },
      { label: "Clubs", value: "Choice-driven", detail: "Rotating term clubs so every child finds their spark" },
    ],
  },
  welfare: {
    galleryKicker: "Care & green campus",
    galleryTitle: "A safe, airy, student-first campus in Kengeri",
    photos: [
      { src: VIDYA_ASSETS.labModernSchool, tag: "Modern classrooms", caption: "Sunlit classrooms, airy corridors and student-friendly spaces" },
      { src: VIDYA_ASSETS.khelPlayground, tag: "Open green grounds", caption: "Safe outdoor play areas, obstacle courses and shaded lawns" },
      { src: VIDYA_ASSETS.anubhavFeelings, tag: "Emotional wellbeing", caption: "Counselling, empathy circles and attentive care for every learner" },
    ],
    highlights: [
      { label: "Safety", value: "CCTV & protocols", detail: "Verified campus access, attentive staff and safety drills" },
      { label: "Transport", value: "GPS-tracked buses", detail: "Dedicated routes with trained attendants and parent updates" },
      { label: "Wellbeing", value: "Nurse & counsellor", detail: "On-campus medical care and emotional support when needed" },
      { label: "Spaces", value: "Green & airy", detail: "Purpose-built classrooms, library, dining and play areas" },
    ],
  },
  events: {
    galleryKicker: "Shared milestones",
    galleryTitle: "Celebrations, exhibitions and memorable field trips",
    photos: [
      { src: VIDYA_ASSETS.samStageRehearsal, tag: "Annual showcases", caption: "Stage rehearsals, music ensembles and cultural performances" },
      { src: VIDYA_ASSETS.samColorfulRangoli, tag: "Festival traditions", caption: "Vibrant rangoli circles, harvest fairs and cultural celebrations" },
      { src: VIDYA_ASSETS.samTreeTheater, tag: "Outdoor theatre", caption: "Open-air storytelling, exhibitions and guided field visits" },
    ],
    highlights: [
      { label: "Inclusion", value: "Every child on stage", detail: "Showcases designed for broad participation, not a select few" },
      { label: "Exhibitions", value: "Parent showcases", detail: "Science, art, robotics and harvest fairs open to families" },
      { label: "Excursions", value: "Curated trips", detail: "Age-appropriate heritage, museum, nature and industry visits" },
      { label: "Culture", value: "Living traditions", detail: "Karnataka heritage alongside national and global festivals" },
    ],
  },
  services: {
    galleryKicker: "Extended support",
    galleryTitle: "Thoughtful programmes built around busy families",
    photos: [
      { src: VIDYA_ASSETS.samStorytime, tag: "After-school reading", caption: "Supervised study corners, multilingual storytime and hobby clubs" },
      { src: VIDYA_ASSETS.khelSkatingPractice, tag: "Evening coaching", caption: "Extended skating, sports coaching and holiday adventure camps" },
      { src: VIDYA_ASSETS.anubhavStemPreschool, tag: "Enrichment studios", caption: "Hands-on STEM, music, art and parent partnership workshops" },
    ],
    highlights: [
      { label: "Convenience", value: "One safe campus", detail: "After-school enrichment without extra Bengaluru commute" },
      { label: "Flexibility", value: "Modular choices", detail: "Pick study support, sports, arts or holiday camps as needed" },
      { label: "Families", value: "Parent workshops", detail: "Regular talks on wellbeing, study habits and digital balance" },
      { label: "Supervision", value: "Known faculty", detail: "Led by trusted HKS mentors in familiar school spaces" },
    ],
  },
  overview: {
    galleryKicker: "Beyond the classroom",
    galleryTitle: "Life across gardens, grounds, labs and stage",
    photos: [
      { src: VIDYA_ASSETS.krishiPlanting, tag: "Krishi Vidya", caption: "Campus gardens, organic farming and ecological stewardship" },
      { src: VIDYA_ASSETS.khelRunningRace, tag: "Khel Vidya", caption: "Twenty-four sports, skating, athletics and daily vitality" },
      { src: VIDYA_ASSETS.samMusicCircle, tag: "Samskriti Vidya", caption: "Music, dance, theatre, languages and living heritage" },
    ],
    highlights: [
      { label: "Balance", value: "Four Vidyas", detail: "Soil, field, lab and stage woven into the CBSE week" },
      { label: "Breadth", value: "9 co-curricular areas", detail: "Sports, labs, Olympiads, clubs, welfare, events and services" },
      { label: "Discovery", value: "Every temperament", detail: "Space for athletes, makers, thinkers, artists and leaders" },
      { label: "Community", value: "Parent-visible", detail: "Exhibitions, showcases and open communication all year" },
    ],
  },
};

const SLUG_PHOTO_OVERRIDES: Partial<Record<string, [CoCurricularPhoto, CoCurricularPhoto, CoCurricularPhoto]>> = {
  "outdoor-sports": [
    { src: VIDYA_ASSETS.khelKoko, tag: "Kho-Kho & Kabaddi", caption: "High-energy outdoor team sports developing speed and strategy" },
    { src: VIDYA_ASSETS.khelObstacle, tag: "Agility & endurance", caption: "Outdoor obstacle courses, track sprints and team relays" },
    { src: VIDYA_ASSETS.khelEquestrian, tag: "Equestrian & field", caption: "Guided riding, athletics and coached outdoor training" },
  ],
  "indoor-wellness-olympic-sports": [
    { src: khelYoga, tag: "Yoga & calm", caption: "Guided posture, breathing and quiet focus routines" },
    { src: VIDYA_ASSETS.khelSkatingPractice, tag: "Skating & precision", caption: "Rink drills, balance and disciplined Olympic-style training" },
    { src: VIDYA_ASSETS.khelRunning, tag: "Conditioning", caption: "Stamina, flexibility and mindful movement across grades" },
  ],
  "immersive-discovery-zones": [
    { src: VIDYA_ASSETS.labVr, tag: "VR Lab", caption: "Immersive virtual reality classrooms for space, history and biology" },
    { src: VIDYA_ASSETS.labAr, tag: "AR Zone", caption: "Interactive augmented reality tables that bring 3D concepts to life" },
    { src: VIDYA_ASSETS.anubhavCreativeLab, tag: "Discovery Lab", caption: "Tactile, curiosity-led exploration zones for every age group" },
  ],
  "technology-ai-maker-labs": [
    { src: VIDYA_ASSETS.labRobotics, tag: "Robotics Lab", caption: "Building circuits, sensors and autonomous logic models" },
    { src: VIDYA_ASSETS.labRoboticsWorkshop, tag: "Collaborative coding", caption: "Peer-led robotics workshops and structured design challenges" },
    { src: VIDYA_ASSETS.anubhavInnovators, tag: "Maker studio", caption: "Prototyping, 3D design thinking and hands-on engineering" },
  ],
  "creative-speech-enterprise": [
    { src: VIDYA_ASSETS.anubhavPresentation, tag: "Speech & debate", caption: "Debate circles, elocution and confident classroom presentations" },
    { src: VIDYA_ASSETS.anubhavAnimalPres, tag: "Student voice", caption: "Young speakers presenting research and creative stories" },
    { src: VIDYA_ASSETS.anubhavCareer, tag: "Enterprise & career", caption: "Mini-ventures, budgeting and future-skills workshops" },
  ],
  "clubs-arts-expression": [
    { src: VIDYA_ASSETS.samMusicClass, tag: "Music & vocal", caption: "Indian classical, choral singing and rhythm circles" },
    { src: VIDYA_ASSETS.samDanceClass, tag: "Dance & theatre", caption: "Expressive choreography, stage rehearsals and outdoor drama" },
    { src: VIDYA_ASSETS.samArtClassroom, tag: "Art & craft", caption: "Painting, pottery, sketching and creative club showcases" },
  ],
  "learning-campus-infrastructure": [
    { src: heroCampus, tag: "Campus architecture", caption: "Purpose-built campus nestled in green surroundings in Kengeri" },
    { src: VIDYA_ASSETS.labModernSchool, tag: "Smart classrooms", caption: "Bright, well-ventilated rooms designed for collaborative learning" },
    { src: VIDYA_ASSETS.khelPlayground, tag: "Play & sports grounds", caption: "Spacious outdoor arenas, skating rink and garden zones" },
  ],
};

export function getCoCurricularMedia(
  slug: string,
  sec: CoCurricularSection,
): CoCurricularSectionMedia {
  const base = SECTION_MEDIA[sec] ?? SECTION_MEDIA.overview;
  const photos = SLUG_PHOTO_OVERRIDES[slug] ?? base.photos;
  return { ...base, photos };
}
