import { Link, type LinkProps } from "react-router-dom";
import { preloadRoute } from "../../routes";

/** Router link that warms the destination's code chunk on hover, focus and touch. */
export function AppLink({ to, onMouseEnter, onFocus, onTouchStart, ...rest }: LinkProps) {
  const target = typeof to === "string" ? to : (to.pathname ?? "/");
  const warm = () => preloadRoute(target);
  return (
    <Link
      to={to}
      onMouseEnter={(e) => {
        warm();
        onMouseEnter?.(e);
      }}
      onFocus={(e) => {
        warm();
        onFocus?.(e);
      }}
      onTouchStart={(e) => {
        warm();
        onTouchStart?.(e);
      }}
      {...rest}
    />
  );
}
