import type { ThemeKey } from "@/content/types";
import { themes } from "@/lib/themes";

/** Server-rendered starting colours for a page, so the first paint is already right. */
export function PageTheme({ theme }: { theme: ThemeKey }) {
  const t = themes[theme];
  return <style>{`:root{--bg:${t.bg};--fg:${t.fg};--muted:${t.muted};--rule:${t.rule}${theme === "night" ? ";color-scheme:dark" : ""}}`}</style>;
}
