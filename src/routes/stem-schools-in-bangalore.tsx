import { createFileRoute } from "@tanstack/react-router";
import { AnubhavVidyaPage } from "@/components/site/vidya/AnubhavVidyaPage";
import { seo } from "@/lib/seo";
import { ROUTES } from "@/lib/seo-routes";

export const Route = createFileRoute("/stem-schools-in-bangalore")({
  head: () =>
    seo(
      "STEM Schools in Bangalore | Anubhav Vidya | HKS Kengeri",
      "Anubhav Vidya: robotics, coding, AI, VR/AR and maker labs at HKS Vidyamandir, Kengeri, for South & West Bangalore. Beyond the syllabus. Admissions open.",
      ROUTES.anubhavVidya,
    ),
  component: AnubhavVidyaPage,
});
