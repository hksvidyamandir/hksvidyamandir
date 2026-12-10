import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { HomePage } from "@/components/site/HomePage";

export const Route = createFileRoute("/")({
  head: () => seo(
    "Best CBSE Schools in Bangalore | HKS Vidyamandir Kengeri",
    "HKS Vidyamandir is among the best CBSE schools in Bangalore, serving South Bangalore, West Bangalore & Kengeri. Nursery to Grade 12. Admissions open 2026-27",
    "/",
  ),
  component: HomePage,
});
