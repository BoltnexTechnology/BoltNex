/**
 * Product portfolio configuration.
 *
 * Every product surface on the site (homepage portfolio, hero tiles, product
 * pages, footer links, sitemap, structured data) is generated from this file.
 * Adding an approved product means adding one entry here, plus optional assets.
 *
 * Rules enforced by tests (src/__tests__/products.test.ts):
 *  - external URLs must be https and flagged as verified before they are shown
 *  - a lifecycle status is only shown when it has been verified
 *  - website availability is tracked separately from application lifecycle
 */

/** Application lifecycle. This is NOT the same thing as website availability. */
export type ProductLifecycle =
  | "in-development"
  | "preparing-private-beta"
  | "private-beta"
  | "early-access"
  | "public-beta"
  | "available";

export const LIFECYCLE_LABEL: Record<ProductLifecycle, string> = {
  "in-development": "In development",
  "preparing-private-beta": "Preparing for private beta",
  "private-beta": "Private beta",
  "early-access": "Early access",
  "public-beta": "Public beta",
  available: "Available",
};

export interface ProductImage {
  src: string;
  alt: string;
  /** Intrinsic size; drives the responsive aspect ratio and prevents layout shift. */
  width: number;
  height: number;
}

/** A destination that may only be shown once it has been verified. */
export interface VerifiedLink {
  url: string;
  verified: boolean;
  /** ISO date the destination was last checked. */
  verifiedOn?: string;
}

/**
 * A call to action. `kind` is resolved against the product config so that an
 * unverified or missing destination simply never renders.
 */
export type ProductCta =
  | { kind: "page"; label: string }
  | { kind: "website"; label: string }
  | { kind: "waitlist"; label: string }
  | { kind: "enquiry"; label: string };

/** Copy that depends on the application's lifecycle status. */
export interface StatusCopy {
  /** Replaces the product's overview paragraphs. */
  overview?: string[];
  /** Replaces the product's notices. */
  notices?: string[];
  /** Replaces the meta description. */
  seoDescription?: string;
}

export interface Product {
  slug: string;
  name: string;
  /** Lower numbers appear first. */
  order: number;
  /** Only published products appear anywhere on the site. */
  published: boolean;

  category: string;
  headline: string;
  summary: string;
  /** Longer copy for the product page. */
  overview: string[];

  /** Application lifecycle; only displayed when `verified` is true. */
  lifecycle: { status: ProductLifecycle; verified: boolean };
  /**
   * Optional wording that follows the lifecycle status, so changing
   * `lifecycle.status` also updates the overview, notices and meta description.
   * Statuses without an entry fall back to the base copy.
   */
  statusCopy?: Partial<Record<ProductLifecycle, StatusCopy>>;
  /** The product's own website (availability of the site, not of the app). */
  website: VerifiedLink | null;
  /** An existing, functional public waitlist destination, if one is approved. */
  waitlist: VerifiedLink | null;

  /** Short list shown on the homepage card. */
  highlights: string[];
  /** Full capability list for the product page. */
  capabilities: { title: string; description: string }[];
  audiences?: { label: string; points: string[] }[];
  industries?: string[];
  /** Plain-language notices shown on the product page. */
  notices?: string[];

  /** Official assets. Leave undefined until the founder provides them. */
  logo?: ProductImage;
  screenshots?: ProductImage[];
  /** Official brand colour. Falls back to the Boltnex design system. */
  accent?: { onLight: string; onInk: string };

  ctas: {
    card: ProductCta;
    primary: ProductCta;
    secondary?: ProductCta;
  };

  seo: {
    title: string;
    description: string;
    /** schema.org applicationCategory */
    applicationCategory: string;
  };
}

