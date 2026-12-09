// Verifies the production build output as a crawler or link-preview bot sees
// it: raw prerendered HTML, metadata, structured data, redirects, internal
// links, sitemap and robots. Pass --external to also fetch every external URL.
//   npm run build && npm run check:dist [-- --external]
import fs from "node:fs";
import path from "node:path";

const CANONICAL_ORIGIN = "https://boltnex.com";
const root = process.cwd();
const dist = path.join(root, "dist");
const checkExternal = process.argv.includes("--external");
const failures = [];
const fail = (msg) => failures.push(msg);
const read = (f) => fs.readFileSync(path.join(dist, f), "utf8");
const exists = (f) => fs.existsSync(path.join(dist, f));

const pages = {
  "/": "index.html",
  "/about": "about.html",
  "/innovation": "innovation.html",
  "/contact": "contact.html",
  "/careers": "careers.html",
  "/privacy-policy": "privacy-policy.html",
  "/terms-of-use": "terms-of-use.html",
  "/products/bqueue": "products/bqueue.html",
  "/products/bnutri": "products/bnutri.html",
};

const meta = (html, attr, key) =>
  html.match(new RegExp(`<meta ${attr}="${key}" content="([^"]*)"`))?.[1];

const externalUrls = new Set();
const titles = new Set();

for (const [route, file] of Object.entries(pages)) {
  if (!exists(file)) {
    fail(`${route}: ${file} was not generated`);
    continue;
  }
  const html = read(file);
  const where = (m) => `${route}: ${m}`;

  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  if (!title) fail(where("missing <title>"));
  else if (titles.has(title)) fail(where(`duplicate title "${title}"`));
  else titles.add(title);

  const description = meta(html, "name", "description");
  if (!description || description.length < 50) fail(where("missing or short meta description"));
  if (!html.includes('<link rel="canonical" href="https://')) fail(where("missing https canonical"));
  for (const key of ["og:title", "og:description", "og:url", "og:image", "og:type", "og:site_name"])
    if (!meta(html, "property", key)) fail(where(`missing ${key}`));
  for (const key of ["twitter:card", "twitter:title", "twitter:image"])
    if (!meta(html, "name", key)) fail(where(`missing ${key}`));
  if (meta(html, "name", "robots") !== "index, follow") fail(where("robots meta should be index, follow"));
  if (!html.includes('lang="en-GB"')) fail(where("missing lang=en-GB"));

  // Content must be in the raw HTML, not only after JavaScript runs.
  const h1s = [...html.matchAll(/<h1[ >]/g)].length;
  if (h1s !== 1) fail(where(`expected exactly one <h1>, found ${h1s}`));
  if (!/<main[^>]*>[\s\S]{500,}<\/main>/.test(html)) fail(where("prerendered <main> content is missing"));
  if (/data-reveal="hidden"/.test(html)) fail(where("content is hidden in the server HTML"));
  if (/bnutri\.boltnex\.com/.test(html)) fail(where("contains the retired bnutri.boltnex.com URL"));

  if (/31 december|december 31/i.test(html)) fail(where("contains the BNutri early-access deadline"));

  // Every self-referencing absolute URL must use the one canonical origin.
  const selfUrls = [
    html.match(/<link rel="canonical" href="([^"]+)"/)?.[1],
    meta(html, "property", "og:url"),
    meta(html, "property", "og:image"),
    meta(html, "name", "twitter:image"),
  ];
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g))
    for (const [, u] of json.matchAll(/"(?:url|logo|@id)":"(https?:\/\/[^"]+)"/g)) selfUrls.push(u);
  for (const u of selfUrls) {
    if (u && new URL(u).origin !== CANONICAL_ORIGIN) fail(where(`URL ${u} is not on ${CANONICAL_ORIGIN}`));
  }
  if (/\/\/www\.boltnex\.com/.test(html)) fail(where("references www.boltnex.com"));

  // Structured data must parse and avoid unverified claims.
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(json);
      for (const forbidden of ["offers", "aggregateRating", "review", "availability"])
        if (forbidden in data) fail(where(`structured data contains ${forbidden}`));
    } catch {
      fail(where("invalid JSON-LD"));
    }
  }
  if (route === "/" && !html.includes('"@type":"Organization"')) fail(where("missing Organization JSON-LD"));
  if (route.startsWith("/products/") && !html.includes('"@type":"SoftwareApplication"'))
    fail(where("missing SoftwareApplication JSON-LD"));

  // Links.
  for (const [, href] of html.matchAll(/<a [^>]*href="([^"]+)"/g)) {
    if (/^https?:\/\//.test(href)) {
      externalUrls.add(href);
      if (!href.startsWith("https://")) fail(where(`non-https external link ${href}`));
    } else if (href.startsWith("/")) {
      const clean = href.split("#")[0].split("?")[0];
      if (clean === "/" || clean === "") continue;
      const candidates = [clean.slice(1), `${clean.slice(1)}.html`];
      if (!candidates.some(exists)) fail(where(`broken internal link ${href}`));
    }
  }
  for (const [tag] of html.matchAll(/<a [^>]*target="_blank"[^>]*>/g))
    if (!/rel="[^"]*noopener/.test(tag)) fail(where(`external link without noopener: ${tag.slice(0, 80)}`));
  for (const [tag] of html.matchAll(/<img [^>]*>/g)) if (!/ alt=/.test(tag)) fail(where(`image without alt: ${tag.slice(0, 80)}`));
}

