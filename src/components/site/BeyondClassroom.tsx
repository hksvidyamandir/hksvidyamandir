import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { VIDYA_ASSETS } from "@/lib/vidya-gallery";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { KrishiIcon, KhelIcon, AnubhavIcon, SamskritiIcon } from "./VidyaIcons";

const groups = [
  { id: "krishi", name: "Krishi Vidya", Icon: KrishiIcon, subtitle: "Nature becomes the classroom.", topics: [
    { title: "Experiential Learning", text: "Planting, gardening and hands-on experiences bring learning to life.", image: VIDYA_ASSETS.krishiPlanting, alt: "Students planting seasonal saplings in the Krishi garden", to: "/krishi-vidya" as const },
    { title: "Organic Farming & Gardening", text: "Sowing, caring for plants and harvesting connect learning with nature.", image: VIDYA_ASSETS.krishiHarvest, alt: "Students harvesting fresh vegetables from the campus garden", to: "/krishi-vidya" as const },
    { title: "Horticulture & Sustainability", text: "Horticulture activities and environmental awareness help students learn to care for nature.", image: VIDYA_ASSETS.krishiWatering, alt: "Students watering and observing young garden beds", to: "/krishi-vidya" as const },
    { title: "Composting & Environmental Care", text: "Hands-on environmental activities turn everyday choices into care for our planet.", image: VIDYA_ASSETS.krishiCompost, alt: "Students composting organic leaves in the campus garden", to: "/krishi-vidya" as const },
  ] },
  { id: "khel", name: "Khel Vidya", Icon: KhelIcon, subtitle: "Movement, wellbeing and team spirit.", topics: [
    { title: "Physical Education", text: "Sport, yoga and fitness develop confidence, discipline and teamwork.", image: VIDYA_ASSETS.khelRunningRace, alt: "Students sprinting in an outdoor track race", to: "/khel-vidya" as const },
    { title: "Indoor Sports", text: "Indoor games strengthen coordination, concentration and sporting confidence.", image: VIDYA_ASSETS.khelSkatingRink, alt: "Students skating at the school rink", to: "/khel-vidya" as const },
    { title: "Yoga, Dance & Fitness", text: "Movement and mindful practice encourage confidence, coordination and joy.", image: VIDYA_ASSETS.khelObstacle, alt: "Students navigating an outdoor obstacle fitness circuit", to: "/khel-vidya" as const },
    { title: "Athletics & Teamwork", text: "Relay activities and sporting challenges build resilience and team spirit.", image: VIDYA_ASSETS.khelKabbadi, alt: "Students playing Kabaddi together on the outdoor court", to: "/khel-vidya" as const },
  ] },
  { id: "anubhav", name: "Anubhav Vidya", Icon: AnubhavIcon, subtitle: "Curiosity meets real-world discovery.", topics: [
    { title: "Laboratories", text: "Experiments and practical exploration connect ideas with discovery.", image: VIDYA_ASSETS.labExperiment, alt: "Students conducting a colourful supervised science lab experiment", to: "/anubhav-vidya" as const },
    { title: "Competitive Exams & Olympiads", text: "Focused preparation and problem-solving strengthen understanding, reasoning and academic confidence.", image: VIDYA_ASSETS.anubhavPresentation, alt: "Student delivering a confident classroom presentation", to: "/anubhav-vidya" as const },
    { title: "Industry Orientation", text: "Real-world projects connect classroom learning with practical applications.", image: VIDYA_ASSETS.labVr, alt: "Students exploring science concepts inside the VR Learning Lab", to: "/anubhav-vidya" as const },
    { title: "Robotics & Maker Projects", text: "Designing, coding and building help young thinkers turn ideas into practical solutions.", image: VIDYA_ASSETS.labRobotics, alt: "Young innovators building and coding in the Robotics Lab", to: "/anubhav-vidya" as const },
  ] },
  { id: "samskruti", name: "Samskriti Vidya", Icon: SamskritiIcon, subtitle: "Expression, culture and connections.", topics: [
    { title: "Student Clubs", text: "Shared interests, house activities and teamwork create opportunities to participate.", image: VIDYA_ASSETS.samArtStudio, alt: "Students creating vibrant artwork in the art studio", to: "/samskriti-vidya" as const },
    { title: "Events & Celebrations", text: "Festivals, performances and annual events celebrate every student's expression.", image: VIDYA_ASSETS.samColorfulRangoli, alt: "Students crafting a colourful traditional rangoli circle", to: "/samskriti-vidya" as const },
    { title: "Student Performances", text: "Music, dance and creative expression give students opportunities to perform and connect.", image: VIDYA_ASSETS.samDanceStudio, alt: "Students performing Indian dance in a bright studio", to: "/samskriti-vidya" as const },
    { title: "Leadership & Community", text: "Shared projects encourage student initiative, participation and thoughtful leadership.", image: VIDYA_ASSETS.samTreeTheater, alt: "Students rehearsing outdoor theatre under the green campus trees", to: "/samskriti-vidya" as const },
  ] },
];

export function BeyondClassroom() {
  return <section className="home-section beyond-vidya" aria-labelledby="beyond-heading"><div className="container-site">
    <div className="home-heading"><span className="home-kicker">Beyond the classroom</span><h2 id="beyond-heading">Discover what makes you, you</h2><p>Room for a new passion. Space for an unexpected talent.</p></div>
    <Tabs defaultValue="krishi">
      <TabsList className="beyond-tabs" aria-label="Explore the four Vidyas">{groups.map(({ id, name, Icon }) => <TabsTrigger key={id} value={id} className="beyond-tab"><Icon /><span>{name}</span></TabsTrigger>)}</TabsList>
      {groups.map(({ id, name, subtitle, topics }) => <TabsContent key={id} value={id} className="beyond-panel">
        <div className="beyond-panel-heading"><h3>{subtitle}</h3><span>{name} / {String(topics.length).padStart(2, "0")} {topics.length === 1 ? "experience" : "experiences"}</span></div>
        <div className="beyond-topics">{topics.map((topic, index) => <article key={topic.title} className="beyond-topic">
          <div className="beyond-topic-photo"><img src={topic.image} alt={topic.alt} loading="lazy" width={756} height={756} /><span>{String(index + 1).padStart(2, "0")} / {name}</span></div>
          <div className="beyond-topic-copy"><span className="beyond-topic-label">{name}</span><h4>{topic.title}</h4><p>{topic.text}</p><Button asChild variant="ghost" className="beyond-topic-action"><Link to={topic.to} aria-label={`Explore ${topic.title}`}>Explore more<ArrowRight aria-hidden="true" /></Link></Button></div>
        </article>)}</div>
      </TabsContent>)}
    </Tabs>
  </div></section>;
}