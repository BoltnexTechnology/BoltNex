import type { ReactNode } from "react";
import { cn } from "../../lib/utils";
import { CascadeField, CascadeMark } from "../brand/motif";
import { Container, SectionHeading } from "./section";
import { Reveal } from "./reveal";

/** Page title block used at the top of every inner page. */
export function PageHeader({ eyebrow, title, description }: { eyebrow: string; title: ReactNode; description?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-mist">
      <Container className="relative py-20 md:py-28">
        <CascadeField className="pointer-events-none absolute right-6 top-10 hidden h-64 w-auto text-brand/30 md:right-10 xl:block" />
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} description={description} />
      </Container>
    </section>
  );
}

/** Heading on the left, content on the right. */
export function SplitSection({
  id,
  title,
  tone = "paper",
  children,
}: {
  id?: string;
  title: string;
  tone?: "paper" | "mist";
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn(tone === "mist" ? "bg-mist" : "bg-paper")}>
      <Container className="grid gap-8 py-16 md:py-24 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <h2 className="text-3xl leading-tight md:text-4xl">{title}</h2>
        <Reveal className="space-y-5 text-lg text-slate [&_strong]:text-ink">{children}</Reveal>
      </Container>
    </section>
  );
}

export interface Item {
  title: string;
  description: string;
}

/** Ruled grid of titled items. Used for principles, capabilities and approach. */
export function ItemGrid({
  items,
  columns = 4,
  marker = false,
  tone = "light",
}: {
  items: Item[];
  columns?: 2 | 3 | 4;
  marker?: boolean;
  tone?: "light" | "ink";
}) {
  const cols = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <ul className={cn("grid gap-x-10 gap-y-12", cols)}>
      {items.map((item, i) => (
        <Reveal as="li" key={item.title} delay={i * 70} className={cn("border-t pt-6", tone === "ink" ? "border-ink-line" : "border-line")}>
          {marker && <CascadeMark className="mb-5 h-5 w-auto text-brand" />}
          <h3 className="text-xl leading-snug">{item.title}</h3>
          <p className={cn("mt-3 text-base", tone === "ink" ? "text-ink-muted" : "text-slate")}>{item.description}</p>
        </Reveal>
      ))}
    </ul>
  );
}
