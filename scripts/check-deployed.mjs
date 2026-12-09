// Black-box check of a DEPLOYED site (a Vercel preview or production), using
// plain HTTP requests only. It sends no form data and no emails.
//   node scripts/check-deployed.mjs <base-url> [--expect-origin https://boltnex.com]
// Example: node scripts/check-deployed.mjs http://127.0.0.1:4180
//          node scripts/check-deployed.mjs https://<preview>.vercel.app
// A preview protected by Vercel Authentication answers with a login redirect;
// the script reports that instead of failing misleadingly.
const args = process.argv.slice(2);
const base = (args.find((a) => /^https?:\/\//.test(a)) ?? "").replace(/\/$/, "");
const oi = args.indexOf("--expect-origin");
const expectOrigin = oi >= 0 ? args[oi + 1] : "https://boltnex.com";
if (!base) {
  console.error("usage: node scripts/check-deployed.mjs <base-url> [--expect-origin https://boltnex.com]");
  process.exit(2);
}

const results = [];
const check = (ok, label, detail = "") => results.push({ ok, label, detail });
const get = (path, init = {}) => fetch(base + path, { redirect: "manual", ...init });

const pages = {
  "/": "Boltnex Technology",
  "/products/bqueue": "BQueue",
  "/products/bnutri": "BNutri",
  "/about": "About",
  "/innovation": "Innovation",
  "/contact": "Contact",
  "/careers": "Careers",
  "/privacy-policy": "Privacy",
  "/terms-of-use": "Terms",
};

// Detect Vercel deployment protection before anything else.
const probe = await get("/");
const loc = probe.headers.get("location") ?? "";
if ([301, 302, 303, 307, 308].includes(probe.status) && /vercel\.com\/(sso|login)|_vercel\/sso/.test(loc)) {
  console.log(`PROTECTED: ${base} redirects to Vercel login (${loc.slice(0, 80)}...).`);
  console.log("Open it in a browser signed in to Vercel, or use a shareable link, then re-run against that URL.");
  process.exit(3);
}
if (probe.status === 401) {
  console.log(`PROTECTED: ${base} returned 401 (Vercel Authentication). Use a shareable link or sign in.`);
  process.exit(3);
}

const titles = new Set();
for (const [path, word] of Object.entries(pages)) {
  const r = await get(path);
  const html = await r.text();
  check(r.status === 200, `${path} returns 200`, `got ${r.status}`);
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
  check(title.includes(word) && !titles.has(title), `${path} has its own <title>`, title);
  titles.add(title);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? "";
  check(canonical === expectOrigin + (path === "/" ? "/" : path), `${path} canonical is on ${expectOrigin}`, canonical);
  check((html.match(/<h1[ >]/g) ?? []).length === 1, `${path} has one <h1> in the raw HTML`);
  if (path === "/" || path.startsWith("/products/")) check(/application\/ld\+json/.test(html), `${path} has JSON-LD`);
  check(!/bnutri\.boltnex\.com|31 december/i.test(html), `${path} has no retired host or deadline`);
}

for (const [from, to] of [
  ["/aboutUs", "/about"],
  ["/aboutus", "/about"],
  ["/contactUs", "/contact"],
  ["/contactus", "/contact"],
  ["/bqueue", "/products/bqueue"],
  ["/about.html", "/about"],
]) {
  const r = await get(from);
  const to2 = new URL(r.headers.get("location") ?? "x:", base).pathname;
  check(r.status === 308 && to2 === to, `${from} -> ${to} is a 308`, `got ${r.status} ${r.headers.get("location")}`);
}

const nf = await get("/definitely-not-a-page");
const nfHtml = await nf.text();
check(nf.status === 404, "unknown URL returns a real 404", `got ${nf.status}`);
check(/This page could not be found/.test(nfHtml), "404 page content is served");
check(/noindex/.test(nfHtml), "404 page is noindex");

const robots = await get("/robots.txt");
const robotsText = await robots.text();
check(robots.status === 200 && robotsText.includes(`Sitemap: ${expectOrigin}/sitemap.xml`), "robots.txt references the sitemap");
const sm = await get("/sitemap.xml");
const smText = await sm.text();
check(sm.status === 200 && /<urlset/.test(smText), "sitemap.xml is served as XML");
const locs = [...smText.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
check(locs.length === Object.keys(pages).length && locs.every((l) => l.startsWith(expectOrigin + "/") || l === expectOrigin + "/"), `sitemap lists ${Object.keys(pages).length} URLs on ${expectOrigin}`, `${locs.length} urls`);

const failed = results.filter((r) => !r.ok);
for (const r of results) console.log(`${r.ok ? "PASS" : "FAIL"}  ${r.label}${r.ok || !r.detail ? "" : `  [${r.detail}]`}`);
console.log(`\n${results.length - failed.length}/${results.length} checks passed against ${base}`);
process.exit(failed.length ? 1 : 0);