export const products: Product[] = [
  {
    slug: "bqueue",
    name: "BQueue",
    order: 1,
    published: true,
    category: "Intelligent customer flow and local service discovery",
    headline: "Making waiting a better experience.",
    summary:
      "BQueue helps businesses manage customer flow, reduce waiting uncertainty and improve service experiences. Customers can discover local businesses, explore available services, join supported queues remotely and manage appointments.",
    overview: [
      "BQueue brings the two sides of a service experience together. Businesses get a clearer way to run queues, appointments and customer flow. Customers get a clearer way to find a local business, see what it offers and avoid waiting without knowing what is happening.",
      "It is designed for many kinds of business that manage queues and appointments, not a single industry.",
    ],
    // Founder confirmed (Phase D) that BQueue's public status is "Available".
    lifecycle: { status: "available", verified: true },
    website: { url: "https://bqueue.com", verified: true, verifiedOn: "2026-12-08" },
    waitlist: null,
    highlights: [
      "Queue and customer flow management",
      "Appointment management",
      "Local business and service discovery",
    ],
    capabilities: [
      {
        title: "Queue management",
        description: "Run walk-in queues with a clear, shared view of who is waiting.",
      },
      {
        title: "Customer flow management",
        description: "Keep service moving and reduce uncertainty during busy periods.",
      },
      {
        title: "Appointment management",
        description: "Handle appointments alongside queues in one place.",
      },
      {
        title: "Service visibility",
        description: "Let customers see what a business offers before they arrive.",
      },
      {
        title: "Local business discovery",
        description: "Customers can find nearby businesses and explore their services.",
      },
      {
        title: "Remote queue joining",
        description: "Join supported queues from anywhere, where a business offers it.",
      },
    ],
    audiences: [
      {
        label: "For businesses",
        points: [
          "Queue management",
          "Customer flow management",
          "Appointment management",
          "Service visibility",
          "Improved customer experiences",
        ],
      },
      {
        label: "For customers",
        points: [
          "Local business discovery",
          "Service discovery",
          "Remote queue joining where supported",
          "Appointment management",
          "Reduced waiting uncertainty",
        ],
      },
    ],
    industries: [
      "Barbers and salons",
      "Beauty and wellness businesses",
      "Hospitality",
      "Clinics",
      "Retail and customer service environments",
      "Other businesses managing queues and appointments",
    ],
    ctas: {
      card: { kind: "page", label: "Explore BQueue" },
      primary: { kind: "website", label: "Visit BQueue" },
      secondary: { kind: "enquiry", label: "Ask us about BQueue" },
    },
    seo: {
      title: "BQueue",
      description:
        "BQueue is an intelligent customer flow, queue management, appointment and local service discovery platform from Boltnex Technology, built for many kinds of business.",
      applicationCategory: "BusinessApplication",
    },
  },
  {
    slug: "bnutri",
    name: "BNutri",
    order: 2,
    published: true,
    category: "AI-powered nutrition and meal planning",
    headline: "Making everyday nutrition simpler.",
    summary:
      "BNutri helps people simplify meal planning through personalised meal recommendations based on their preferences, lifestyle and nutritional goals.",
    overview: [
      "Deciding what to eat, week after week, takes more thought than it should. BNutri is designed to take that effort out of everyday meal planning by suggesting meals that fit your preferences, your lifestyle and your goals.",
      "BNutri has been developed and is going through release verification ahead of its first controlled private beta.",
    ],
    // The final public status ("Preparing for private beta" or "Early access") is
    // awaiting founder confirmation. Change this one value to switch; the
    // overview, notices and meta description follow via `statusCopy`.
    lifecycle: { status: "preparing-private-beta", verified: true },
    statusCopy: {
      "early-access": {
        overview: [
          "Deciding what to eat, week after week, takes more thought than it should. BNutri is designed to take that effort out of everyday meal planning by suggesting meals that fit your preferences, your lifestyle and your goals.",
          "BNutri is currently in early access. It is not yet generally available.",
        ],
        notices: [
          "BNutri is currently in early access and is not yet generally available. See the BNutri website for the current early access options.",
          "BNutri provides general nutrition information and meal suggestions. It is not medical advice and does not replace advice from a healthcare professional.",
        ],
        seoDescription:
          "BNutri is an AI-powered nutrition and meal planning application from Boltnex Technology, currently in early access.",
      },
    },
    website: { url: "https://bnutri.app", verified: true, verifiedOn: "2026-12-08" },
    // bnutri.app/#join is BNutri's own first-party waitlist (POST /api/waitlist).
    // The destination exists; a real submission has not been exercised.
    waitlist: { url: "https://bnutri.app/#join", verified: true, verifiedOn: "2026-12-08" },
    highlights: [
      "Personalised meal planning",
      "Dietary preference configuration",
      "Recipe recommendations and shopping lists",
    ],
    capabilities: [
      {
        title: "Personalised meal planning",
        description: "Meal recommendations shaped by your preferences, lifestyle and goals.",
      },
      {
        title: "Dietary preference configuration",
        description: "Tell BNutri how you like to eat and have plans reflect it.",
      },
      {
        title: "Nutritional insights",
        description: "General information to help you understand what you are eating.",
      },
      {
        title: "Recipe recommendations",
        description: "Recipe ideas that fit into your plan.",
      },
      {
        title: "Shopping lists",
        description: "Turn a meal plan into a shopping list.",
      },
    ],
    notices: [
      "BNutri is preparing for a controlled private beta. It is not yet publicly available and is not currently accepting private beta participants through this website.",
      "BNutri provides general nutrition information and meal suggestions. It is not medical advice and does not replace advice from a healthcare professional.",
    ],
    ctas: {
      card: { kind: "page", label: "Discover BNutri" },
      primary: { kind: "website", label: "Visit BNutri" },
      secondary: { kind: "waitlist", label: "Join the waitlist" },
    },
    seo: {
      title: "BNutri",
      description:
        "BNutri is an AI-powered nutrition and meal planning application from Boltnex Technology, preparing for a controlled private beta.",
      applicationCategory: "LifestyleApplication",
    },
  },
];

