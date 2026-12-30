import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/bricolage-grotesque";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/pages.css";
import "./styles/showcase.css";
import "./studio/studio.css";
import App from "./App";
import { getMeta } from "./site/routes";

const container = document.getElementById("root");
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Production pages arrive prerendered, so React attaches to the existing
// markup. It renders from scratch in the dev server, and whenever a host
// answers one address with another page's HTML.
const base = import.meta.env.BASE_URL.replace(/\/$/, "");
const currentPage = getMeta(window.location.pathname.slice(base.length) || "/").path;

if (container.dataset.path === currentPage) hydrateRoot(container, app);
else createRoot(container).render(app);
