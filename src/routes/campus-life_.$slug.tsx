import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { ROUTES, resolveLegacyRedirect } from "@/lib/seo-routes";

export const Route = createFileRoute("/campus-life_/$slug")({
  loader: ({ params }) => {
    const target = resolveLegacyRedirect(`/campus-life/${params.slug}`);
    if (target) {
      throw redirect({ to: target as never, statusCode: 301 });
    }
    if (params.slug === "index") {
      throw redirect({ to: ROUTES.campusLife, statusCode: 301 });
    }
    throw notFound();
  },
  component: () => null,
});
