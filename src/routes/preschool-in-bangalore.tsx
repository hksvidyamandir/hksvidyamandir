import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { ROUTES } from "@/lib/seo-routes";
import { EarlyYearsPage } from "@/components/site/academics/EarlyYearsPage";

export const Route = createFileRoute("/preschool-in-bangalore")({
  head: () =>
    seo(
      "Preschool & Nursery Schools in Bangalore | HKS Kengeri",
      "HKS Vidyamandir: Montessori nursery & play school in Kengeri, among the best kindergarten schools in Bangalore for South & West Bangalore. Admissions open.",
      ROUTES.earlyYears,
    ),
  component: EarlyYearsPage,
});
