"use client";

import { useEffect } from "react";
import { withPublicBasePath } from "../lib/public-path";

// The deployed root Next.js site is the app. Do not register an origin-wide
// worker from a GitHub Pages subpath, preview path, or development server.
export function FysenPwaRegistration() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || withPublicBasePath("/") !== "/") return;
    if (!window.isSecureContext || !("serviceWorker" in navigator)) return;
    if (window.location.hostname.endsWith(".github.io")) return;
    void navigator.serviceWorker.register("/fysen-sw.js", { scope: "/", updateViaCache: "none" })
      .catch(() => { /* Browser restrictions must not prevent ordinary web use. */ });
  }, []);
  return null;
}
