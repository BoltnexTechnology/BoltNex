import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@fontsource-variable/schibsted-grotesk";
import "@fontsource-variable/instrument-sans";
import "./index.css";
import App from "./App";
import { findRoute, notFoundRoute } from "./routes";

const container = document.getElementById("root")!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Load the current page's chunk first so the prerendered HTML can be adopted
// without a loading state or a hydration mismatch.
const route = findRoute(window.location.pathname) ?? notFoundRoute;
route.page.preload().finally(() => {
  if (container.firstElementChild) {
    hydrateRoot(container, app);
  } else {
    createRoot(container).render(app);
  }
});