/** Products that may be shown publicly, in display order. */
export function getPublishedProducts(): Product[] {
  return products.filter((p) => p.published).sort((a, b) => a.order - b.order);
}

export function getProduct(slug: string): Product | undefined {
  return getPublishedProducts().find((p) => p.slug === slug);
}

function statusCopyFor(product: Product): StatusCopy | undefined {
  return product.lifecycle.verified ? product.statusCopy?.[product.lifecycle.status] : undefined;
}

export function getOverview(product: Product): string[] {
  return statusCopyFor(product)?.overview ?? product.overview;
}

export function getNotices(product: Product): string[] | undefined {
  return statusCopyFor(product)?.notices ?? product.notices;
}

export function getSeoDescription(product: Product): string {
  return statusCopyFor(product)?.seoDescription ?? product.seo.description;
}

/** The lifecycle label, or null when the status has not been verified. */
export function getLifecycleLabel(product: Product): string | null {
  return product.lifecycle.verified ? LIFECYCLE_LABEL[product.lifecycle.status] : null;
}

export interface ResolvedCta {
  label: string;
  /** Internal destination. */
  to?: string;
  /** External destination (https). */
  href?: string;
  external: boolean;
  /** Hostname shown to explain where an external link leads. */
  host?: string;
}

function hostOf(url: string): string {
  return new URL(url).host;
}

/**
 * Turn a CTA descriptor into a concrete link. Returns null when the destination
 * is missing or unverified, so the button is never rendered.
 */
export function resolveCta(product: Product, cta: ProductCta | undefined): ResolvedCta | null {
  if (!cta) return null;
  switch (cta.kind) {
    case "page":
      return { label: cta.label, to: `/products/${product.slug}`, external: false };
    case "enquiry":
      return { label: cta.label, to: `/contact?enquiry=${product.slug}`, external: false };
    case "website":
      return product.website?.verified
        ? { label: cta.label, href: product.website.url, external: true, host: hostOf(product.website.url) }
        : null;
    case "waitlist":
      return product.waitlist?.verified
        ? { label: cta.label, href: product.waitlist.url, external: true, host: hostOf(product.waitlist.url) }
        : null;
  }
}
