import { describe, expect, it } from "vitest";
import {
  getLifecycleLabel,
  getNotices,
  getOverview,
  getProduct,
  getPublishedProducts,
  getSeoDescription,
  resolveCta,
  type Product,
} from "../content/products";

describe("product configuration", () => {
  const published = getPublishedProducts();

  it("lists products in display order with unique slugs", () => {
    expect(published.map((p) => p.slug)).toEqual(["bqueue", "bnutri"]);
    expect(new Set(published.map((p) => p.slug)).size).toBe(published.length);
    expect(new Set(published.map((p) => p.order)).size).toBe(published.length);
  });

  it("uses the founder-confirmed official URLs over https", () => {
    expect(getProduct("bqueue")?.website?.url).toBe("https://bqueue.com");
    expect(getProduct("bnutri")?.website?.url).toBe("https://bnutri.app");
    for (const p of published) {
      for (const link of [p.website, p.waitlist]) {
        if (link) expect(new URL(link.url).protocol).toBe("https:");
      }
    }
  });

  it("never refers to the retired bnutri.boltnex.com host", () => {
    expect(JSON.stringify(published)).not.toContain("bnutri.boltnex.com");
  });

  it("only shows verified lifecycle statuses", () => {
    expect(getLifecycleLabel(getProduct("bnutri")!)).toBe("Preparing for private beta");
    // Founder confirmed BQueue's public status as "Available".
    expect(getLifecycleLabel(getProduct("bqueue")!)).toBe("Available");
  });

  it("separates website availability from application lifecycle", () => {
    const bnutri = getProduct("bnutri")!;
    expect(bnutri.website?.verified).toBe(true);
    expect(bnutri.lifecycle.status).toBe("preparing-private-beta");
    expect(bnutri.lifecycle.status).not.toBe("available");
  });

  it("follows the founder's CTA structure", () => {
    for (const slug of ["bqueue", "bnutri"]) {
      const p = getProduct(slug)!;
      expect(resolveCta(p, p.ctas.card)).toMatchObject({ to: `/products/${slug}`, external: false });
    }
    const bq = getProduct("bqueue")!;
    expect(resolveCta(bq, bq.ctas.card)?.label).toBe("Explore BQueue");
    expect(resolveCta(bq, bq.ctas.primary)).toMatchObject({ label: "Visit BQueue", href: "https://bqueue.com", external: true });
    const bn = getProduct("bnutri")!;
    expect(resolveCta(bn, bn.ctas.card)?.label).toBe("Discover BNutri");
    expect(resolveCta(bn, bn.ctas.primary)).toMatchObject({ label: "Visit BNutri", href: "https://bnutri.app", external: true });
    expect(resolveCta(bn, bn.ctas.secondary)).toMatchObject({ label: "Join the waitlist", external: true });
  });

  it("drops external CTAs whose destination is not verified", () => {
    const unverified: Product = {
      ...getProduct("bnutri")!,
      website: { url: "https://example.com", verified: false },
      waitlist: { url: "https://example.com/join", verified: false },
    };
    expect(resolveCta(unverified, unverified.ctas.primary)).toBeNull();
    expect(resolveCta(unverified, unverified.ctas.secondary)).toBeNull();
    const none: Product = { ...unverified, waitlist: null };
    expect(resolveCta(none, none.ctas.secondary)).toBeNull();
  });

  it("makes no unsupported claims about BNutri", () => {
    const text = JSON.stringify(getProduct("bnutri")).toLowerCase();
    for (const banned of ["clinically", "allergy-safe", "guaranteed", "cure", "diagnos"]) {
      expect(text).not.toContain(banned);
    }
    expect(text).toContain("not medical advice");
  });

  it("does not restrict BQueue to a single industry", () => {
    const bq = getProduct("bqueue")!;
    expect(bq.industries!.length).toBeGreaterThan(3);
    expect(bq.summary.toLowerCase()).not.toMatch(/\b(barber|salon)s? (app|application)\b/);
  });

  it("supports an Early access status for BNutri without further code changes", () => {
    const base = getProduct("bnutri")!;
    const early: Product = { ...base, lifecycle: { status: "early-access", verified: true } };
    expect(getLifecycleLabel(early)).toBe("Early access");
    expect(getSeoDescription(early)).toContain("early access");
    expect(getOverview(early).join(" ")).toContain("currently in early access");
    expect(getNotices(early)!.join(" ")).toContain("not yet generally available");
    // Base wording is unchanged while the status is not early access.
    expect(getOverview(base).join(" ")).toContain("controlled private beta");
  });

  it("never claims general availability, clinical validation or a deadline for BNutri", () => {
    const base = getProduct("bnutri")!;
    const states: Product[] = [
      base,
      { ...base, lifecycle: { status: "early-access", verified: true } },
    ];
    for (const p of states) {
      const text = [
        ...getOverview(p),
        ...(getNotices(p) ?? []),
        getSeoDescription(p),
        p.summary,
      ]
        .join(" ")
        .toLowerCase();
      expect(text).not.toMatch(/(?<!not yet )generally available|clinically (validated|proven|tested)|31 december|december 31/);
    }
  });
});
