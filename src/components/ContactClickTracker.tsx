"use client";

import { useEffect } from "react";
import { contactEventFor, trackEvent } from "@/lib/analytics";

/**
 * One listener for every WhatsApp, email and phone link on the site, so new
 * links are tracked without extra code. `link_location` is the nearest
 * labelled region (nav, footer, section id) to tell placements apart.
 */
export default function ContactClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!a) return;
      const event = contactEventFor(a.getAttribute("href") ?? "");
      if (!event) return;
      const region = a.closest("header, footer, nav, section[id], [data-track]");
      const location =
        region?.getAttribute("data-track") || region?.id || region?.tagName.toLowerCase() || "body";
      trackEvent(event, { link_location: location });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
