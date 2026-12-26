/**
 * Light / dark theme.
 *
 * The theme lives on <html data-theme="light|dark">; globals.css swaps the
 * colour tokens on that attribute. A saved choice (localStorage THEME_KEY)
 * wins; otherwise the site follows the visitor's OS setting.
 *
 * THEME_SCRIPT runs inline in <head> before first paint so the page never
 * flashes the wrong theme. Changing theme dispatches THEME_EVENT so canvas
 * code (the Lattice) can re-read its colours.
 */
export const THEME_KEY = "calcify:theme";
export const THEME_EVENT = "calcify:theme-change";

export type Theme = "light" | "dark";

export const THEME_COLORS: Record<Theme, string> = {
  dark: "#08080a",
  light: "#f6f5f1",
};

export const THEME_SCRIPT = `
(function(){
  var t = null;
  try { t = localStorage.getItem(${JSON.stringify(THEME_KEY)}); } catch (e) {}
  if (t !== 'light' && t !== 'dark') {
    t = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  document.documentElement.dataset.theme = t;
})();
`;

export function getTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function setTheme(theme: Theme) {
  const root = document.documentElement;
  // Suppress colour transitions for the swap so nothing animates mid-change.
  root.classList.add("theme-switching");
  root.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* private mode — the choice just won't persist */
  }
  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach((m) => m.setAttribute("content", THEME_COLORS[theme]));
  window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: theme }));
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("theme-switching")));
}
