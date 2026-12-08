import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App";
import { SITE } from "./content/site";
import { absoluteUrl, renderHeadHtml } from "./lib/seo";
import { findRoute, notFoundRoute, routes } from "./routes";

/** Render one URL to static HTML plus its head markup. Used at build time only. */
export async function render(url: string) {
  const route = findRoute(url) ?? notFoundRoute;
  await route.page.preload();
  const html = renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );
  return { html, head: renderHeadHtml(route.seo) };
}

export const prerenderPaths = routes.map((r) => r.path);
export const notFoundPath = notFoundRoute.path;

export function sitemapXml(): string {
  const urls = routes
    .filter((r) => r.indexable)
    .map((r) => `  <url><loc>${absoluteUrl(r.path)}</loc></url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function robotsTxt(): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url.replace(/\/$/, "")}/sitemap.xml\n`;
}
