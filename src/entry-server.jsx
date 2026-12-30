import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppShell } from "./App";

export { ROUTES, NOT_FOUND, canonicalFor, imageFor } from "./site/routes";

/** Renders one route to markup for scripts/prerender.mjs. */
export function render(path) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return renderToString(
    <React.StrictMode>
      <StaticRouter basename={base} location={`${base}${path}`} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <AppShell />
      </StaticRouter>
    </React.StrictMode>
  );
}
