"use client";

import { usePathname } from "next/navigation";
import type { ThemeKey } from "@/content/types";
import { applyTheme } from "@/lib/themes";
import { ScrollTrigger, useGSAP } from "./gsap";

/** Swaps the page colours to whichever [data-theme] block holds the middle of the screen. */
export function ThemeObserver() {
  const pathname = usePathname();

  useGSAP(
    () => {
      let current: string | undefined;

      // looks the blocks up each time: filtering the work on the home page adds and removes them
      function sync() {
        const line = window.innerHeight * 0.55;
        const blocks = [...document.querySelectorAll<HTMLElement>("[data-theme]")];
        const block = blocks.findLast((el) => {
          const { top, bottom } = el.getBoundingClientRect();
          return top <= line && bottom > line;
        });
        // between two blocks the colours stay as they are
        const key = block?.dataset.theme ?? current ?? blocks[0]?.dataset.theme;
        if (!key || key === current) return;
        current = key;
        applyTheme(key as ThemeKey);
      }

      sync();
      ScrollTrigger.create({ start: 0, end: "max", onUpdate: sync, onRefresh: sync });
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
