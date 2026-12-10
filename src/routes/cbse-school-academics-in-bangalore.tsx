import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { ROUTES } from "@/lib/seo-routes";
import { CbseCurriculumPage } from "@/components/site/academics/CbseCurriculumPage";

export const Route = createFileRoute("/cbse-school-academics-in-bangalore")({
  head: () =>
    seo(
      "CBSE School Academics in Bangalore | HKS Vidyamandir",
      "Explore CBSE school academic programmes in Bangalore at HKS Vidyamandir, Kengeri. Full CBSE school education from Nursery to Grade 12 with NEET/JEE prep.",
      ROUTES.academics,
    ),
  component: CbseCurriculumPage,
});
