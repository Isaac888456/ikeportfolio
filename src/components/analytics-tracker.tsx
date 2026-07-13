"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

/**
 * Fires a lightweight, cookieless page-view beacon on each route change.
 * Rendered only inside the public layout, so the dashboard is never tracked.
 */
export function AnalyticsTracker() {
  const pathname = usePathname();

  React.useEffect(() => {
    if (!pathname) return;
    const controller = new AbortController();

    // Defer slightly so it never competes with rendering.
    const id = window.setTimeout(() => {
      fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          path: pathname,
          referrer: document.referrer || "",
        }),
        signal: controller.signal,
        keepalive: true,
      }).catch(() => {
        /* analytics is best-effort; ignore failures */
      });
    }, 300);

    return () => {
      window.clearTimeout(id);
      controller.abort();
    };
  }, [pathname]);

  return null;
}
