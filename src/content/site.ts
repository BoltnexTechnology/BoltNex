/**
 * Verified company facts and shared site configuration.
 * Everything here has been confirmed by the founder; do not add unverified claims.
 */
export const SITE = {
  name: "Boltnex Technology",
  legalName: "Boltnex Technology Ltd",
  tagline: "Building technology for a better everyday.",
  description:
    "Boltnex Technology is a UK-based technology company building intelligent digital products that simplify everyday experiences, empower businesses and solve real-world challenges.",
  /** Canonical origin used for canonical URLs, the sitemap and Open Graph. */
  url: (import.meta.env?.VITE_SITE_URL as string | undefined) ?? "https://boltnex.com",
  email: "support@boltnex.com",
  phone: "+44 7881 162899",
  phoneHref: "tel:+447881162899",
  location: "London, United Kingdom",
  company: {
    number: "16945866",
    jurisdiction: "England and Wales",
    registeredOffice: "7 Park Road, London, United Kingdom, SE25 6LA",
    /** Information Commissioner's Office data protection registration number. */
    icoRegistration: "ZC159922",
  },
  social: [
    { label: "Instagram", href: "https://www.instagram.com/boltnextechnology/" },
    { label: "X", href: "https://x.com/boltnex1877" },
  ],
  ogImage: "/og-image.png",
  ogImageAlt: "Boltnex Technology. Building technology for a better everyday.",
} as const;

export interface NavItem {
  label: string;
  to: string;
  /** Path prefix used to mark the item as current. */
  matchPrefix?: string;
}

export const NAV: NavItem[] = [
  { label: "Products", to: "/#products", matchPrefix: "/products" },
  { label: "About", to: "/about" },
  { label: "Innovation", to: "/innovation" },
  { label: "Contact", to: "/contact" },
];
