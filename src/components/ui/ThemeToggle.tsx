"use client";

import { useEffect, useSyncExternalStore } from "react";
import { getTheme, setTheme, THEME_EVENT, THEME_KEY, type Theme } from "@/lib/theme";

/** Sun / moon switch. Renders the same markup on server and client; the
 *  icon reads the theme from <html> after mount. */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  // null on the server (theme unknown until the head script has run).
  const theme = useSyncExternalStore<Theme | null>(
    (cb) => {
      window.addEventListener(THEME_EVENT, cb);
      return () => window.removeEventListener(THEME_EVENT, cb);
    },
    getTheme,
    () => null,
  );

  // Follow the OS setting live, until the visitor picks one themselves.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const onSystem = () => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem(THEME_KEY);
      } catch {}
      if (saved) return;
      document.documentElement.dataset.theme = mq.matches ? "light" : "dark";
      window.dispatchEvent(new CustomEvent(THEME_EVENT));
    };
    mq.addEventListener("change", onSystem);
    return () => mq.removeEventListener("change", onSystem);
  }, []);

  const next: Theme = theme === "light" ? "dark" : "light";

  return (
    <button
      type="button"
      className={`theme-toggle ${className}`}
      onClick={() => setTheme(next)}
      aria-label={theme ? `Switch to ${next} mode` : "Switch colour theme"}
      title={theme ? `Switch to ${next} mode` : undefined}
      data-theme-state={theme ?? undefined}
    >
      {/* Sun shows in light mode, moon in dark; CSS picks via [data-theme]. */}
      <svg className="theme-toggle-sun" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
      <svg className="theme-toggle-moon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
      </svg>
    </button>
  );
}
