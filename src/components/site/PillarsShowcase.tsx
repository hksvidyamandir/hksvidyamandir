import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { VIDYA_ASSETS } from "@/lib/vidya-gallery";
import pillarKnowLearner from "@/assets/generated/pillar-know-learner.jpg";
import pillarBuildFoundations from "@/assets/generated/pillar-build-foundations.jpg";

const pillars = [
  { title: "Know the Learner", image: pillarKnowLearner, alt: "Teacher listening closely to a young HKS learner at their desk", text: "Understand each child's starting point, interests, strengths and support needs.", to: "/international-schools-in-bangalore" as const },
  { title: "Build the Foundations", image: pillarBuildFoundations, alt: "Students building numeracy and literacy foundations in an HKS classroom", text: "Make concepts clear through teaching, modelling, practice, reading, numeracy and feedback.", to: "/cbse-school-academics-in-bangalore" as const },
  { title: "Explore Ideas", image: VIDYA_ASSETS.krishiPlanting, alt: "Students planting and exploring in the campus garden", text: "Ask questions, investigate, discuss and connect ideas through age-appropriate inquiry.", to: "/experiential-learning-schools-in-bangalore" as const },
  { title: "Apply and Express", image: VIDYA_ASSETS.samStageRehearsal, alt: "HKS students in a stage performance", text: "Use learning through projects, demonstrations, presentations, performance and problem-solving.", to: "/co-curricular-activities-in-schools-in-bangalore" as const },
  { title: "Reflect and Grow", image: VIDYA_ASSETS.anubhavFeelings, alt: "HKS students reflecting together in class", text: "Recognise progress, use feedback, set next steps and seek support when needed.", to: "/international-schools-in-bangalore" as const },
];

export function PillarsShowcase() {
  const [active, setActive] = useState(0);
  const lastTouch = useRef(0);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const go = (direction: number) => setActive((current) => (current + direction + pillars.length) % pillars.length);

  return (
    <section className="home-section pillars-showcase" aria-labelledby="pillars-heading">
      <div className="container-site">
        <div className="curr-head home-heading">
          <span className="home-kicker">From Understanding to Confident Action</span>
          <h2 id="pillars-heading">The Proposed HKS Growth Pathway</h2>
          <p>Meaningful learning takes a child from first understanding to confident application. The proposed HKS Growth Pathway brings together teaching, exploration, expression and reflection.</p>
        </div>
        <p className="pathway-motto">Know the child. Build the foundations. Open up the world. Help the child reflect and grow.</p>
        <div
          className="curr-stage"
          onTouchStart={(e) => {
            lastTouch.current = Date.now();
            const t = e.touches[0];
            if (t) swipeStart.current = { x: t.clientX, y: t.clientY };
          }}
          onTouchEnd={(e) => {
            const start = swipeStart.current;
            swipeStart.current = null;
            const t = e.changedTouches[0];
            if (!start || !t) return;
            const dx = t.clientX - start.x;
            const dy = t.clientY - start.y;
            if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy)) {
              go(dx < 0 ? 1 : -1);
            }
          }}
          onMouseLeave={(event) => {
            if (Date.now() - lastTouch.current < 700) return;
            if (!event.currentTarget.contains(document.activeElement)) setActive(0);
          }}
        >
          <Button type="button" variant="ghost" size="icon" className="curr-nav touch-manipulation" aria-label="Previous step" onClick={() => go(-1)}><ArrowLeft /></Button>
          <div className="curr-track">
            {pillars.map((pillar, index) => (
              <article
                key={pillar.title}
                className={`curr-card ${active === index ? "is-active" : ""}`}
                onMouseEnter={() => {
                  if (Date.now() - lastTouch.current < 700) return;
                  setActive(index);
                }}
              >
                <img src={pillar.image} alt={pillar.alt} loading="lazy" />
                <Button type="button" variant="ghost" className="curr-select touch-manipulation" aria-label={`Open ${pillar.title}`} aria-expanded={active === index} aria-controls={`pillar-detail-${index}`} onFocus={() => setActive(index)} onClick={() => setActive(index)} />
                <div className="curr-body">
                  <h3>{pillar.title}</h3>
                  <div id={`pillar-detail-${index}`} className="pillar-detail" hidden={active !== index}>
                    <p>{pillar.text}</p>
                    <Button asChild className="curr-cta site-cta"><Link to={pillar.to}>Explore <ArrowUpRight size={16} /></Link></Button>
                  </div>
                </div>
                <span className="curr-index" aria-hidden="true">0{index + 1}</span>
              </article>
            ))}
          </div>
          <Button type="button" variant="ghost" size="icon" className="curr-nav touch-manipulation" aria-label="Next step" onClick={() => go(1)}><ArrowRight /></Button>
        </div>
        <div className="curr-dots">
          {pillars.map((pillar, index) => (
            <Button key={pillar.title} type="button" variant="ghost" size="icon" aria-label={`Show ${pillar.title}`} aria-pressed={active === index} className={active === index ? "is-active" : ""} onClick={() => setActive(index)} />
          ))}
        </div>
      </div>
    </section>
  );
}
