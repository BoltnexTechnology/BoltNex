import { getPublishedProducts } from "../content/products";
import { CascadeField, CascadeMark } from "../components/brand/motif";
import { HeroPortfolio } from "../components/product/hero-portfolio";
import { ProductCard } from "../components/product/product-card";
import { ItemGrid } from "../components/ui/blocks";
import { LinkButton } from "../components/ui/link-button";
import { Reveal } from "../components/ui/reveal";
import { Container, Section, SectionHeading } from "../components/ui/section";

const PRINCIPLES = [
  {
    title: "Innovation",
    description: "We explore better ways to solve everyday challenges through intelligent technology.",
  },
  {
    title: "Human-centred design",
    description: "We build products around the needs and experiences of the people using them.",
  },
  {
    title: "Engineering excellence",
    description: "We focus on reliable, scalable and maintainable technology.",
  },
  {
    title: "Meaningful impact",
    description: "We prioritise solutions that deliver practical value in the real world.",
  },
];

export default function Home() {
  const products = getPublishedProducts();

  return (
    <>
      <section aria-labelledby="hero-title" className="relative overflow-hidden bg-paper">
        <Container className="grid items-center gap-14 py-16 md:py-24 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:py-28">
          <div>
            <p className="mb-6 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand">
              <CascadeMark className="h-4 w-auto" />
              Innovation with purpose
            </p>
            <h1 id="hero-title" className="text-display">
              Building technology for a better everyday.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-slate md:text-xl">
              We build intelligent digital products that simplify everyday experiences, empower businesses and solve{" "}
              <span className="whitespace-nowrap">real-world</span> challenges.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <LinkButton to="/#products">Explore our products</LinkButton>
              <LinkButton to="/about" variant="secondary">
                Discover our vision
              </LinkButton>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <HeroPortfolio />
          </div>
        </Container>
      </section>

      <Section id="products" tone="ink" aria-labelledby="portfolio-title">
        <div className="relative">
          <CascadeField
            filledClassName="text-brand"
            className="pointer-events-none absolute right-0 top-0 hidden h-64 w-auto text-white/15 xl:block"
          />
          <SectionHeading
            id="portfolio-title"
            tone="ink"
            eyebrow="Our products"
            title="Different challenges. One ambition."
            description="We build technology that makes everyday experiences simpler, smarter and more connected."
          />
          <p className="mt-6 flex max-w-2xl items-start gap-3 text-[0.9375rem] text-white/85">
            <CascadeMark className="mt-1.5 h-3.5 w-auto shrink-0 text-brand-soft" />
            Every Boltnex product starts with a real, everyday problem, and is built, owned and operated by us.
          </p>
          <ul className="mt-14 grid gap-6 lg:grid-cols-2">
            {products.map((product, i) => (
              <Reveal as="li" key={product.slug} delay={i * 100} className="h-full">
                <ProductCard product={product} index={i} />
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      <Section aria-labelledby="principles-title">
        <SectionHeading id="principles-title" eyebrow="What drives us" title="Technology with purpose." />
        <div className="mt-14">
          <ItemGrid items={PRINCIPLES} marker />
        </div>
      </Section>

      <Section tone="mist" aria-labelledby="intro-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <SectionHeading id="intro-title" eyebrow="About Boltnex" title="Building beyond boundaries." />
          <Reveal className="space-y-5 text-lg text-slate">
            <p>
              Boltnex Technology is an independent technology company focused on creating digital products that address{" "}
              <span className="whitespace-nowrap">real-world</span> needs.
            </p>
            <p>
              Our ambition is to build a diverse portfolio of intelligent solutions that improve how people live, work
              and interact with businesses.
            </p>
            <div className="pt-3">
              <LinkButton to="/about" variant="secondary">
                About Boltnex
              </LinkButton>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section tone="brand" aria-labelledby="contact-title">
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <SectionHeading id="contact-title" tone="brand" title="Let's build a better future." />
          <Reveal className="space-y-6">
            <p className="text-lg text-white">
              We welcome conversations with businesses, potential partners and individuals who share our interest in
              building meaningful technology.
            </p>
            <LinkButton to="/contact" variant="onBrand">
              Get in touch
            </LinkButton>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
