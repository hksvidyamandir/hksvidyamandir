/* Centralized catalog of all 46 custom Vidya & Labs gallery images */

// Krishi Vidya (7)
import krishiSoil from "@/assets/vidya-gallery/krishi/soil.jpg";
import krishiPlanting from "@/assets/vidya-gallery/krishi/planting.jpg";
import krishiWatering from "@/assets/vidya-gallery/krishi/watering.jpg";
import krishiObservation from "@/assets/vidya-gallery/krishi/krishi-obervation.jpg";
import krishiCompost from "@/assets/vidya-gallery/krishi/compost.jpg";
import krishiHarvest from "@/assets/vidya-gallery/krishi/harvest.jpg";
import krishiHarvestRoot from "@/assets/vidya-gallery/krishi/harvest-root-plants.jpg";

// Khel Vidya (11)
import khelRunning from "@/assets/vidya-gallery/khel/running.jpg";
import khelRunningRace from "@/assets/vidya-gallery/khel/running-race.jpg";
import khelKabbadi from "@/assets/vidya-gallery/khel/kabbadi.jpg";
import khelKabbadi2 from "@/assets/vidya-gallery/khel/kabbaddi-2.jpg";
import khelKoko from "@/assets/vidya-gallery/khel/koko.jpg";
import khelKoko2 from "@/assets/vidya-gallery/khel/koko-2.jpg";
import khelSkatingRink from "@/assets/vidya-gallery/khel/young-skaters-at-school-rink-7.jpg";
import khelSkatingPractice from "@/assets/vidya-gallery/khel/joyful-school-skating-practice-8.jpg";
import khelObstacle from "@/assets/vidya-gallery/khel/joyful-school-obstacle-course-adventure-9.jpg";
import khelPlayground from "@/assets/vidya-gallery/khel/joyful-hks-playground-adventure-10.jpg";
import khelEquestrian from "@/assets/vidya-gallery/khel/joyful-young-riders-at-equestrian-school.jpg";

// Anubhav Vidya (10)
import anubhavTeamwork from "@/assets/vidya-gallery/anubhav/teamwork-in-the-classroom-1.jpg";
import anubhavStemPreschool from "@/assets/vidya-gallery/anubhav/preschool-stem-makerspace-adventure-2.jpg";
import anubhavCreativeLab from "@/assets/vidya-gallery/anubhav/creative-learning-lab-adventures-3.jpg";
import anubhavPresentation from "@/assets/vidya-gallery/anubhav/confident-classroom-presentation-4.jpg";
import anubhavFeelings from "@/assets/vidya-gallery/anubhav/exploring-feelings-together-in-class-5.jpg";
import anubhavCareer from "@/assets/vidya-gallery/anubhav/career-exploration-lab-future-leaders-6.jpg";
import anubhavLeaders from "@/assets/vidya-gallery/anubhav/young-leaders-building-together-1.jpg";
import anubhavInnovators from "@/assets/vidya-gallery/anubhav/young-innovators-building-together-2.jpg";
import anubhavCreativeStudio from "@/assets/vidya-gallery/anubhav/young-makers-in-the-creative-studio-3.jpg";
import anubhavAnimalPres from "@/assets/vidya-gallery/anubhav/young-animal-presentation-in-class-4.jpg";

// Labs / New Folder (6)
import labExperiment from "@/assets/vidya-gallery/labs/young-scientists-colorful-lab-experiment-1.jpg";
import labRobotics from "@/assets/vidya-gallery/labs/young-innovators-in-the-robotics-lab-2.jpg";
import labRoboticsWorkshop from "@/assets/vidya-gallery/labs/collaborative-robotics-classroom-workshop-3.jpg";
import labModernSchool from "@/assets/vidya-gallery/labs/happy-students-at-a-modern-school-4.jpg";
import labVr from "@/assets/vidya-gallery/labs/students-exploring-a-vr-learning-lab-5.jpg";
import labAr from "@/assets/vidya-gallery/labs/students-exploring-augmented-reality-space-6.jpg";

// Samskriti Vidya (12)
import samMusicCircle from "@/assets/vidya-gallery/samskriti/joyful-childrens-indian-music-circle-1.jpg";
import samMusicClass from "@/assets/vidya-gallery/samskriti/joyful-indian-childrens-music-class-2.jpg";
import samDanceStudio from "@/assets/vidya-gallery/samskriti/joyful-indian-dance-class-in-a-bright-studio-3.jpg";
import samDanceClass from "@/assets/vidya-gallery/samskriti/joyful-indian-dance-class-4.jpg";
import samTreeTheater from "@/assets/vidya-gallery/samskriti/childrens-theater-under-the-green-tree-5.jpg";
import samStageRehearsal from "@/assets/vidya-gallery/samskriti/joyful-indian-school-stage-rehearsal-6.jpg";
import samArtClassroom from "@/assets/vidya-gallery/samskriti/joyful-childrens-art-classroom-7.jpg";
import samArtStudio from "@/assets/vidya-gallery/samskriti/indian-childrens-vibrant-art-studio-8.jpg";
import samFlashcard from "@/assets/vidya-gallery/samskriti/joyful-classroom-flashcard-lesson-9.jpg";
import samStorytime from "@/assets/vidya-gallery/samskriti/multilingual-storytime-in-an-indian-classroom-10.jpg";
import samRangoliCircle from "@/assets/vidya-gallery/samskriti/joyful-childrens-rangoli-circle-11.jpg";
import samColorfulRangoli from "@/assets/vidya-gallery/samskriti/children-creating-a-colorful-rangoli-12.jpg";

