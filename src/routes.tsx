import type { ComponentType } from "react";
import { createRoute } from "./lib/lazy-route";
import { SITE } from "./content/site";
import { getPublishedProducts, getSeoDescription } from "./content/products";
import { organizationLd, productLd, websiteLd, type PageSeo } from "./lib/seo";

/* eslint-disable @typescript-eslint/no-explicit-any */
export interface AppRoute {
  path: string;
  seo: PageSeo;
  page: { preload: () => Promise<unknown>; Component: ComponentType<any> };
  props?: Record<string, string>;
  indexable: boolean;
}
/* eslint-enable @typescript-eslint/no-explicit-any */

const suffix = ` | ${SITE.name}`;

const home = createRoute(() => import("./pages/home"));
const product = createRoute(() => import("./pages/product"));
const about = createRoute(() => import("./pages/about"));
const innovation = createRoute(() => import("./pages/innovation"));
const contact = createRoute(() => import("./pages/contact"));
const careers = createRoute(() => import("./pages/careers"));
const privacy = createRoute(() => import("./pages/privacy-policy"));
const terms = createRoute(() => import("./pages/terms-of-use"));
const notFound = createRoute(() => import("./pages/not-found"));

const staticRoutes: AppRoute[] = [
  {
    path: "/",
    page: home,
    indexable: true,
    seo: {
      path: "/",
      title: `${SITE.name} | Intelligent Digital Products`,
      description: SITE.description,
      jsonLd: [organizationLd(), websiteLd()],
    },
  },
  {
    path: "/about",
    page: about,
    indexable: true,
    seo: {
      path: "/about",
      title: `About${suffix}`,
      description:
        "Boltnex Technology is an independent, UK-based technology company building and operating its own digital products. Read our mission, vision and approach.",
      jsonLd: [organizationLd()],
    },
  },
  {
    path: "/innovation",
    page: innovation,
    indexable: true,
    seo: {
      path: "/innovation",
      title: `Innovation and engineering${suffix}`,
      description:
        "The engineering principles and capabilities behind Boltnex products: applied AI, intelligent automation, scalable architecture, human-centred design, security and privacy by design.",
    },
  },
  {
    path: "/contact",
    page: contact,
    indexable: true,
    seo: {
      path: "/contact",
      title: `Contact${suffix}`,
      description:
        "Get in touch with Boltnex Technology about partnerships, our products or anything else. We welcome conversations with businesses and individuals.",
    },
  },
  {
    path: "/careers",
    page: careers,
    indexable: true,
    seo: {
      path: "/careers",
      title: `Careers${suffix}`,
      description:
        "Boltnex Technology has no open roles right now. Find out how we work and how to introduce yourself.",
    },
  },
  {
    path: "/privacy-policy",
    page: privacy,
    indexable: true,
    seo: {
      path: "/privacy-policy",
      title: `Privacy Policy${suffix}`,
      description: "How Boltnex Technology Ltd handles personal information sent through this website.",
    },
  },
  {
    path: "/terms-of-use",
    page: terms,
    indexable: true,
    seo: {
      path: "/terms-of-use",
      title: `Terms of Website Use${suffix}`,
      description: "The terms that apply to your use of the Boltnex Technology website.",
    },
  },
];

const productRoutes: AppRoute[] = getPublishedProducts().map((p) => ({
  path: `/products/${p.slug}`,
  page: product,
  props: { slug: p.slug },
  indexable: true,
  seo: {
    path: `/products/${p.slug}`,
    title: `${p.seo.title}${suffix}`,
    description: getSeoDescription(p),
    jsonLd: [productLd(p)],
  },
}));

export const routes: AppRoute[] = [...staticRoutes, ...productRoutes];

export const notFoundRoute: AppRoute = {
  path: "/404",
  page: notFound,
  indexable: false,
  seo: {
    path: "/404",
    title: `Page not found${suffix}`,
    description: "The page you were looking for could not be found.",
    noindex: true,
  },
};

/**
 * Legacy URLs that now redirect permanently. Mirrored in vercel.json, which is
 * what actually serves the 301s; a test keeps the two in sync.
 */
export const LEGACY_REDIRECTS: Record<string, string> = {
  "/aboutUs": "/about",
  "/aboutus": "/about",
  "/contactUs": "/contact",
  "/contactus": "/contact",
  "/bqueue": "/products/bqueue",
};

export function normalisePath(input: string): string {
  const path = input.split("#")[0].split("?")[0];
  return path.length > 1 ? path.replace(/\/+$/, "") : path || "/";
}

export function findRoute(input: string): AppRoute | undefined {
  const path = normalisePath(input);
  return routes.find((r) => r.path === path);
}

/** Warm a route's chunk (called on hover/focus of links). */
export function preloadRoute(input: string): void {
  const route = findRoute(input);
  if (route) void route.page.preload();
}
