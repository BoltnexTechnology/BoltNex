import { SITE } from "../content/site";
import type { Product } from "../content/products";

export interface PageSeo {
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown>[];
}

export interface HeadTag {
  tag: "meta" | "link";
  /** Attribute that identifies the tag so it can be updated in place. */
  idAttr: "name" | "property" | "rel";
  attrs: Record<string, string>;
}

export function absoluteUrl(path: string): string {
  const base = SITE.url.replace(/\/$/, "");
  return path === "/" ? `${base}/` : `${base}${path}`;
}

export function buildHeadTags(seo: PageSeo): HeadTag[] {
  const url = absoluteUrl(seo.path);
  const image = absoluteUrl(SITE.ogImage);
  const meta = (idAttr: "name" | "property", key: string, content: string): HeadTag => ({
    tag: "meta",
    idAttr,
    attrs: { [idAttr]: key, content },
  });

  return [
    meta("name", "description", seo.description),
    meta("name", "robots", seo.noindex ? "noindex, follow" : "index, follow"),
    { tag: "link", idAttr: "rel", attrs: { rel: "canonical", href: url } },
    meta("property", "og:type", "website"),
    meta("property", "og:site_name", SITE.name),
    meta("property", "og:locale", "en_GB"),
    meta("property", "og:title", seo.title),
    meta("property", "og:description", seo.description),
    meta("property", "og:url", url),
    meta("property", "og:image", image),
    meta("property", "og:image:width", "1200"),
    meta("property", "og:image:height", "630"),
    meta("property", "og:image:alt", SITE.ogImageAlt),
    meta("name", "twitter:card", "summary_large_image"),
    meta("name", "twitter:title", seo.title),
    meta("name", "twitter:description", seo.description),
    meta("name", "twitter:image", image),
    meta("name", "twitter:image:alt", SITE.ogImageAlt),
  ];
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function jsonLdScript(data: Record<string, unknown>): string {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return `<script type="application/ld+json" data-managed>${json}</script>`;
}

/** Head markup injected into the prerendered HTML. */
export function renderHeadHtml(seo: PageSeo): string {
  const tags = buildHeadTags(seo).map((t) => {
    const attrs = Object.entries(t.attrs)
      .map(([k, v]) => `${k}="${escapeHtml(v)}"`)
      .join(" ");
    return `<${t.tag} ${attrs} />`;
  });
  return [
    `<title>${escapeHtml(seo.title)}</title>`,
    ...tags,
    ...(seo.jsonLd ?? []).map(jsonLdScript),
  ].join("\n    ");
}

/** Keep the document head in sync during client-side navigation. */
export function applyHead(seo: PageSeo): void {
  document.title = seo.title;
  for (const t of buildHeadTags(seo)) {
    const selector = `${t.tag}[${t.idAttr}="${t.attrs[t.idAttr]}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement(t.tag);
      document.head.appendChild(el);
    }
    for (const [k, v] of Object.entries(t.attrs)) el.setAttribute(k, v);
  }
  document.head.querySelectorAll("script[data-managed]").forEach((s) => s.remove());
  for (const data of seo.jsonLd ?? []) {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-managed", "");
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
  }
}

const ORG_ID = () => `${absoluteUrl("/")}#organization`;

export function organizationLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID(),
    name: SITE.name,
    legalName: SITE.legalName,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/logo-mark.png"),
    description: SITE.description,
    email: SITE.email,
    telephone: SITE.phone,
    address: { "@type": "PostalAddress", addressLocality: "London", addressCountry: "GB" },
    sameAs: SITE.social.map((s) => s.href),
  };
}

export function websiteLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: absoluteUrl("/"),
    publisher: { "@id": ORG_ID() },
  };
}

/**
 * Product structured data. Deliberately minimal: no offers, prices, ratings,
 * reviews or availability, because none of those have been verified.
 */
export function productLd(product: Product): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    description: product.summary,
    applicationCategory: product.seo.applicationCategory,
    url: absoluteUrl(`/products/${product.slug}`),
    ...(product.website?.verified ? { sameAs: [product.website.url] } : {}),
    publisher: { "@id": ORG_ID() },
  };
}
