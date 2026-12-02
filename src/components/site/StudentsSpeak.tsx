import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, GraduationCap, Heart, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { VIDYA_ASSETS } from "@/lib/vidya-gallery";
import storyParentMaimoona from "@/assets/generated/story-parent-maimoona.jpg";
import storyParentKariappa from "@/assets/generated/story-parent-kariappa.jpg";
import storyParentCommunity from "@/assets/generated/story-parent-community.jpg";
import storyStudentBoard from "@/assets/generated/story-student-board.jpg";

export const parents = [
  {
    name: "Dr. Maimoona Arshi",
    grade: "Parent of Abdul Majeeb",
    image: storyParentMaimoona,
    text: "It is my pleasure to write a testimony on HKS and its staff. HKS offers excellent infrastructure in a serene environment with highly qualified and experienced educators who always go that extra mile to bring out the best in every child. The curriculum gives equal importance to both mental and physical health, emphasising creativity right from the nursery level. I would recommend this institution to anyone looking for all-round development in the right atmosphere.",
  },
  {
    name: "Mr. Kariappa",
    grade: "Parent of Lakshitha",
    image: storyParentKariappa,
    text: "As a parent, I am happy with the progress my child has made at HKS. It has provided a strong academic foundation supported by well-trained teachers. There is a consistent focus on discipline and academic performance; teachers explain concepts clearly, give personal attention, and use smart-class facilities. There is a good balance of academics, sports, cultural programmes and competitions that build confidence and communication skills. Overall, HKS has helped my child grow both academically and personally.",
  },
  {
    name: "HKS Parent Community",
    grade: "Verified HKS Families",
    image: storyParentCommunity,
    text: "Seeing our children learn happily every day is so reassuring. From structured classroom guidance and interactive projects to sports grounds, arts and warm personal attention, HKS creates an environment where children genuinely look forward to coming to school.",
  },
];

export const voices = [
  {
    name: "Ananya R.",
    grade: "Grade 10 student",
    image: storyStudentBoard,
    text: "My teachers explain every concept until it really clicks. The labs and projects make science my favourite subject, and I feel ready for my board exams.",
  },
  {
    name: "Rohan K.",
    grade: "Grade 8 student",
    image: VIDYA_ASSETS.khelRunningRace,
    text: "Sports practice every evening has made me fitter and more confident. I captained our team this year and learnt how to lead others.",
  },
  {
    name: "Diya S.",
    grade: "Grade 12 student",
    image: VIDYA_ASSETS.labExperiment,
    text: "The NEET foundation classes alongside regular CBSE studies saved me so much time. Mentors guide us patiently and track our progress closely.",
  },
  {
    name: "Arjun M.",
    grade: "Grade 9 student",
    image: VIDYA_ASSETS.labRobotics,
    text: "The campus feels like a second home. Guided study sessions keep me focused, and robotics, clubs and activities with friends make every week exciting.",
  },
  {
    name: "Sneha P.",
    grade: "Grade 6 student",
    image: VIDYA_ASSETS.samDanceStudio,
    text: "I love Annual Day and art club. Performing on stage helped me overcome my shyness, and now I enjoy speaking in assemblies too.",
  },
];

const groups = [
  { label: "Parent", list: parents, Icon: Heart },
  { label: "Student", list: voices, Icon: GraduationCap },
] as const;

export function StudentsSpeak() {
  const [tab, setTab] = useState(0);
  const group = groups[tab] ?? groups[0];
  const track = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const v = selected === null ? undefined : group.list[selected];
  const scroll = (d: number) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".fam-card");
    el.scrollBy({ left: d * ((card?.offsetWidth ?? 320) + 28), behavior: "smooth" });
  };
  const showArrows = group.list.length > 2;
  return (
    <section className="fam-section stu-section" aria-labelledby="students-speak-heading">
      <div className="container-site">
        <div className="fam-head tst-head">
          <div>
            <span className="home-kicker">In their own words</span>
            <h2 id="students-speak-heading">Student &amp; parent stories</h2>
            <p>Real reflections from HKS families and learners on growing up at school.</p>
          </div>
          <div className="tst-actions">
            <div className="tst-tabs" role="tablist" aria-label="Testimonials by">
              {groups.map(({ label, Icon }, i) => (
                <button
                  key={label}
                  type="button"
                  role="tab"
                  id={`tst-tab-${i}`}
                  aria-selected={tab === i}
                  aria-controls="tst-panel"
                  className={tab === i ? "is-active" : ""}
                  onClick={() => {
                    setTab(i);
                    setSelected(null);
                    track.current?.scrollTo({ left: 0 });
                  }}
                >
                  <Icon size={16} aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>
            {showArrows && (
              <div className="stu-controls">
                <button
                  type="button"
                  className="stu-nav"
                  onClick={() => scroll(-1)}
                  aria-label="Previous testimonials"
                >
                  <ArrowLeft />
                </button>
                <button
                  type="button"
                  className="stu-nav"
                  onClick={() => scroll(1)}
                  aria-label="Next testimonials"
                >
                  <ArrowRight />
                </button>
              </div>
            )}
          </div>
        </div>
        <div className="stu-wrap">
          <div
            className="stu-track"
            ref={track}
            id="tst-panel"
            role="tabpanel"
            aria-labelledby={`tst-tab-${tab}`}
          >
            {group.list.map((item, i) => (
              <article key={item.name} className="fam-card stu-card">
                <div className="fam-photo">
                  <img src={item.image} alt={`${item.name} at HKS`} loading="lazy" />
                  <span className="fam-quote">
                    <Quote size={20} />
                  </span>
                </div>
                <div className="fam-body">
                  <p className="fam-snippet">“{item.text.split(". ")[0]}.”</p>
                  <h3>{item.name}</h3>
                  <div className="fam-foot">
                    <small>
                      <group.Icon size={14} /> {item.grade}
                    </small>
                    <Button
                      variant="ghost"
                      className="fam-open"
                      onClick={() => setSelected(i)}
                      aria-label={`Read ${item.name}’s story`}
                    >
                      <ArrowUpRight />
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
      <Dialog
        open={Boolean(v)}
        onOpenChange={(o) => {
          if (!o) setSelected(null);
        }}
      >
        <DialogContent className="family-story-dialog">
          <Quote className="text-flame" size={36} aria-hidden="true" />
          <DialogTitle className="font-display text-2xl leading-snug">{v?.name}</DialogTitle>
          <DialogDescription>{v?.grade}</DialogDescription>
          <blockquote className="text-foreground text-base leading-relaxed">{v?.text}</blockquote>
        </DialogContent>
      </Dialog>
    </section>
  );
}
