import { createFileRoute } from "@tanstack/react-router";
import { KhelVidyaPage } from "@/components/site/vidya/KhelVidyaPage";
import { seo } from "@/lib/seo";
import { ROUTES } from "@/lib/seo-routes";

export const Route = createFileRoute("/school-sports-programs-in-bangalore")({
  head: () =>
    seo(
      "School Sports Programs in Bangalore | Khel Vidya | HKS",
      "Khel Vidya at HKS Vidyamandir, Kengeri: structured coaching in skating, outdoor and indoor sports and yoga for South & West Bangalore. Admissions open.",
      ROUTES.khelVidya,
    ),
  component: KhelVidyaPage,
});
