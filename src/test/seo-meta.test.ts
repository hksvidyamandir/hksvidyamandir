import { describe, expect, it } from "vitest";
import { COCURRICULAR_PAGES } from "@/lib/cocurricular-pages-data";
import { seo } from "@/lib/seo";
import { SEO_DEFAULT_IMAGE, SEO_META_BY_PATH, SEO_SITE_ORIGIN } from "@/lib/seo-meta";
import {
  ALL_INDEXABLE_PATHS,
  FINAL_SLUG_TO_COCURRICULAR_KEY,
  ROUTES,
  resolveLegacyRedirect,
} from "@/lib/seo-routes";

function findMeta(
  head: ReturnType<typeof seo>,
  key: "title" | "name" | "property",
  value?: string,
): string | undefined {
  if (key === "title") {
    const entry = head.meta.find((m) => "title" in m) as { title?: string } | undefined;
    return entry?.title;
  }
  const entry = head.meta.find(
    (m) => key in m && (m as Record<string, string>)[key] === value,
  ) as { content?: string } | undefined;
  return entry?.content;
}

describe("Site-wide SEO meta tags, JSON-LD, and URL migration", () => {
  it("covers all 49 indexable Final SEO routes and every co-curricular page", () => {
    expect(ALL_INDEXABLE_PATHS).toHaveLength(49);
    for (const path of ALL_INDEXABLE_PATHS) {
      expect(SEO_META_BY_PATH[path], `Missing SEO meta for ${path}`).toBeDefined();
    }

    const mappedKeys = new Set([
      ...Object.values(FINAL_SLUG_TO_COCURRICULAR_KEY),
      "experiential-learning",
      "sports",
    ]);
    for (const slug of Object.keys(COCURRICULAR_PAGES)) {
      if (slug === "index") continue;
      expect(mappedKeys.has(slug), `Unmapped co-curricular key: ${slug}`).toBe(true);
    }
  });

  it("emits exact Meta Title, Meta Description, OG, Twitter, robots, canonical, and JSON-LD for every page", () => {
    for (const [path, expected] of Object.entries(SEO_META_BY_PATH)) {
      const head = seo("Fallback", "Fallback desc", path);

      const title = findMeta(head, "title");
      expect(title).toBe(expected.title);
      expect(title).not.toMatch(/\| HKS Vidyamandir \| HKS Vidyamandir/);

      expect(findMeta(head, "name", "description")).toBe(expected.description);
      expect(findMeta(head, "name", "robots")).toContain("index, follow");
      expect(findMeta(head, "property", "og:title")).toBe(expected.ogTitle);
      expect(findMeta(head, "property", "og:description")).toBe(expected.ogDescription);
      expect(findMeta(head, "name", "twitter:title")).toBe(expected.twitterTitle);
      expect(findMeta(head, "name", "twitter:description")).toBe(expected.twitterDescription);
      expect(findMeta(head, "property", "og:image")).toBe(SEO_DEFAULT_IMAGE);
      expect(findMeta(head, "name", "twitter:image")).toBe(SEO_DEFAULT_IMAGE);

      const expectedCanonical =
        path === "/" ? `${SEO_SITE_ORIGIN}/` : `${SEO_SITE_ORIGIN}${path}`;
      expect(findMeta(head, "property", "og:url")).toBe(expectedCanonical);
      expect(head.links).toEqual([{ rel: "canonical", href: expectedCanonical }]);

      expect(head.scripts).toHaveLength(1);
      const ld = JSON.parse(String(head.scripts[0]?.children ?? "{}")) as {
        "@graph": Array<{ "@type": string }>;
      };
      const types = ld["@graph"].map((node) => node["@type"]);
      expect(types).toContain("WebPage");
      expect(types).toContain("BreadcrumbList");
      if (expected.faqs && expected.faqs.length > 0) {
        expect(types).toContain("FAQPage");
      }
    }
  });

  it("resolves legacy URLs cleanly to their Final SEO URLs", () => {
    expect(resolveLegacyRedirect("/about")).toBe(ROUTES.about);
    expect(resolveLegacyRedirect("/about/")).toBe(ROUTES.about);
    expect(resolveLegacyRedirect("/academics")).toBe(ROUTES.academics);
    expect(resolveLegacyRedirect("/early-years")).toBe(ROUTES.earlyYears);
    expect(resolveLegacyRedirect("/krishi-vidya")).toBe(ROUTES.krishiVidya);
    expect(resolveLegacyRedirect("/campus-life/national-exams")).toBe(ROUTES.nationalExams);
    expect(resolveLegacyRedirect("/admissions")).toBeNull();
  });

  it("marks /thank-you as noindex without JSON-LD", () => {
    const thankYou = seo("Thank You — Submission Received", "Submitted", "/thank-you", {
      noIndex: true,
    });
    expect(findMeta(thankYou, "title")).toBe("Thank You — Submission Received | HKS Vidyamandir");
    expect(findMeta(thankYou, "name", "robots")).toBe("noindex, nofollow");
    expect(thankYou.scripts).toEqual([]);
  });
});
