/**
 * GA4 events for the actions that matter to the business.
 *
 * Events go through the global `gtag` defined by CONSENT_DEFAULT_SCRIPT
 * (lib/consent.ts), so they respect Consent Mode: until the visitor accepts
 * analytics, GA receives them only as cookieless pings.
 *
 * To count them as conversions, mark `generate_lead`, `whatsapp_click`,
 * `email_click` and `phone_click` as key events in GA4
 * (Admin → Data display → Events). They appear there after the first hit.
 */
export type AnalyticsEvent = "generate_lead" | "whatsapp_click" | "email_click" | "phone_click";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(name: AnalyticsEvent, params: Record<string, string | number | undefined> = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, { page_path: window.location.pathname, ...params });
}

/** Classifies a link as a contact action, or returns null. */
export function contactEventFor(href: string): AnalyticsEvent | null {
  if (href.startsWith("https://wa.me/") || href.includes("api.whatsapp.com")) return "whatsapp_click";
  if (href.startsWith("mailto:")) return "email_click";
  if (href.startsWith("tel:")) return "phone_click";
  return null;
}