// 404 page.
if (!exists("404.html")) fail("404.html was not generated");
else {
  const nf = read("404.html");
  if (meta(nf, "name", "robots") !== "noindex, follow") fail("404.html must be noindex");
  if (!nf.includes("This page could not be found.")) fail("404.html content missing");
}

// Sitemap and robots.
const sitemap = exists("sitemap.xml") ? read("sitemap.xml") : "";
for (const route of Object.keys(pages))
  if (!sitemap.includes(`<loc>https://boltnex.com${route === "/" ? "/" : route}</loc>`)) fail(`sitemap missing ${route}`);
for (const [, loc] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g))
  if (new URL(loc).origin !== CANONICAL_ORIGIN) fail(`sitemap URL ${loc} is not on ${CANONICAL_ORIGIN}`);
if (sitemap.includes("404")) fail("sitemap must not list the 404 page");
if (!exists("robots.txt") || !read("robots.txt").includes("Sitemap: https://boltnex.com/sitemap.xml")) fail("robots.txt missing or has no Sitemap line");

// Redirect destinations must exist.
const vercel = JSON.parse(fs.readFileSync(path.join(root, "vercel.json"), "utf8"));
for (const r of vercel.redirects ?? []) {
  const file = r.destination === "/" ? "index.html" : `${r.destination.slice(1)}.html`;
  if (!exists(file)) fail(`redirect ${r.source} -> ${r.destination}: destination not built`);
  if (!r.permanent) fail(`redirect ${r.source} should be permanent`);
}

// Required assets referenced by metadata.
for (const f of ["og-image.png", "favicon.svg", "apple-touch-icon.png", "logo-mark.png", "logo.svg"])
  if (!exists(f)) fail(`missing asset ${f}`);

console.log(`checked ${Object.keys(pages).length} pages, 404, sitemap, robots, ${vercel.redirects?.length ?? 0} redirects`);

if (checkExternal) {
  console.log("\nexternal links found in built pages:");
  for (const url of [...externalUrls].sort()) {
    try {
      const res = await fetch(url, { redirect: "follow", headers: { "user-agent": "boltnex-link-check" }, signal: AbortSignal.timeout(20000) });
      const ok = res.status >= 200 && res.status < 400;
      console.log(`  ${ok ? "OK  " : "FAIL"} ${res.status} ${url}${res.url !== url ? `  -> ${res.url}` : ""}`);
      if (!ok) fail(`external link ${url} returned ${res.status}`);
    } catch (error) {
      console.log(`  FAIL --- ${url} (${error.message})`);
      fail(`external link ${url} unreachable`);
    }
  }
}

if (failures.length) {
  console.error(`\n${failures.length} problem(s):\n- ${failures.join("\n- ")}`);
  process.exit(1);
}
console.log("\nall checks passed");
