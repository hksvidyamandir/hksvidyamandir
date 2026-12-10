import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { VIDYA_ASSETS } from "@/lib/vidya-gallery";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { KrishiIcon, KhelIcon, AnubhavIcon, SamskritiIcon } from "./VidyaIcons";

const groups = [
  { id: "krishi", name: "Krishi Vidya", to: "/schools-with-organic-farming-in-bangalore", Icon: KrishiIcon, subtitle: "Nature becomes the classroom.", topics: [
    { title: "Experiential Learning", text: "Planting, gardening and hands-on experiences bring learning to life.", image: VIDYA_ASSETS.krishiPlanting, alt: "Students planting seasonal saplings in the Krishi garden", to: "/experiential-learning-schools-in-bangalore" },
    { title: "Organic Farming & Gardening", text: "Sowing, caring for plants and harvesting connect learning with nature.", image: VIDYA_ASSETS.krishiHarvest, alt: "Students harvesting fresh vegetables from the campus garden", to: "/schools-with-organic-farming-in-bangalore" },
    { title: "Horticulture & Sustainability", text: "Horticulture activities and environmental awareness help students learn to care for nature.", image: VIDYA_ASSETS.krishiWatering, alt: "Students watering and observing young garden beds", to: "/international-schools-with-vr-rooms-in-bangalore" },
    { title: "Composting & Environmental Care", text: "Hands-on environmental activities turn everyday choices into care for our planet.", image: VIDYA_ASSETS.krishiCompost, alt: "Students composting organic leaves in the campus garden", to: "/personality-development-school-in-bangalore" },
  ] },
  { id: "khel", name: "Khel Vidya", to: "/school-sports-programs-in-bangalore", Icon: KhelIcon, subtitle: "Movement, wellbeing and team spirit.", topics: [
    { title: "Physical Education", text: "Sport, yoga and fitness develop confidence, discipline and teamwork.", image: VIDYA_ASSETS.khelRunningRace, alt: "Students sprinting in an outdoor track race", to: "/cbse-schools-with-sports-facilities-in-bangalore" },
    { title: "Indoor & Olympic Sports", text: "Indoor games strengthen coordination, concentration and sporting confidence.", image: VIDYA_ASSETS.khelSkatingRink, alt: "Students skating at the school rink", to: "/indoor-sports-yoga-schools-in-bangalore" },
    { title: "Yoga, Dance & Fitness", text: "Movement and mindful practice encourage confidence, coordination and joy.", image: VIDYA_ASSETS.khelObstacle, alt: "Students navigating an outdoor obstacle fitness circuit", to: "/school-sports-programs-in-bangalore" },
    { title: "Outdoor Sports & Teamwork", text: "Relay activities and sporting challenges build resilience and team spirit.", image: VIDYA_ASSETS.khelKabbadi, alt: "Students playing Kabaddi together on the outdoor court", to: "/outdoor-sports-coaching-schools-in-bangalore" },
  ] },
  { id: "anubhav", name: "Anubhav Vidya", to: "/stem-schools-in-bangalore", Icon: AnubhavIcon, subtitle: "Curiosity meets real-world discovery.", topics: [
    { title: "Laboratories", text: "Experiments and practical exploration connect ideas with discovery.", image: VIDYA_ASSETS.labExperiment, alt: "Students conducting a colourful supervised science lab experiment", to: "/cbse-school-labs-in-bangalore" },
    { title: "Competitive Exams & Olympiads", text: "Focused preparation and problem-solving strengthen understanding, reasoning and academic confidence.", image: VIDYA_ASSETS.anubhavPresentation, alt: "Student delivering a confident classroom presentation", to: "/olympiad-coaching-schools-in-bangalore" },
    { title: "VR, AR & Industry Discovery", text: "Real-world projects connect classroom learning with practical applications.", image: VIDYA_ASSETS.labVr, alt: "Students exploring science concepts inside the VR Learning Lab", to: "/international-schools-with-vr-rooms-in-bangalore" },
    { title: "Robotics & Maker Labs", text: "Designing, coding and building help young thinkers turn ideas into practical solutions.", image: VIDYA_ASSETS.labRobotics, alt: "Young innovators building and coding in the Robotics Lab", to: "/cbse-school-coding-classes-in-bangalore" },
  ] },
  { id: "samskruti", name: "Samskriti Vidya", to: "/arts-culture-school-in-bangalore", Icon: SamskritiIcon, subtitle: "Expression, culture and connections.", topics: [
    { title: "Student Clubs & Arts", text: "Shared interests, house activities and teamwork create opportunities to participate.", image: VIDYA_ASSETS.samArtStudio, alt: "Students creating vibrant artwork in the art studio", to: "/school-clubs-arts-activities-in-bangalore" },
    { title: "Events & Celebrations", text: "Festivals, performances and annual events celebrate every student's expression.", image: VIDYA_ASSETS.samColorfulRangoli, alt: "Students crafting a colourful traditional rangoli circle", to: "/school-events-achievements-in-bangalore" },
    { title: "Student Performances", text: "Music, dance and creative expression give students opportunities to perform and connect.", image: VIDYA_ASSETS.samDanceStudio, alt: "Students performing Indian dance in a bright studio", to: "/arts-culture-school-in-bangalore" },
    { title: "Leadership & Life Skills", text: "Shared projects encourage student initiative, participation and thoughtful leadership.", image: VIDYA_ASSETS.samTreeTheater, alt: "Students rehearsing outdoor theatre under the green campus trees", to: "/life-skills-leadership-school-in-bangalore" },
  ] },
];

export function BeyondClassroom() {
  return <section className="home-section beyond-vidya" aria-labelledby="beyond-heading"><div className="container-site">
    <div className="home-heading"><span className="home-kicker">Co-Curricular · Four Vidyas</span><h2 id="beyond-heading">Discover what makes you, you</h2><p>Room for a new passion. Space for an unexpected talent — connected directly to our Co-Curricular programme.</p></div>
    <Tabs defaultValue="krishi">
      <TabsList className="beyond-tabs" aria-label="Explore the four Vidyas">{groups.map(({ id, name, Icon }) => <TabsTrigger key={id} value={id} className="beyond-tab"><Icon /><span>{name}</span></TabsTrigger>)}</TabsList>
      {groups.map(({ id, name, to, subtitle, topics }) => <TabsContent key={id} value={id} className="beyond-panel">
        <div className="beyond-panel-heading">
          <h3>{subtitle}</h3>
          <span>{name} / {String(topics.length).padStart(2, "0")} co-curricular experiences</span>
        </div>
        <div className="beyond-topics">{topics.map((topic, index) => <article key={topic.title} className="beyond-topic">
          <div className="beyond-topic-photo"><img src={topic.image} alt={topic.alt} loading="lazy" width={756} height={756} /><span>{String(index + 1).padStart(2, "0")} / {name}</span></div>
          <div className="beyond-topic-copy"><span className="beyond-topic-label">{name}</span><h4>{topic.title}</h4><p>{topic.text}</p><Button asChild variant="ghost" className="beyond-topic-action"><Link to={topic.to} aria-label={`Explore ${topic.title}`}>Explore more<ArrowRight aria-hidden="true" /></Link></Button></div>
        </article>)}</div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link to={to} className="inline-flex items-center gap-1.5 text-sm font-bold text-navy transition hover:text-cta">
            Explore {name} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link to="/co-curricular-activities-in-schools-in-bangalore" className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-1.5 text-xs font-semibold text-foreground transition hover:border-navy hover:text-navy">
            All Co-Curricular
          </Link>
        </div>
      </TabsContent>)}
    </Tabs>
  </div></section>;
}