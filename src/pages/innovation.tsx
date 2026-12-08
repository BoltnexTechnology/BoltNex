import { getPublishedProducts } from "../content/products";
import { ItemGrid, PageHeader } from "../components/ui/blocks";
import { LinkButton } from "../components/ui/link-button";
import { Section, SectionHeading } from "../components/ui/section";

const CAPABILITIES = [
  {
    title: "Artificial intelligence",
    description:
      "We apply AI where it makes a product genuinely more useful, such as personalising meal recommendations in BNutri. We treat it as a tool, not a headline.",
  },
  {
    title: "Intelligent automation",
    description:
      "We automate repetitive work so people and businesses can spend their time on what matters. Managing queues and appointments in BQueue is one example.",
  },
  {
    title: "Digital platforms",
    description:
      "Our products are connected platforms rather than isolated screens, bringing together the people and organisations involved in an experience.",
  },
  {
    title: "Scalable software architecture",
    description: "We design systems that can grow with usage and be extended without being rebuilt.",
  },
  {
    title: "Data-driven product development",
    description:
      "We aim to make product decisions based on evidence rather than assumption, with respect for the privacy of the people whose data it is.",
  },
  {
    title: "Human-centred user experiences",
    description:
      "Good technology feels simple. We design for clarity, accessibility and the real situations people use our products in.",
  },
  {
    title: "Security and privacy by design",
    description:
      "We aim to build security and privacy considerations into our products from the beginning, rather than adding them later.",
  },
];

export default function Innovation() {
  const products = getPublishedProducts();

  return (
    <>
      <PageHeader
        eyebrow="Innovation and engineering"
        title="How we build technology."
        description="These are the capabilities and principles that support our own products. Boltnex is a product company, and this is how we approach the work."
      />

      <Section aria-labelledby="capabilities-title">
        <SectionHeading id="capabilities-title" eyebrow="Capabilities" title="The foundations behind our products" />
        <div className="mt-14">
          <ItemGrid items={CAPABILITIES} columns={3} marker />
        </div>
      </Section>

      <Section tone="ink" aria-labelledby="see-title">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <SectionHeading
            id="see-title"
            tone="ink"
            title="See them in our products."
            description="Each of these principles shows up in the products we build and operate."
          />
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            {products.map((p) => (
              <LinkButton key={p.slug} to={`/products/${p.slug}`} variant="onInk">
                Discover {p.name}
              </LinkButton>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
