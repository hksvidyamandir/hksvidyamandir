import { createFileRoute } from "@tanstack/react-router";
import { COCURRICULAR_PAGES } from "@/lib/cocurricular-pages-data";
import { seo } from "@/lib/seo";
import { ROUTES } from "@/lib/seo-routes";
import { CoCurricularSubpage } from "@/components/site/cocurricular/CoCurricularSubpage";

const page = COCURRICULAR_PAGES["sports"]!;

export const Route = createFileRoute("/cbse-schools-with-sports-facilities-in-bangalore")({
  head: () => seo(page.seoTitle, page.seoDescription, ROUTES.sports),
  component: SportsRoute,
});

function SportsRoute() {
  return <CoCurricularSubpage data={page} />;
}
