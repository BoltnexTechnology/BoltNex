import type { CSSProperties } from "react";
import { getLifecycleLabel, resolveCta, type Product } from "../../content/products";
import { CascadeMark } from "../brand/motif";
import { LinkButton } from "../ui/link-button";
import { StatusChip } from "../ui/status-chip";
import { ProductVisual } from "./product-visual";

/** Portfolio card shown on the ink surface of the homepage. */
export function ProductCard({ product, index }: { product: Product; index: number }) {
  const status = getLifecycleLabel(product);
  const cta = resolveCta(product, product.ctas.card);
  const hasShot = Boolean(product.screenshots?.[0]);
  const accent = product.accent?.onInk ?? "var(--color-brand-soft)";

  return (
    <article
      className="flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-ink-line bg-ink-2/60 transition-colors duration-300 hover:border-white/25"
      style={{ "--product-accent": accent } as CSSProperties}
    >
      <div className="relative">
        <ProductVisual product={product} index={index} />
        {status && (
          <div className="absolute left-7 top-7 md:left-9 md:top-9">
            <StatusChip label={status} tone="ink" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-6 p-7 md:p-9">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">{product.category}</p>

        {hasShot && <h3 className="font-display text-4xl font-semibold tracking-tight text-white">{product.name}</h3>}

        <div className="space-y-3">
          <p className="font-display text-2xl font-semibold leading-snug tracking-tight text-white">{product.headline}</p>
          <p className="text-ink-muted">{product.summary}</p>
        </div>

        <ul className="space-y-2.5 text-[0.9375rem] text-white/90">
          {product.highlights.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <CascadeMark className="mt-1.5 h-3.5 w-auto shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {cta?.to && (
          <div className="mt-auto pt-2">
            <LinkButton to={cta.to} variant="onInk">
              {cta.label}
              <span className="sr-only"> about {product.name}</span>
            </LinkButton>
          </div>
        )}
      </div>
    </article>
  );
}
