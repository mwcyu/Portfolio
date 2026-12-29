import type { ThemeKey } from "@/content/types";

export type Theme = { bg: string; fg: string; muted: string; rule: string };

const ON_DARK = "rgba(255, 255, 255, 0.2)";
const ON_LIGHT = "rgba(0, 0, 0, 0.14)";

export const themes: Record<ThemeKey, Theme> = {
  // the home page, in order: night, a tint from each featured project's artwork, then the sky before and at dawn
  night: { bg: "#0a1230", fg: "#ffffff", muted: "#a9b4d6", rule: ON_DARK },
  "night-deep": { bg: "#050a1e", fg: "#ffffff", muted: "#a3adcd", rule: ON_DARK },
  "sky-pages": { bg: "#222b60", fg: "#ffffff", muted: "#b6bfe6", rule: ON_DARK },
  "sky-hook": { bg: "#0d3a40", fg: "#ffffff", muted: "#a6cbc8", rule: ON_DARK },
  "sky-bubble": { bg: "#2b4032", fg: "#ffffff", muted: "#bccbb4", rule: ON_DARK },
  "sky-violet": { bg: "#211a4b", fg: "#ffffff", muted: "#b7b1dc", rule: ON_DARK },
  "sky-plum": { bg: "#462a58", fg: "#ffffff", muted: "#ccb6d8", rule: ON_DARK },
  "sky-dawn": { bg: "#f2b195", fg: "#1c1d4f", muted: "#453a66", rule: ON_LIGHT },
  "home-dark": { bg: "#1f2b5e", fg: "#ffffff", muted: "#aab1d0", rule: ON_DARK },
  "home-light": { bg: "#ffffff", fg: "#1f2b5e", muted: "#626c95", rule: ON_LIGHT },
  "hg-dark": { bg: "#222a4c", fg: "#ffffff", muted: "#a3aacb", rule: ON_DARK },
  "hg-light": { bg: "#ffffff", fg: "#222a4c", muted: "#5d668d", rule: ON_LIGHT },
  "co-dark": { bg: "#36614d", fg: "#ffffff", muted: "#c8d9cf", rule: ON_DARK },
  "co-light": { bg: "#ffffff", fg: "#36614d", muted: "#5d7a6c", rule: ON_LIGHT },
  "sh-dark": { bg: "#2d1c2d", fg: "#ffffff", muted: "#bba9bb", rule: ON_DARK },
  "sh-light": { bg: "#ffffff", fg: "#2d1c2d", muted: "#6b5a6b", rule: ON_LIGHT },
  "ab-dark": { bg: "#1c181d", fg: "#ffffff", muted: "#a29da3", rule: ON_DARK },
  "ab-light": { bg: "#ffffff", fg: "#1c181d", muted: "#5c585d", rule: ON_LIGHT },
  grey: { bg: "#e3e5eb", fg: "#1c181d", muted: "#5c585d", rule: ON_LIGHT },
};

/** Sets the live theme variables on <html>. Client only. */
export function applyTheme(key: ThemeKey) {
  const theme = themes[key];
  const style = document.documentElement.style;
  style.setProperty("--bg", theme.bg);
  style.setProperty("--fg", theme.fg);
  style.setProperty("--muted", theme.muted);
  style.setProperty("--rule", theme.rule);
}
