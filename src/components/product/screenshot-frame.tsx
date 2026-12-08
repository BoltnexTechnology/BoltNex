import type { ProductImage } from "../../content/products";
import { cn } from "../../lib/utils";

/**
 * Container for official product screenshots. The aspect ratio comes from the
 * image's intrinsic size, so any official asset can be dropped in through the
 * product configuration without layout shift or a redesign.
 */
export function ScreenshotFrame({
  image,
  className,
  eager = false,
  sizes,
}: {
  image: ProductImage;
  className?: string;
  eager?: boolean;
  sizes?: string;
}) {
  return (
    <div
      className={cn("overflow-hidden rounded-[var(--radius-card)] border border-line bg-mist", className)}
      style={{ aspectRatio: `${image.width} / ${image.height}` }}
    >
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="size-full object-cover"
      />
    </div>
  );
}
