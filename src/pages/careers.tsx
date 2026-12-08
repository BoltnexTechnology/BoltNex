import { Mail } from "lucide-react";
import { buildMailto, openMailto } from "../lib/mailto";
import { ItemGrid, PageHeader } from "../components/ui/blocks";
import { Button } from "../components/ui/button";
import { Reveal } from "../components/ui/reveal";
import { Section, SectionHeading } from "../components/ui/section";

const REASONS = [
  {
    title: "Products, not projects",
    description: "You would be building products we own and operate for the long term, not one-off client work.",
  },
  {
    title: "Real ownership",
    description: "Room to take responsibility for meaningful work, with the trust to see it through.",
  },
  {
    title: "Close collaboration",
    description: "Engineering, design and product thinking sit together rather than in separate silos.",
  },
  {
    title: "Always learning",
    description: "An environment where learning new things is part of the job, not a distraction from it.",
  },
  {
    title: "Modern engineering",
    description: "Current tools and practices, chosen because they help us build reliable products.",
  },
];

function introduceYourself() {
  openMailto(
    buildMailto(
      "Introduction to Boltnex Technology",
      "Hello Boltnex team,\n\nI would like to introduce myself.\n\nAbout me:\n\nWhat I would like to work on:\n\nThank you,\n",
    ),
  );
}

export default function Careers() {
  return (
    <>
      <PageHeader
        eyebrow="Careers"
        title="Help us build technology for a better everyday."
        description="Boltnex is building a portfolio of digital products. The people who join us shape how those products, and the company, grow."
      />

      <Section aria-labelledby="why-title">
        <SectionHeading id="why-title" eyebrow="Working at Boltnex" title="What to expect" />
        <div className="mt-14">
          <ItemGrid items={REASONS} columns={3} />
        </div>
      </Section>

      <Section tone="mist" aria-labelledby="roles-title">
        <Reveal className="max-w-2xl">
          <span className="mb-6 inline-flex size-12 items-center justify-center rounded-[var(--radius-control)] border border-line bg-paper text-brand">
            <Mail className="size-5" aria-hidden="true" />
          </span>
          <h2 id="roles-title" className="text-3xl md:text-4xl">
            No open roles right now
          </h2>
          <p className="mt-5 text-lg text-slate">
            We are not hiring at the moment. When that changes, roles will be listed on this page. If you think you
            could contribute to what we are building, we would still be glad to hear from you.
          </p>
          <Button onClick={introduceYourself} className="mt-8">
            Introduce yourself
          </Button>
        </Reveal>
      </Section>
    </>
  );
}
