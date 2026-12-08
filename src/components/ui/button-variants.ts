import { cva, type VariantProps } from "class-variance-authority";

/** One button style system for every call to action on the site. */
export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-[var(--radius-control)] font-semibold transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-brand text-white hover:bg-brand-deep",
        secondary: "border border-ink/25 text-ink hover:border-ink hover:bg-mist",
        onInk: "bg-white text-ink hover:bg-mist",
        outlineOnInk: "border border-white/35 text-white hover:border-white hover:bg-white/5",
        onBrand: "bg-white text-brand-deep hover:bg-mist",
      },
      size: {
        sm: "h-10 px-4 text-sm",
        md: "h-12 px-6 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
