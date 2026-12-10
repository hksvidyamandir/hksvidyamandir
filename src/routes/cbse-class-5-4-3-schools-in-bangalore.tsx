import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { ROUTES } from "@/lib/seo-routes";
import { PrimaryPage } from "@/components/site/academics/PrimaryPage";

export const Route = createFileRoute("/cbse-class-5-4-3-schools-in-bangalore")({
  head: () =>
    seo(
      "CBSE Class 5 Schools in Bangalore | Class 3 & 4 | HKS",
      "Looking for CBSE class 5, class 4 or class 3 schools in Bangalore? HKS Vidyamandir, Kengeri, offers CBSE syllabus to South & West Bangalore. Admissions open",
      ROUTES.primary,
    ),
  component: PrimaryPage,
});
