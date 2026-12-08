import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "../../lib/utils";
import { buttonVariants, type ButtonVariantProps } from "./button-variants";
import { AppLink } from "./app-link";

type Props = ButtonVariantProps & {
  children: ReactNode;
  className?: string;
} & (
    | { to: string; href?: never; host?: never }
    | { href: string; to?: never; /** Hostname shown to screen readers, e.g. bqueue.com */ host: string }
  );

/**
 * A link that looks like a button. Internal destinations use the router;
 * external ones are https links that open in a new tab, say so to assistive
 * technology, and use `noopener`.
 */
export function LinkButton(props: Props) {
  const { children, className, variant, size } = props;
  const classes = cn(buttonVariants({ variant, size }), className);

  if (props.href !== undefined) {
    const { href, host } = props;
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener"
        referrerPolicy="strict-origin-when-cross-origin"
        className={classes}
      >
        {children}
        <ArrowUpRight className="size-4" aria-hidden="true" />
        <span className="sr-only">, opens {host} in a new tab</span>
      </a>
    );
  }

  return (
    <AppLink to={props.to} className={classes}>
      {children}
    </AppLink>
  );
}
