// Build-time prerender: renders every route to static HTML so crawlers, link
// previews and first paint all get real content and metadata. Runs after
// `vite build` (client) and `vite build --ssr` (server entry). No extra
// infrastructure: the output is plain files in dist/.
import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const dist = path.join(root, "dist");
const ssrEntry = path.join(root, "dist-ssr", "entry-server.js");

const server = await import(pathToFileURL(ssrEntry).href);
const template = await fs.readFile(path.join(dist, "index.html"), "utf8");
if (!template.includes("<!--app-head-->") || !template.includes("<!--app-html-->")) {
  throw new Error("dist/index.html is missing the prerender placeholders.");
}

// Preload the two Latin variable fonts so text paints in the right face first.
const assets = await fs.readdir(path.join(dist, "assets"));
const fontPreloads = assets
  .filter((f) => /^(schibsted-grotesk|instrument-sans)-latin-wght-normal-.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" as="font" type="font/woff2" href="/assets/${f}" crossorigin />`)
  .join("\n    ");

async function write(file, contents) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, contents);
}

// With `cleanUrls`, Vercel serves /about from about.html and / from index.html.
function fileFor(routePath) {
  if (routePath === "/") return path.join(dist, "index.html");
  return path.join(dist, `${routePath.slice(1)}.html`);
}

const targets = [...server.prerenderPaths, server.notFoundPath];
for (const routePath of targets) {
  const { html, head } = await server.render(routePath);
  const page = template
    .replace("<!--app-head-->", `${head}\n    ${fontPreloads}`)
    .replace("<!--app-html-->", html);
  const out = routePath === server.notFoundPath ? path.join(dist, "404.html") : fileFor(routePath);
  await write(out, page);
  console.log(`prerendered ${routePath.padEnd(18)} -> ${path.relative(root, out)}`);
}

await write(path.join(dist, "sitemap.xml"), server.sitemapXml());
await write(path.join(dist, "robots.txt"), server.robotsTxt());
console.log("wrote sitemap.xml and robots.txt");
