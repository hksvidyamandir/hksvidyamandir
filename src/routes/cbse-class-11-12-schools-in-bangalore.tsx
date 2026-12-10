import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { ROUTES } from "@/lib/seo-routes";
import { SeniorSecondaryPage } from "@/components/site/academics/SeniorSecondaryPage";

export const Route = createFileRoute("/cbse-class-11-12-schools-in-bangalore")({
  head: () =>
    seo(
      "CBSE Class 11 & 12 Schools in Bangalore | HKS Kengeri",
      "Looking for CBSE class 11 & 12 school admissions in Bangalore? HKS Vidyamandir, Kengeri, offers CBSE syllabus to South & West Bangalore. Science & Commerce.",
      ROUTES.seniorSecondary,
    ),
  component: SeniorSecondaryPage,
});
