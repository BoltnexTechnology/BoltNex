/// <reference types="node" />
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { sitemapXml, robotsTxt } from "../entry-server";
import { LEGACY_REDIRECTS, findRoute, normalisePath, notFoundRoute, routes } from "../routes";

const vercel = JSON.parse(readFileSync("vercel.json", "utf8")) as {
  redirects: { source: string; destination: string; permanent: boolean }[];
};

describe("routes", () => {
  it("covers the approved route list", () => {
    expect(routes.map((r) => r.path).sort()).toEqual(
      [
        "/",
        "/about",
        "/careers",
        "/contact",
        "/innovation",
        "/privacy-policy",
        "/products/bnutri",
        "/products/bqueue",
        "/terms-of-use",
      ].sort(),
    );
  });

  it("does not create a standalone products overview page yet", () => {
    expect(findRoute("/products")).toBeUndefined();
  });

  it("normalises paths", () => {
    expect(normalisePath("/about/")).toBe("/about");
    expect(normalisePath("/#products")).toBe("/");
    expect(normalisePath("/contact?enquiry=bnutri")).toBe("/contact");
  });

  it("keeps vercel.json permanent redirects in sync with the client redirects", () => {
    const fromConfig = Object.fromEntries(vercel.redirects.map((r) => [r.source, r.destination]));
    expect(fromConfig).toEqual(LEGACY_REDIRECTS);
    expect(vercel.redirects.every((r) => r.permanent)).toBe(true);
  });

  it("redirects only to routes that exist", () => {
    for (const destination of Object.values(LEGACY_REDIRECTS)) {
      expect(findRoute(destination), destination).toBeDefined();
    }
  });
});

describe("SEO", () => {
  it("uses the approved homepage title", () => {
    expect(findRoute("/")?.seo.title).toBe("Boltnex Technology | Intelligent Digital Products");
  });

  it("gives every page a unique title and a sensible description", () => {
    const titles = routes.map((r) => r.seo.title);
    expect(new Set(titles).size).toBe(titles.length);
    for (const r of routes) {
      expect(r.seo.description.length, r.path).toBeGreaterThan(50);
      expect(r.seo.description.length, r.path).toBeLessThanOrEqual(200);
    }
  });

  it("marks the not-found page noindex and keeps it out of the sitemap", () => {
    expect(notFoundRoute.seo.noindex).toBe(true);
    expect(sitemapXml()).not.toContain("/404");
  });

  it("lists every indexable page in the sitemap and points robots at it", () => {
    const xml = sitemapXml();
    for (const r of routes) expect(xml).toContain(`<loc>https://boltnex.com${r.path === "/" ? "/" : r.path}</loc>`);
    expect(robotsTxt()).toContain("Sitemap: https://boltnex.com/sitemap.xml");
  });

  it("emits product structured data without offers, ratings or availability", () => {
    for (const slug of ["bqueue", "bnutri"]) {
      const ld = findRoute(`/products/${slug}`)?.seo.jsonLd?.[0] as Record<string, unknown>;
      expect(ld["@type"]).toBe("SoftwareApplication");
      for (const forbidden of ["offers", "aggregateRating", "review", "availability", "price"]) {
        expect(ld).not.toHaveProperty(forbidden);
      }
    }
  });
});