export type VidyaGalleryPhoto = {
  src: string;
  tag: string;
  title: string;
  caption: string;
};

export const VIDYA_ASSETS = {
  krishiSoil,
  krishiPlanting,
  krishiWatering,
  krishiObservation,
  krishiCompost,
  krishiHarvest,
  krishiHarvestRoot,
  khelRunning,
  khelRunningRace,
  khelKabbadi,
  khelKabbadi2,
  khelKoko,
  khelKoko2,
  khelSkatingRink,
  khelSkatingPractice,
  khelObstacle,
  khelPlayground,
  khelEquestrian,
  anubhavTeamwork,
  anubhavStemPreschool,
  anubhavCreativeLab,
  anubhavPresentation,
  anubhavFeelings,
  anubhavCareer,
  anubhavLeaders,
  anubhavInnovators,
  anubhavCreativeStudio,
  anubhavAnimalPres,
  labExperiment,
  labRobotics,
  labRoboticsWorkshop,
  labModernSchool,
  labVr,
  labAr,
  samMusicCircle,
  samMusicClass,
  samDanceStudio,
  samDanceClass,
  samTreeTheater,
  samStageRehearsal,
  samArtClassroom,
  samArtStudio,
  samFlashcard,
  samStorytime,
  samRangoliCircle,
  samColorfulRangoli,
} as const;

export const KRISHI_GALLERY: VidyaGalleryPhoto[] = [
  { src: krishiSoil, tag: "Soil care", title: "Preparing healthy beds", caption: "Students test soil texture, moisture and organic mulch before every sowing cycle." },
  { src: krishiPlanting, tag: "Sowing", title: "Planting seasonal saplings", caption: "Each class plants native vegetables, herbs and companion flowers in its own raised bed." },
  { src: krishiWatering, tag: "Daily stewardship", title: "Mindful watering routines", caption: "Children measure water carefully and learn how roots absorb moisture." },
  { src: krishiObservation, tag: "Field study", title: "Observing growth & pollinators", caption: "Weekly garden logs track leaf growth, ladybirds, butterflies and weather patterns." },
  { src: krishiCompost, tag: "Zero waste", title: "Composting leaves & stems", caption: "Campus organic waste returns to the soil as rich compost in a closed natural loop." },
  { src: krishiHarvest, tag: "Harvest", title: "From bed to basket", caption: "Students weigh fresh produce, share the harvest and celebrate the work of their hands." },
  { src: krishiHarvestRoot, tag: "Root crops", title: "Pulling homegrown root crops", caption: "Discovering carrots, radishes and tubers growing unseen beneath the soil." },
];

export const KHEL_GALLERY: VidyaGalleryPhoto[] = [
  { src: khelRunningRace, tag: "Track & athletics", title: "Sprint & relay finishes", caption: "Structured track coaching builds pace, stride mechanics and race-day composure." },
  { src: khelRunning, tag: "Warm-up & stamina", title: "Morning endurance runs", caption: "Every outdoor session opens with group movement, stretches and joyful energy." },
  { src: khelKabbadi, tag: "Traditional Indian sport", title: "Kabaddi agility & teamwork", caption: "Breath control, quick reflexes and fearless team support on our outdoor courts." },
  { src: khelKabbadi2, tag: "Team play", title: "Inter-house Kabaddi fixtures", caption: "Students learn strategy, defensive chains and graceful sportsmanship." },
  { src: khelKoko, tag: "Speed & strategy", title: "Kho-Kho chase drills", caption: "Fast directional changes, alertness and crisp hand-offs across every grade." },
  { src: khelKoko2, tag: "Outdoor courts", title: "Kho-Kho match sessions", caption: "High-energy traditional team games that include every child on the ground." },
  { src: khelSkatingRink, tag: "Skating rink", title: "Balance on wheels", caption: "Dedicated skating rink sessions teach posture, turning and protective gear habits." },
  { src: khelSkatingPractice, tag: "Skill drills", title: "Guided skating practice", caption: "Progressive balance and speed drills supervised by trained skating instructors." },
  { src: khelObstacle, tag: "Agility", title: "Obstacle course adventures", caption: "Climbing, weaving and coordination circuits that build strength through play." },
  { src: khelPlayground, tag: "Active play", title: "Joyful playground time", caption: "Safe, open campus grounds where friendships grow alongside physical vitality." },
  { src: khelEquestrian, tag: "Equestrian", title: "Confidence & horse riding", caption: "Calm balance, posture and respect for animals in guided equestrian sessions." },
];

