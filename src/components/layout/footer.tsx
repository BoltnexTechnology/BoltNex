import { SITE } from "../../content/site";
import { getPublishedProducts } from "../../content/products";
import { AppLink } from "../ui/app-link";
import { Container } from "../ui/section";
import { CascadeMark } from "../brand/motif";

const COMPANY_LINKS = [
  { label: "About", to: "/about" },
  { label: "Innovation", to: "/innovation" },
  { label: "Contact", to: "/contact" },
  { label: "Careers", to: "/careers" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Terms of Use", to: "/terms-of-use" },
];

function SocialIcon({ label }: { label: string }) {
  if (label === "X") {
    return (
      <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden="true" focusable="false">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

const linkClass = "text-slate transition-colors hover:text-brand";
const headingClass = "mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink";

export default function Footer() {
  const products = getPublishedProducts();

  return (
    <footer className="border-t border-line bg-mist">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr]">
          <div>
            <img src="/logo.svg" alt={SITE.name} width={160} height={47} className="h-9 w-auto" />
            <p className="mt-5 max-w-xs font-display text-lg font-semibold leading-snug tracking-tight">
              {SITE.tagline}
            </p>
            <ul className="mt-6 flex gap-3">
              {SITE.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex size-10 items-center justify-center rounded-[var(--radius-control)] border border-line bg-paper text-ink transition-colors hover:border-brand hover:text-brand"
                  >
                    <SocialIcon label={s.label} />
                    <span className="sr-only">
                      {SITE.name} on {s.label} (opens in a new tab)
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Products">
            <h2 className={headingClass}>Products</h2>
            <ul className="space-y-3 text-[0.9375rem]">
              {products.map((p) => (
                <li key={p.slug}>
                  <AppLink to={`/products/${p.slug}`} className={linkClass}>
                    {p.name}
                  </AppLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h2 className={headingClass}>Company</h2>
            <ul className="space-y-3 text-[0.9375rem]">
              {COMPANY_LINKS.map((l) => (
                <li key={l.to}>
                  <AppLink to={l.to} className={linkClass}>
                    {l.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={headingClass}>Contact</h2>
            <ul className="space-y-3 text-[0.9375rem]">
              <li>
                <a href={`mailto:${SITE.email}`} className={linkClass}>
                  {SITE.email}
                </a>
              </li>
              <li>
                <a href={SITE.phoneHref} className={linkClass}>
                  {SITE.phone}
                </a>
              </li>
              <li className="text-slate">{SITE.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-line pt-8 text-sm text-slate md:flex-row md:items-start md:justify-between">
          <div className="max-w-xl space-y-2">
            <p className="flex items-center gap-2.5">
              <CascadeMark className="h-4 w-auto text-brand" />
              <span>
                &copy; <span suppressHydrationWarning>{new Date().getFullYear()}</span> {SITE.legalName}. All rights
                reserved.
              </span>
            </p>
            <p>
              {SITE.legalName} is a company registered in {SITE.company.jurisdiction}. Company No.{" "}
              {SITE.company.number}. Registered office: {SITE.company.registeredOffice}. ICO
              registration: {SITE.company.icoRegistration}.
            </p>
          </div>
          <ul className="flex gap-6">
            {LEGAL_LINKS.map((l) => (
              <li key={l.to}>
                <AppLink to={l.to} className={linkClass}>
                  {l.label}
                </AppLink>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
