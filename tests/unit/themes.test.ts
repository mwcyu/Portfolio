import { describe, expect, it } from "vitest";
import { themes } from "@/lib/themes";
import type { ThemeKey } from "@/content/types";

const ALL_KEYS: ThemeKey[] = [
  "night", "night-deep", "sky-pages", "sky-hook", "sky-bubble", "sky-violet", "sky-plum", "sky-dawn",
  "home-dark", "home-light", "hg-dark", "hg-light", "co-dark", "co-light",
  "sh-dark", "sh-light", "ab-dark", "ab-light", "grey",
];

// WCAG 2.1 relative luminance and contrast ratio
function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

describe("themes", () => {
  it("defines every theme key", () => {
    expect(Object.keys(themes).sort()).toEqual([...ALL_KEYS].sort());
  });

  it.each(ALL_KEYS)("%s has AA contrast for body and muted text", (key) => {
    const t = themes[key];
    expect(contrast(t.fg, t.bg)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(t.muted, t.bg)).toBeGreaterThanOrEqual(4.5);
  });
});