export const ANUBHAV_GALLERY: VidyaGalleryPhoto[] = [
  { src: labVr, tag: "VR Learning Lab", title: "Stepping inside science in VR", caption: "Virtual reality headsets turn anatomy, space and geography into living expeditions." },
  { src: labAr, tag: "AR Discovery Zone", title: "Augmented reality exploration", caption: "Interactive 3D models hover in front of students so complex structures click instantly." },
  { src: labRobotics, tag: "Robotics Lab", title: "Building & coding autonomous bots", caption: "Students wire sensors, test logic loops and iterate on real robotic prototypes." },
  { src: labRoboticsWorkshop, tag: "Collaborative STEM", title: "Robotics team workshops", caption: "Small teams troubleshoot gears, motors and code together like young engineers." },
  { src: labExperiment, tag: "Science Lab", title: "Colourful hands-on experiments", caption: "Supervised chemistry and physics benches turn textbook equations into real reactions." },
  { src: anubhavStemPreschool, tag: "Early STEM", title: "Foundational makerspace", caption: "Even our youngest learners sort, build and test simple structures through play." },
  { src: anubhavCreativeLab, tag: "Creative Lab", title: "Design & prototype adventures", caption: "Open-ended lab challenges invite curiosity, trial and joyful discovery." },
  { src: anubhavCreativeStudio, tag: "Maker Studio", title: "Young makers crafting models", caption: "Turning sketches into physical models with clay, cardboard, circuits and tools." },
  { src: anubhavInnovators, tag: "Innovation", title: "Young innovators building together", caption: "Collaborative engineering projects that teach patience and iterative design." },
  { src: anubhavPresentation, tag: "Public Speaking", title: "Confident classroom presentations", caption: "Regular show-and-tell and debates build poise and clear communication early." },
  { src: anubhavAnimalPres, tag: "Inquiry & Voice", title: "Student-led topic presentations", caption: "Researching real-world themes and explaining them clearly to classmates." },
  { src: anubhavTeamwork, tag: "Collaboration", title: "Teamwork in the classroom", caption: "Structured group challenges where every student contributes a unique strength." },
  { src: anubhavLeaders, tag: "Leadership", title: "Young leaders in action", caption: "Student councils, project leads and house roles build quiet, steady responsibility." },
  { src: anubhavFeelings, tag: "SEL & Empathy", title: "Exploring feelings together", caption: "Circle-time reflections nurture emotional literacy, kindness and active listening." },
  { src: anubhavCareer, tag: "Career Lab", title: "Future leaders & career exploration", caption: "Senior learners explore industries, professions and university pathways with mentors." },
  { src: labModernSchool, tag: "Campus Spaces", title: "Bright, modern learning rooms", caption: "Sunlit classrooms and flexible studios built for conversation and discovery." },
];

export const SAMSKRITI_GALLERY: VidyaGalleryPhoto[] = [
  { src: samMusicCircle, tag: "Indian Music", title: "Joyful music circles", caption: "Rhythm, swaras and ensemble singing that ground students in Indian musical heritage." },
  { src: samMusicClass, tag: "Vocal & Instruments", title: "Guided music sessions", caption: "Learning melody, tempo and listening skills with dedicated music mentors." },
  { src: samDanceStudio, tag: "Classical & Folk Dance", title: "Expressive dance studio", caption: "Bright, airy studios for Bharatanatyam, Karnataka folk forms and contemporary movement." },
  { src: samDanceClass, tag: "Grace & Rhythm", title: "Choreography & poise", caption: "Dance develops posture, spatial awareness, memory and stage joy." },
  { src: samTreeTheater, tag: "Outdoor Theatre", title: "Storytelling under the trees", caption: "Open-air amphitheatre sessions bring folk tales, plays and voice projection alive." },
  { src: samStageRehearsal, tag: "Annual Day Stage", title: "Stage rehearsals & drama", caption: "Every student steps onto stage — acting, anchoring, lighting or singing." },
  { src: samArtStudio, tag: "Visual Arts", title: "Vibrant art studio", caption: "Painting, sketching, mixed media and Karnataka craft motifs in sunlit art rooms." },
  { src: samArtClassroom, tag: "Craft & Design", title: "Hands-on art classroom", caption: "Exploring colour theory, clay work, collage and thoughtful visual storytelling." },
  { src: samStorytime, tag: "Three Languages", title: "Multilingual storytime", caption: "English, Kannada and Hindi stories woven naturally into daily reading circles." },
  { src: samFlashcard, tag: "Language Fluency", title: "Interactive language lessons", caption: "Playful vocabulary, phonics and script recognition without pressure." },
  { src: samRangoliCircle, tag: "Festivals", title: "Rangoli & harvest traditions", caption: "Collaborative geometric rangoli designs celebrate Ugadi, Dasara, Sankranti and Diwali." },
  { src: samColorfulRangoli, tag: "Living Heritage", title: "Creating colourful rangoli", caption: "Natural colours, symmetry and community joy during whole-school celebrations." },
];
