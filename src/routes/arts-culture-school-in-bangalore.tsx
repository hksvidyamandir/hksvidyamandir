import { createFileRoute } from "@tanstack/react-router";
import { SamskritiVidyaPage } from "@/components/site/vidya/SamskritiVidyaPage";
import { seo } from "@/lib/seo";
import { ROUTES } from "@/lib/seo-routes";

export const Route = createFileRoute("/arts-culture-school-in-bangalore")({
  head: () =>
    seo(
      "Arts & Culture School in Bangalore | Samskriti Vidya",
      "Samskriti Vidya: music, dance, theatre, Indian heritage and leadership at HKS Vidyamandir, Kengeri, for South & West Bangalore. Admissions open.",
      ROUTES.samskritiVidya,
    ),
  component: SamskritiVidyaPage,
});
