# Boltnex Technology website

Corporate website for Boltnex Technology Ltd: a product-led technology company
building and operating its own digital products.

Stack: Vite 7, React 19, TypeScript, Tailwind CSS v4, React Router 7. Deployed to
Vercel as static files. Pages are prerendered at build time, so crawlers and link
previews receive real HTML.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Type-check, build the client and server entry, then prerender every route into `dist/` |
| `npm run lint` | ESLint |
| `npm test` | Vitest smoke, configuration and SEO tests |
| `npm run check:dist` | Verifies the built output as a crawler sees it (raw HTML, metadata, structured data, internal links, sitemap, redirects). Add `-- --external` to also fetch every external URL |
| `npm run check:deployed -- <url>` | Black-box check of a deployed preview or production site over HTTP (routes, titles, canonicals, 308 redirects, real 404, sitemap, robots). Sends no form data |
| `node scripts/serve-dist.mjs [port]` | Serves `dist/` the way Vercel will: clean URLs, real 404 status, 308 redirects |

## Structure

```
src/
  content/site.ts        Verified company facts, navigation
  content/products.ts    The product portfolio (single source of truth)
  routes.tsx             Route table: path, SEO, lazy page, legacy redirects
  pages/                 One file per page (code-split per route)
  components/            layout/, product/, ui/, brand/ (motif), contact/
  lib/                   SEO tags, lazy routes, contact validation, mailto
  entry-server.tsx       Build-time rendering, sitemap and robots
scripts/                 prerender, dist checker, local static server
vercel.json              Clean URLs and permanent redirects (no SPA catch-all)
```

## Adding or updating a product

Everything product-related (homepage portfolio, hero tiles, product pages, footer
links, sitemap, structured data, contact topics) is generated from
`src/content/products.ts`. To add an approved product, add one entry.

- **Lifecycle** (`in-development`, `preparing-private-beta`, `private-beta`,
  `public-beta`, `available`) is separate from **website availability**
  (`website`). A product can have a live site while its app is still in development.
- Statuses and external URLs are only shown when `verified: true`. CTAs that point
  at an unverified destination are dropped automatically.
- Official assets are optional: `logo`, `screenshots` (with intrinsic width and
  height so the frame keeps its aspect ratio), and `accent` (`onLight` / `onInk`).
  Without them the product has a refined typographic presentation.
- Do not add unannounced products. `published: false` keeps an entry off the site.

## Design system

Tokens live in `src/index.css` (`@theme`): Ink `#0b1020`, Paper `#ffffff`, Mist
`#f5f7fb`, Slate `#4a5168`, Line `#e3e7f0`, Boltnex Blue `#3461ff`, Blue-deep
`#1f3fc7`. Headings use Schibsted Grotesk and body text uses Instrument Sans, both
self-hosted via `@fontsource-variable`.

The brand motif is the three offset unit squares beside the "B" in `logo.svg`
(`components/brand/motif.tsx`). Use it sparingly as a marker or quiet background.

Motion is CSS only, uses transform and opacity, respects `prefers-reduced-motion`,
and content is visible without JavaScript.

## Deployment notes

- The canonical origin defaults to `https://boltnex.com`. Set `VITE_SITE_URL` at
  build time if the primary domain differs; canonical URLs, Open Graph, the sitemap
  and structured data all follow it.
- Real 301/308 redirects and the 404 status come from the static output plus
  `vercel.json`. Do not add a catch-all rewrite to `index.html`.
