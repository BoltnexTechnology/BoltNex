// Serves dist/ the way Vercel will: cleanUrls, prerendered .html files, the
// vercel.json redirects, and a real 404 status with 404.html. For local
// verification only. Usage: node scripts/serve-dist.mjs [port]
// Pass AXE=1 to inject axe-core into pages for accessibility audits.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const dist = path.join(root, "dist");
const port = Number(process.argv[2] ?? 4180);
const config = JSON.parse(fs.readFileSync(path.join(root, "vercel.json"), "utf8"));
const redirects = new Map((config.redirects ?? []).map((r) => [r.source, r]));

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

const isFile = (p) => fs.existsSync(p) && fs.statSync(p).isFile();

function send(res, status, file, extra = {}) {
  let body = fs.readFileSync(file);
  const type = types[path.extname(file)] ?? "application/octet-stream";
  if (process.env.AXE && type.startsWith("text/html")) {
    body = Buffer.from(body.toString().replace("</body>", '<script src="/__axe.js"></script></body>'));
  }
  res.writeHead(status, { "content-type": type, "cache-control": "no-cache", ...extra });
  res.end(body);
}

http
  .createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");
    let pathname = decodeURIComponent(url.pathname);

    if (process.env.AXE && pathname === "/__axe.js") {
      return send(res, 200, path.join(root, "node_modules/axe-core/axe.min.js"));
    }
    const redirect = redirects.get(pathname);
    if (redirect) {
      res.writeHead(redirect.permanent ? 308 : 307, { location: redirect.destination + url.search });
      return res.end();
    }
    // cleanUrls: /about.html -> /about
    if (pathname.endsWith(".html") && pathname !== "/404.html") {
      const clean = pathname.replace(/\.html$/, "").replace(/\/index$/, "") || "/";
      res.writeHead(308, { location: clean + url.search });
      return res.end();
    }
    if (pathname.length > 1 && pathname.endsWith("/")) {
      res.writeHead(308, { location: pathname.replace(/\/+$/, "") + url.search });
      return res.end();
    }

    const base = path.join(dist, pathname);
    if (!base.startsWith(dist)) return send(res, 404, path.join(dist, "404.html"));
    const candidates = [base, `${base}.html`, path.join(base, "index.html")];
    const hit = candidates.find((c) => isFile(c) && !c.endsWith("/404.html"));
    if (hit && pathname !== "/404") return send(res, 200, hit);
    return send(res, 404, path.join(dist, "404.html"));
  })
  .listen(port, "127.0.0.1", () => console.log(`serving dist on http://127.0.0.1:${port}`));
