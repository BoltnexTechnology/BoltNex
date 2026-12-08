import { cn } from "../../lib/utils";

/** Lifecycle status. Square marker echoes the Boltnex unit-square motif. */
export function StatusChip({ label, tone = "light" }: { label: string; tone?: "light" | "ink" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-[0.375rem] border px-2.5 py-1 text-xs font-semibold tracking-wide",
        tone === "ink"
          ? "border-brand-soft/40 bg-brand-soft/10 text-brand-soft"
          : "border-brand/30 bg-brand/5 text-brand-deep",
      )}
    >
      <span
        aria-hidden="true"
        className={cn("size-1.5", tone === "ink" ? "bg-brand-soft" : "bg-brand")}
      />
      {label}
    </span>
  );
}
