import type { CSSProperties } from "react";
import { getLifecycleLabel, getPublishedProducts } from "../../content/products";
import { AppLink } from "../ui/app-link";
import { StatusChip } from "../ui/status-chip";

/**
 * Hero visual: the portfolio itself, drawn on the Boltnex unit grid.
 * Tiles link to each product page. Everything is static: no floating objects,
 * no looping motion. Tiles are generated from the product configuration, so a
 * new product adds a tile automatically.
 */
export function HeroPortfolio() {
  const products = getPublishedProducts();
  const rows = 2 + products.length * 4;

  return (
    <div
      className="flex flex-col gap-4 md:motif-grid md:relative md:grid md:w-full md:max-w-[540px] md:gap-0 md:[aspect-ratio:var(--ar)]"
      style={
        {
          "--ar": `10 / ${rows}`,
          "--grid-size": "10%",
          "--grid-size-y": `calc(100% / ${rows})`,
          gridTemplateColumns: "repeat(10, 1fr)",
          gridTemplateRows: `repeat(${rows}, 1fr)`,
        } as CSSProperties
      }
    >
      {/* Filled unit squares: the logo's cascade, placed on grid cells. */}
      {[
        { col: 9, row: 1, o: 1 },
        { col: 2, row: rows - 3, o: 0.5 },
        { col: 1, row: rows - 1, o: 0.25 },
      ].map((s) => (
        <span
          key={`${s.col}-${s.row}`}
          aria-hidden="true"
          className="hidden bg-brand md:block"
          style={{ gridColumn: s.col, gridRow: s.row, opacity: s.o }}
        />
      ))}

      {products.map((product, i) => {
        const status = getLifecycleLabel(product);
        const left = i % 2 === 0;
        return (
          <AppLink
            key={product.slug}
            to={`/products/${product.slug}`}
            className="rise-in group z-10 flex flex-col justify-between gap-6 rounded-[var(--radius-card)] border border-line bg-paper p-6 transition-colors duration-200 hover:border-brand md:[grid-column:var(--col)] md:[grid-row:var(--row)] md:p-7"
            style={
              {
                "--col": left ? "1 / span 6" : "5 / span 6",
                "--row": `${2 + i * 4} / span 4`,
                "--delay": `${200 + i * 120}ms`,
              } as CSSProperties
            }
          >
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate">{product.category}</p>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <span className="font-display text-4xl font-semibold tracking-tight text-ink transition-colors group-hover:text-brand">
                {product.name}
              </span>
              {status && <StatusChip label={status} />}
            </div>
          </AppLink>
        );
      })}
    </div>
  );
}
