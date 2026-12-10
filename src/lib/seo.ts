import {
  SEO_DEFAULT_IMAGE,
  SEO_META_BY_PATH,
  SEO_SITE_ORIGIN,
  type PageSeoMeta,
} from "@/lib/seo-meta";

function normalizePath(path: string): string {
  if (!path || path === "/") return "/";
  const trimmed = path.trim();
  const withoutTrailing = trimmed.endsWith("/") ? trimmed.slice(0, -1) : trimmed;
  return withoutTrailing.startsWith("/") ? withoutTrailing : `/${withoutTrailing}`;
}

function formatFallbackTitle(title: string): string {
  if (/\bHKS\b/i.test(title)) return title;
  return `${title} | HKS Vidyamandir`;
}

function toAbsoluteUrl(path: string): string {
  const normalized = normalizePath(path);
  return normalized === "/" ? `${SEO_SITE_ORIGIN}/` : `${SEO_SITE_ORIGIN}${normalized}`;
}

export function seo(
  title: string,
  description: string,
  path = "/",
  overrides?: Partial<PageSeoMeta> & { image?: string; noIndex?: boolean },
) {
  const normalizedPath = normalizePath(path);
  const preset = SEO_META_BY_PATH[normalizedPath];

  const metaTitle = overrides?.title ?? preset?.title ?? formatFallbackTitle(title);
  const metaDescription = overrides?.description ?? preset?.description ?? description;
  const ogTitle = overrides?.ogTitle ?? preset?.ogTitle ?? metaTitle;
  const ogDescription = overrides?.ogDescription ?? preset?.ogDescription ?? metaDescription;
  const twitterTitle = overrides?.twitterTitle ?? preset?.twitterTitle ?? ogTitle;
  const twitterDescription =
    overrides?.twitterDescription ?? preset?.twitterDescription ?? ogDescription;
  const canonicalUrl = toAbsoluteUrl(normalizedPath);
  const ogImage = overrides?.image ?? SEO_DEFAULT_IMAGE;
  const robots = overrides?.noIndex
    ? "noindex, nofollow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

  const breadcrumbs = overrides?.breadcrumbs ?? preset?.breadcrumbs;
  const faqs = overrides?.faqs ?? preset?.faqs;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: metaTitle,
      description: metaDescription,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${SEO_SITE_ORIGIN}/#website` },
      about: { "@id": `${SEO_SITE_ORIGIN}/#school` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: ogImage,
      },
    },
  ];

  if (breadcrumbs && breadcrumbs.length > 0) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: toAbsoluteUrl(crumb.path),
      })),
    });
  }

  if (faqs && faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    });
  }

  return {
    meta: [
      { title: metaTitle },
      { name: "description", content: metaDescription },
      { name: "robots", content: robots },
      { property: "og:title", content: ogTitle },
      { property: "og:description", content: ogDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl },
      { property: "og:image", content: ogImage },
      {
        property: "og:image:alt",
        content: "HKS Vidyamandir CBSE School Campus in Kengeri, Bengaluru",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: twitterTitle },
      { name: "twitter:description", content: twitterDescription },
      { name: "twitter:image", content: ogImage },
    ],
    links: [{ rel: "canonical", href: canonicalUrl }],
    scripts: overrides?.noIndex
      ? []
      : [
          {
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": graph,
            }),
          },
        ],
  };
}
