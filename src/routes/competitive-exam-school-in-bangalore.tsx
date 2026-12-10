import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { ROUTES } from "@/lib/seo-routes";
import { CompetitiveExamsPage } from "@/components/site/academics/CompetitiveExamsPage";

export const Route = createFileRoute("/competitive-exam-school-in-bangalore")({
  head: () =>
    seo(
      "Competitive Exam CBSE School in Bangalore | NEET & JEE",
      "Competitive exam prep: NEET & JEE foundation from Grade 6, Olympiads from Grade 4 at HKS Vidyamandir, Kengeri, for South & West Bangalore. Admissions open.",
      ROUTES.competitiveExams,
    ),
  component: CompetitiveExamsPage,
});
