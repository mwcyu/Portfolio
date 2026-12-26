"use client";

import { usePathname } from "next/navigation";
import type { ThemeKey } from "@/content/types";
import { applyTheme } from "@/lib/themes";
import { gsap, ScrollTrigger, useGSAP } from "./gsap";

/** Swaps the page colours to whichever [data-theme] block holds the middle of the screen. */
export function ThemeObserver() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const blocks = gsap.utils.toArray<HTMLElement>("[data-theme]");
      if (blocks[0]) applyTheme(blocks[0].dataset.theme as ThemeKey);

      blocks.forEach((block) => {
        ScrollTrigger.create({
          trigger: block,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => {
            if (self.isActive) applyTheme(block.dataset.theme as ThemeKey);
          },
        });
      });
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
