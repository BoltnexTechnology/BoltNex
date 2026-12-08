import type { CSSProperties } from "react";
import type { Product } from "../../content/products";
import { ScreenshotFrame } from "./screenshot-frame";

/**
 * Grid-aligned unit squares as (cells from the right edge, row), echoing the
 * logo's cascade. Anchored to the right so they stay visible on narrow cards;
 * varied per product so cards differ.
 */
const CASCADES: [number, number][][] = [
  [[3, 0], [1, 2], [5, 3]],
  [[4, 0], [2, 1], [6, 3]],
];

const OPACITY = [1, 0.55, 0.28];
const CELL = 44;

/**
 * The product's primary visual. With an official screenshot it shows the
 * screenshot. Without one it is a refined typographic presentation on the
 * Boltnex unit grid, so the layout is complete before assets exist.
 */
export function ProductVisual({
  product,
  index,
  decorative = false,
}: {
  product: Product;
  index: number;
  /** Render the name as non-heading, hidden text (used when the page already has an h1). */
  decorative?: boolean;
}) {
  const shot = product.screenshots?.[0];
  if (shot) return <ScreenshotFrame image={shot} className="rounded-none border-0 border-b border-ink-line" />;

  const accent = product.accent?.onInk ?? "var(--color-brand)";
  const cascade = CASCADES[index % CASCADES.length];

  return (
    <div
      className="motif-grid relative aspect-[16/9] min-h-[200px] w-full overflow-hidden border-b border-ink-line bg-ink-2"
      style={{ "--grid-size": `${CELL}px`, backgroundPosition: "right top" } as CSSProperties}
    >
      {cascade.map(([fromRight, row], i) => (
        <span
          key={`${fromRight}-${row}`}
          aria-hidden="true"
          className="absolute"
          style={{
            right: fromRight * CELL,
            top: row * CELL,
            width: CELL,
            height: CELL,
            background: accent,
            opacity: OPACITY[i],
          }}
        />
      ))}
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-7 md:p-9">
        {product.logo ? (
          <>
            <img src={product.logo.src} alt="" width={product.logo.width} height={product.logo.height} className="h-10 w-auto" />
            {!decorative && <h3 className="sr-only">{product.name}</h3>}
          </>
        ) : decorative ? (
          <span aria-hidden="true" className="font-display text-5xl font-semibold tracking-tight text-white md:text-6xl">
            {product.name}
          </span>
        ) : (
          <h3 className="font-display text-5xl font-semibold tracking-tight text-white md:text-6xl">{product.name}</h3>
        )}
      </div>
    </div>
  );
}
