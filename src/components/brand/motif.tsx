/**
 * The Boltnex motif: the three offset unit squares that sit beside the "B" in
 * the logo. Geometry is taken directly from logo.svg, so the motif and the logo
 * always agree. Use it sparingly, as a marker or a quiet background accent.
 */

const SQUARE = 7.1;
const POSITIONS = [
  { x: 8.7, y: 0 },
  { x: 12, y: 17.3 },
  { x: 0, y: 21.7 },
];

/** Small solid glyph for eyebrows, bullets and footers. */
export function CascadeMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 19.1 28.8" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      {POSITIONS.map((p) => (
        <rect key={`${p.x}-${p.y}`} x={p.x} y={p.y} width={SQUARE} height={SQUARE} />
      ))}
    </svg>
  );
}

/** Large outlined version for section backgrounds. One square is filled. */
export function CascadeField({ className, filledClassName }: { className?: string; filledClassName?: string }) {
  const k = 10; // scale up for a crisp 1px stroke
  return (
    <svg
      viewBox={`0 0 ${19.1 * k} ${28.8 * k}`}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      aria-hidden="true"
      focusable="false"
    >
      {POSITIONS.map((p, i) => (
        <rect
          key={`${p.x}-${p.y}`}
          x={p.x * k}
          y={p.y * k}
          width={SQUARE * k}
          height={SQUARE * k}
          className={i === 1 ? filledClassName : undefined}
          fill={i === 1 && filledClassName ? "currentColor" : "none"}
        />
      ))}
    </svg>
  );
}
