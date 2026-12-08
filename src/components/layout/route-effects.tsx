import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { applyHead } from "../../lib/seo";
import { findRoute, notFoundRoute } from "../../routes";

/**
 * Per-navigation housekeeping: document metadata, scroll position (or hash
 * target) and keyboard focus. Uses normal window scrolling.
 */
export default function RouteEffects() {
  const { pathname, hash } = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    applyHead((findRoute(pathname) ?? notFoundRoute).seo);

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    // Move keyboard and screen-reader context to the new page.
    document.getElementById("main")?.focus({ preventScroll: true });
  }, [pathname, hash]);

  return null;
}
