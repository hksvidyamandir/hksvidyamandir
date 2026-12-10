import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { ROUTES } from "@/lib/seo-routes";
import { HighSchoolPage } from "@/components/site/academics/HighSchoolPage";

export const Route = createFileRoute("/cbse-class-10-9-8-7-6-schools-in-bangalore")({
  head: () =>
    seo(
      "CBSE Class 10 Schools in Bangalore | Class 6 to 9 | HKS",
      "Looking for CBSE class 10, 9, 8, 7 & class 6 schools in Bangalore? HKS Vidyamandir, Kengeri, offers CBSE syllabus to South & West Bangalore. Admissions open",
      ROUTES.highSchool,
    ),
  component: HighSchoolPage,
});
