import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import Header from "./header";
import Footer from "./footer";
import RouteEffects from "./route-effects";

export default function Layout() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-[var(--radius-control)] bg-ink px-4 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="min-h-[60vh] outline-none">
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <RouteEffects />
    </>
  );
}
