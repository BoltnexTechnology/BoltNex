import { SITE } from "../content/site";
import { ItemGrid, PageHeader, SplitSection } from "../components/ui/blocks";
import { LinkButton } from "../components/ui/link-button";
import { Reveal } from "../components/ui/reveal";
import { Container, Section, SectionHeading } from "../components/ui/section";

const APPROACH = [
  {
    title: "Start with a real problem",
    description: "We begin with a challenge people actually face, not a technology looking for a use.",
  },
  {
    title: "Design around people",
    description: "We shape each product around the needs and experiences of the people who will use it.",
  },
  {
    title: "Build it properly",
    description: "We aim for technology that is reliable, scalable and maintainable from the start.",
  },
  {
    title: "Verify before release",
    description:
      "We check a product before it reaches users. BNutri, for example, is going through release verification ahead of its first controlled private beta.",
  },
  {
    title: "Own and operate",
    description: "We build our own products and stay responsible for them once they are in people's hands.",
  },
];

const ENGINEERING = [
  {
    title: "Reliability",
    description: "Products people can depend on in everyday life and in daily business operations.",
  },
  {
    title: "Scalability",
    description: "Systems designed to grow with the number of people and businesses that use them.",
  },
  {
    title: "Maintainability",
    description: "Clear, well-structured software that can keep improving without being rebuilt.",
  },
  {
    title: "Privacy and security by design",
    description: "We aim to consider privacy and security from the start, not as an afterthought.",
  },
];

const FACTS = [
  { label: "Legal name", value: SITE.legalName },
  { label: "Company number", value: SITE.company.number },
  { label: "Registered in", value: SITE.company.jurisdiction },
  { label: "Registered office", value: SITE.company.registeredOffice },
  { label: "Contact", value: SITE.email },
];

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About Boltnex"
        title="An independent technology company building its own products."
        description="Boltnex Technology is a UK-based technology company focused on creating digital products that address real-world needs."
      />

      <SplitSection title="Who we are">
        <p>
          Boltnex Technology is an independent technology company. We build, own and operate our own digital products,
          for individuals and for businesses.
        </p>
        <p>
          We combine thoughtful engineering, artificial intelligence and human-centred design to create accessible,
          scalable technology that makes everyday life and business operations better.
        </p>
      </SplitSection>

      <SplitSection title="Why Boltnex exists" tone="mist">
        <p>
          Everyday life is full of small frictions: waiting without knowing for how long, deciding what to eat, working
          out what to do next. Each one is minor. Together they take up a surprising amount of time and attention.
        </p>
        <p>
          Boltnex exists to build technology that removes friction like this, thoughtfully and reliably, across more
          than one industry.
        </p>
      </SplitSection>

      <Section aria-labelledby="mission-title">
        <h2 id="mission-title" className="sr-only">
          Mission and vision
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal className="rounded-[var(--radius-card)] border border-line p-8 md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">Our mission</p>
            <p className="mt-5 font-display text-2xl font-semibold leading-snug tracking-tight md:text-3xl">
              To develop intelligent, accessible digital products that solve{" "}
              <span className="whitespace-nowrap">real-world</span> challenges and improve everyday experiences.
            </p>
          </Reveal>
          <Reveal delay={100} className="rounded-[var(--radius-card)] border border-line p-8 md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">Our vision</p>
            <p className="mt-5 font-display text-2xl font-semibold leading-snug tracking-tight md:text-3xl">
              To become a globally recognised technology company creating meaningful digital solutions across multiple
              industries.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section tone="mist" aria-labelledby="approach-title">
        <SectionHeading id="approach-title" eyebrow="How we work" title="Our approach to building products" />
        <div className="mt-14">
          <ItemGrid items={APPROACH} columns={3} />
        </div>
      </Section>

      <Section aria-labelledby="engineering-title">
        <SectionHeading id="engineering-title" eyebrow="Engineering" title="Our engineering principles" />
        <div className="mt-14">
          <ItemGrid items={ENGINEERING} />
        </div>
      </Section>

      <SplitSection title="Our commitment to practical innovation" tone="mist">
        <p>
          We are interested in technology that is useful. That means choosing the simplest approach that genuinely helps
          people, being honest about what a product can and cannot do, and improving it carefully over time.
        </p>
        <div className="pt-2">
          <LinkButton to="/innovation" variant="secondary">
            Innovation and engineering
          </LinkButton>
        </div>
      </SplitSection>

      <Section aria-labelledby="company-title">
        <SectionHeading id="company-title" eyebrow="Company information" title="Boltnex Technology Ltd" />
        <Container className="mt-10 max-w-none px-0 md:px-0">
          <dl className="grid max-w-3xl gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2">
            {FACTS.map((fact, i) => (
              <div
                key={fact.label}
                className={i === FACTS.length - 1 && FACTS.length % 2 === 1 ? "bg-paper p-6 sm:col-span-2" : "bg-paper p-6"}
              >
                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-slate">{fact.label}</dt>
                <dd className="mt-1 text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>
    </>
  );
}
