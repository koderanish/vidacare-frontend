import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import Site from "./Site";
import { ADMIN_BASE, isAdminPath } from "./adminBase";
import "./index.css";

// The admin dashboard is lazy-loaded so the public site bundle stays small and
// contains no API/auth code (the host's malware scanner has twice removed a
// block containing axios from the main bundle, breaking the whole site).
const AdminApp = React.lazy(() => import("./AdminApp"));

// Build marker: keeps each release on a fresh hashed bundle so browsers never
// keep serving a stale cached copy. Bump this when a deploy needs a new URL.
window.__VIDACARE_BUILD__ = "2026-12-15.1";

const isAdmin = isAdminPath(window.location.pathname);

if (isAdmin) {
  // The admin panel is private: keep it out of search results and strip the marketing tags.
  document.title = "VidaCare Admin";
  document.head
    .querySelectorAll('link[rel="canonical"], meta[property^="og:"], meta[name^="twitter:"], script[type="application/ld+json"]')
    .forEach((el) => el.remove());
  const robots = document.head.querySelector('meta[name="robots"]') || document.head.appendChild(document.createElement("meta"));
  robots.setAttribute("name", "robots");
  robots.setAttribute("content", "noindex, nofollow");
  document.getElementById("seo-static")?.remove();
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {isAdmin ? (
      <BrowserRouter basename={ADMIN_BASE}>
        <React.Suspense fallback={null}>
          <AdminApp />
        </React.Suspense>
      </BrowserRouter>
    ) : (
      <BrowserRouter>
        <Site />
      </BrowserRouter>
    )}
  </React.StrictMode>
);
