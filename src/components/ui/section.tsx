import type { ReactNode } from "react";
import { cn } from "../../lib/utils";
import { CascadeMark } from "../brand/motif";

type Tone = "paper" | "mist" | "ink" | "brand";

const TONE: Record<Tone, string> = {
  paper: "bg-paper text-ink",
  mist: "bg-mist text-ink",
  ink: "surface-ink bg-ink text-white",
  brand: "surface-brand bg-brand text-white",
};

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-[1200px] px-6 md:px-10", className)}>{children}</div>;
}

interface SectionProps {
  id?: string;
  tone?: Tone;
  className?: string;
  children: ReactNode;
  "aria-labelledby"?: string;
}

/** Consistent vertical rhythm and container for every page section. */
export function Section({ id, tone = "paper", className, children, ...rest }: SectionProps) {
  return (
    <section id={id} className={cn("relative overflow-hidden", TONE[tone], className)} {...rest}>
      <Container className="py-20 md:py-28">{children}</Container>
    </section>
  );
}

interface HeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: Tone;
  as?: "h1" | "h2";
  id?: string;
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, tone = "paper", as: Tag = "h2", id, className }: HeadingProps) {
  const onDark = tone === "ink" || tone === "brand";
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow && (
        <p
          className={cn(
            "mb-5 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em]",
            tone === "ink" ? "text-brand-soft" : tone === "brand" ? "text-white" : "text-brand",
          )}
        >
          <CascadeMark className="h-4 w-auto" />
          {eyebrow}
        </p>
      )}
      <Tag id={id} className="text-title">
        {title}
      </Tag>
      {description && (
        <p className={cn("mt-5 max-w-2xl text-lg", onDark ? (tone === "ink" ? "text-ink-muted" : "text-white") : "text-slate")}>
          {description}
        </p>
      )}
    </div>
  );
}
