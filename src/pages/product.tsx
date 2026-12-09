import { ArrowUpRight } from "lucide-react";
import {
  getLifecycleLabel,
  getNotices,
  getOverview,
  getProduct,
  getPublishedProducts,
  resolveCta,
  type Product,
  type ResolvedCta,
} from "../content/products";
import { CascadeMark } from "../components/brand/motif";
import { ProductVisual } from "../components/product/product-visual";
import { ScreenshotFrame } from "../components/product/screenshot-frame";
import { ItemGrid } from "../components/ui/blocks";
import { AppLink } from "../components/ui/app-link";
import { LinkButton } from "../components/ui/link-button";
import { Reveal } from "../components/ui/reveal";
import { Container, Section, SectionHeading } from "../components/ui/section";
import { StatusChip } from "../components/ui/status-chip";
import NotFound from "./not-found";

function CtaButton({ cta, variant }: { cta: ResolvedCta; variant: "primary" | "secondary" }) {
  return cta.external && cta.href && cta.host ? (
    <LinkButton href={cta.href} host={cta.host} variant={variant}>
      {cta.label}
    </LinkButton>
  ) : (
    <LinkButton to={cta.to ?? "/contact"} variant={variant}>
      {cta.label}
    </LinkButton>
  );
}

function ProductPageContent({ product }: { product: Product }) {
  const status = getLifecycleLabel(product);
  const notices = getNotices(product);
  const primary = resolveCta(product, product.ctas.primary);
  const secondary = resolveCta(product, product.ctas.secondary);
  const external = [primary, secondary].filter((c): c is ResolvedCta => Boolean(c?.external));
  const others = getPublishedProducts().filter((p) => p.slug !== product.slug);
  const shots = product.screenshots ?? [];

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-mist">
        <Container className="py-14 md:py-20">
          <nav aria-label="Breadcrumb" className="mb-10 text-sm text-slate">
            <ol className="flex items-center gap-2">
              <li>
                <AppLink to="/#products" className="hover:text-brand">
                  Products
                </AppLink>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-medium text-ink">
                {product.name}
              </li>
            </ol>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div>
              <p className="mb-5 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                <CascadeMark className="h-4 w-auto shrink-0" />
                {product.category}
              </p>
              <h1 className="text-display">{product.name}</h1>
              <p className="mt-4 font-display text-2xl font-semibold leading-snug tracking-tight md:text-3xl">
                {product.headline}
              </p>
              <p className="mt-6 max-w-xl text-lg text-slate">{product.summary}</p>

              {status && (
                <div className="mt-6">
                  <StatusChip label={status} />
                </div>
              )}

              {(primary || secondary) && (
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  {primary && <CtaButton cta={primary} variant="primary" />}
                  {secondary && <CtaButton cta={secondary} variant="secondary" />}
                </div>
              )}

              {external.length > 0 && (
                <p className="mt-4 flex max-w-xl items-start gap-2 text-sm text-slate">
                  <ArrowUpRight className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  <span>
                    You will leave the Boltnex website. {product.name} links open{" "}
                    {[...new Set(external.map((c) => c.host))].join(" and ")} in a new tab.
                  </span>
                </p>
              )}
            </div>

            <div className="overflow-hidden rounded-[var(--radius-card)]">
              {shots[0] ? (
                <ScreenshotFrame image={shots[0]} eager sizes="(min-width: 1024px) 45vw, 100vw" />
              ) : (
                <div className="surface-ink">
                  <ProductVisual product={product} index={product.order - 1} decorative />
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      <Section aria-labelledby="overview-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHeading id="overview-title" eyebrow="Overview" title={`What ${product.name} does`} />
          <Reveal className="space-y-5 text-lg text-slate">
            {getOverview(product).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </div>
      </Section>

      <Section tone="mist" aria-labelledby="capabilities-title">
        <SectionHeading id="capabilities-title" eyebrow="Capabilities" title={`What you can do with ${product.name}`} />
        <div className="mt-14">
          <ItemGrid items={product.capabilities} columns={3} />
        </div>
      </Section>

      {product.audiences && (
        <Section aria-labelledby="audiences-title">
          <SectionHeading id="audiences-title" eyebrow="Two sides, one platform" title="Built for businesses and for their customers" />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {product.audiences.map((a, i) => (
              <Reveal key={a.label} delay={i * 100} className="rounded-[var(--radius-card)] border border-line p-8">
                <h3 className="text-2xl">{a.label}</h3>
                <ul className="mt-6 space-y-3 text-slate">
                  {a.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <CascadeMark className="mt-1.5 h-3.5 w-auto shrink-0 text-brand" />
                      {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {product.industries && (
        <Section tone="mist" aria-labelledby="industries-title">
          <SectionHeading
            id="industries-title"
            eyebrow="Industries"
            title="Designed for many kinds of business"
            description={`${product.name} is not limited to a single industry. It is designed for businesses that manage queues and appointments, including:`}
          />
          <Reveal as="ul" className="mt-10 flex flex-wrap gap-3">
            {product.industries.map((industry) => (
              <li key={industry} className="rounded-[var(--radius-control)] border border-line bg-paper px-4 py-2.5 text-[0.9375rem]">
                {industry}
              </li>
            ))}
          </Reveal>
        </Section>
      )}

      {shots.length > 1 && (
        <Section aria-labelledby="screens-title">
          <SectionHeading id="screens-title" eyebrow="In the product" title={`${product.name} screens`} />
          <ul className="mt-14 grid gap-6 md:grid-cols-2">
            {shots.slice(1).map((image) => (
              <li key={image.src}>
                <ScreenshotFrame image={image} sizes="(min-width: 768px) 50vw, 100vw" />
              </li>
            ))}
          </ul>
        </Section>
      )}

      {notices && (
        <Section aria-labelledby="notices-title">
          <h2 id="notices-title" className="sr-only">
            Important information about {product.name}
          </h2>
          <div role="note" className="max-w-3xl space-y-4 rounded-[var(--radius-card)] border border-line bg-mist p-8 text-slate">
            {notices.map((n) => (
              <p key={n}>{n}</p>
            ))}
          </div>
        </Section>
      )}

      <Section tone="ink" aria-labelledby="next-title">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <SectionHeading
            id="next-title"
            tone="ink"
            title={`Questions about ${product.name}?`}
            description="We are happy to talk, whether you are a business, a potential partner or an individual."
          />
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <LinkButton to={`/contact?enquiry=${product.slug}`} variant="onInk">
              Get in touch
            </LinkButton>
            {others.map((o) => (
              <LinkButton key={o.slug} to={`/products/${o.slug}`} variant="outlineOnInk">
                Discover {o.name}
              </LinkButton>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}

export default function ProductPage({ slug }: { slug: string }) {
  const product = getProduct(slug);
  return product ? <ProductPageContent product={product} /> : <NotFound />;
}
