import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  ALL_INDEXABLE_PATHS,
  LEGACY_TO_FINAL_PATH,
  SEO_SITE_ORIGIN,
} from "@/lib/seo-routes";

describe("Public search discovery", () => {
  it("directs crawlers to the published site's sitemap and excludes /thank-you", () => {
    const robots = readFileSync("public/robots.txt", "utf8");
    const directives = [...robots.matchAll(/^Sitemap:\s*(\S+)/gm)].map((match) => match[1]);
    expect(directives).toEqual([`${SEO_SITE_ORIGIN}/sitemap.xml`]);
    expect(robots).toContain("Disallow: /thank-you");
  });

  it("lists all 49 indexable school pages on the canonical domain", () => {
    const xml = readFileSync("public/sitemap.xml", "utf8");
    const locations = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
    expect(locations).toHaveLength(49);
    expect(locations).toEqual(
      ALL_INDEXABLE_PATHS.map((path) => (path === "/" ? `${SEO_SITE_ORIGIN}/` : `${SEO_SITE_ORIGIN}${path}`)),
    );
  });

  it("configures matching 301 permanent redirects in vercel.json for every legacy URL", () => {
    const vercel = JSON.parse(readFileSync("vercel.json", "utf8")) as {
      redirects: Array<{ source: string; destination: string; statusCode: number }>;
    };
    const bySource = new Map(vercel.redirects.map((r) => [r.source, r]));
    for (const [legacyPath, finalPath] of Object.entries(LEGACY_TO_FINAL_PATH)) {
      const rule = bySource.get(legacyPath);
      expect(rule, `Missing vercel.json redirect for ${legacyPath}`).toBeDefined();
      expect(rule?.destination).toBe(finalPath);
      expect(rule?.statusCode).toBe(301);
      expect(ALL_INDEXABLE_PATHS).toContain(finalPath);
    }
  });
});
