import { ArrowUpRight, Play } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

type ShortStory = {
  id: string;
  name: string;
  category: string;
  text: string;
};

/** Official HKS vertical YouTube Shorts from @HKSIS-25 */
const shorts: ShortStory[] = [
  {
    id: "fvoBlkmgYo0",
    name: "A Mother's Trust",
    category: "Parent Short",
    text: "A child's growth, everyday care and a future full of possibilities.",
  },
  {
    id: "vP1Uhy_eptQ",
    name: "ISRO Space on Wheels",
    category: "STEM Short",
    text: "Hands-on space science discovery during Anveshanotsava on campus.",
  },
  {
    id: "zqOvZXMUMcE",
    name: "Beauty of Our Heritage",
    category: "Culture Short",
    text: "Where young hearts reflect Karnataka's rich art, music and values.",
  },
  {
    id: "o07w9HFG3QE",
    name: "Bharatiya Antariksh Station",
    category: "Science Short",
    text: "Bringing India's space exploration milestones right into school life.",
  },
  {
    id: "C7zVnzZ8CiM",
    name: "Young Minds Speak",
    category: "Student Short",
    text: "From quick facts to heartwarming thoughts from our confident learners.",
  },
  {
    id: "Lj6sqYOCB0g",
    name: "Joy of School Life",
    category: "Early Years Short",
    text: "Everyday laughter, friendships and joyful moments across campus.",
  },
  {
    id: "xZXeJltMGbo",
    name: "UDAAN Showcase",
    category: "Stage Short",
    text: "A celebration of student talent, dedication and stage excellence.",
  },
  {
    id: "WExm0qqDXi4",
    name: "Anveshanotsava",
    category: "Innovation Short",
    text: "Young innovators demonstrating models, experiments and fresh ideas.",
  },
];

export function ExperienceStories() {
  const [activeShort, setActiveShort] = useState<ShortStory | null>(null);

  return (
    <section className="home-section home-experiences" aria-labelledby="experience-heading">
      <div className="container-site">
        <div className="experience-heading">
          <span className="home-kicker">The HKS community · YouTube Shorts</span>
          <h2 id="experience-heading">
            Our stories and
            <br />
            experiences
          </h2>
        </div>

        <Carousel className="experience-carousel" opts={{ align: "start", loop: true }}>
          <CarouselContent>
            {shorts.map((item, i) => {
              const tone = `tone-${i % 4}`;
              return (
                <CarouselItem key={item.id} className="experience-slide">
                  <Button
                    type="button"
                    variant="ghost"
                    className={`experience-card experience-video-card experience-short-card ${tone}`}
                    aria-label={`Play YouTube Short: ${item.name}`}
                    onClick={() => setActiveShort(item)}
                  >
                    <div className="experience-short-media">
                      <img
                        src={`https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`}
                        alt={`${item.name} — HKS YouTube Short`}
                        loading="lazy"
                      />
                      <span className="experience-short-badge">{item.category}</span>
                      <i className="experience-play" aria-hidden="true">
                        <Play />
                      </i>
                    </div>
                    <div className="experience-quote experience-short-body">
                      <h3>{item.name}</h3>
                      <p>{item.text}</p>
                      <ArrowUpRight className="experience-arrow" size={18} aria-hidden="true" />
                    </div>
                  </Button>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="experience-arrow-btn" aria-label="Previous short" />
          <CarouselNext className="experience-arrow-btn" aria-label="Next short" />
        </Carousel>
      </div>

      <Dialog
        open={Boolean(activeShort)}
        onOpenChange={(o) => {
          if (!o) setActiveShort(null);
        }}
      >
        <DialogContent className="max-w-sm border border-white/15 bg-black p-2 sm:p-3">
          <DialogTitle className="sr-only">
            {activeShort?.name ?? "HKS YouTube Short"}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Vertical YouTube Short from the HKS school channel.
          </DialogDescription>
          {activeShort && (
            <div className="mx-auto aspect-[9/16] max-h-[82dvh] w-full overflow-hidden rounded-lg bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${activeShort.id}?autoplay=1&rel=0`}
                title={activeShort.name}
                className="h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
