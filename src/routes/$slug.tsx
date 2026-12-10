import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { COCURRICULAR_PAGES } from "@/lib/cocurricular-pages-data";
import { seo } from "@/lib/seo";
import {
  FINAL_SLUG_TO_COCURRICULAR_KEY,
  ROUTES,
  resolveLegacyRedirect,
} from "@/lib/seo-routes";
import { CoCurricularSubpage } from "@/components/site/cocurricular/CoCurricularSubpage";

export const Route = createFileRoute("/$slug")({
  loader: ({ params }) => {
    const legacyTarget = resolveLegacyRedirect(`/${params.slug}`);
    if (legacyTarget) {
      throw redirect({ to: legacyTarget as never, statusCode: 301 });
    }

    const key = FINAL_SLUG_TO_COCURRICULAR_KEY[params.slug];
    if (!key) throw notFound();
    const page = COCURRICULAR_PAGES[key];
    if (!page) throw notFound();
    return { page, finalPath: `/${params.slug}` };
  },
  head: ({ loaderData }) =>
    loaderData
      ? seo(loaderData.page.seoTitle, loaderData.page.seoDescription, loaderData.finalPath)
      : seo(
          "Co-Curricular Activities in Schools in Bangalore | HKS",
          "Explore co-curricular programmes at HKS Vidyamandir in Kengeri, Bangalore.",
          ROUTES.campusLife,
        ),
  component: SeoCoCurricularSubpageRoute,
});

function SeoCoCurricularSubpageRoute() {
  const { page } = Route.useLoaderData();
  return <CoCurricularSubpage data={page} />;
}
