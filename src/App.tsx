import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/layout/layout";
import { LEGACY_REDIRECTS, notFoundRoute, routes } from "./routes";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {routes.map((route) => (
          <Route
            key={route.path}
            path={route.path}
            element={<route.page.Component {...(route.props ?? {})} />}
          />
        ))}
        {/* Client-side safety net. Real 301s are served by vercel.json. */}
        {Object.entries(LEGACY_REDIRECTS).map(([from, to]) => (
          <Route key={from} path={from} element={<Navigate to={to} replace />} />
        ))}
        <Route path="*" element={<notFoundRoute.page.Component />} />
      </Route>
    </Routes>
  );
}
