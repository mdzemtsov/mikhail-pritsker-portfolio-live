import { useSyncExternalStore } from "react";

// Light ("ivory brass") is the default; dark ("midnight brass") is opt-in.
// The choice is stored in localStorage and applied by the inline script in
// index.html before the first paint, so there is no flash of the wrong theme.
export type Theme = "light" | "dark";

const KEY = "theme";
const THEME_COLOR: Record<Theme, string> = { light: "#f7f1e6", dark: "#0a0e0d" };
const listeners = new Set<() => void>();

function readTheme(): Theme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function setTheme(theme: Theme) {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    /* private mode */
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[theme]);
  listeners.forEach((fn) => fn());
}

export function toggleTheme() {
  setTheme(readTheme() === "dark" ? "light" : "dark");
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) fn();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", onStorage);
  };
}

/** Prerendered HTML is always the light theme, so the server snapshot is "light". */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, readTheme, () => "light");
}

/** Pick the image for the current theme. The dark image is the fallback. */
export function themeImage(theme: Theme, light: string, dark: string): string {
  return theme === "light" ? light : dark;
}

/** srcSet helper for the "-900.webp" / full-size pair. */
export function themeSrcSet(theme: Theme, light: string, dark: string, width = 2000): string {
  const base = themeImage(theme, light, dark);
  return `${base.replace(".webp", "-900.webp")} 900w, ${base} ${width}w`;
}
