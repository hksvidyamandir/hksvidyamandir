import { createFileRoute } from "@tanstack/react-router";
import { KrishiVidyaPage } from "@/components/site/vidya/KrishiVidyaPage";
import { seo } from "@/lib/seo";
import { ROUTES } from "@/lib/seo-routes";

export const Route = createFileRoute("/schools-with-organic-farming-in-bangalore")({
  head: () =>
    seo(
      "Schools with Organic Farming in Bangalore | Krishi Vidya",
      "Krishi Vidya at HKS Vidyamandir, Kengeri: organic farming, horticulture and composting for South & West Bangalore students. Admissions open.",
      ROUTES.krishiVidya,
    ),
  component: KrishiVidyaPage,
});
