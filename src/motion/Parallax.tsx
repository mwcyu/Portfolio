"use client";

import { useRef, type ReactNode } from "react";
import { DESKTOP, gsap, MOBILE, REDUCED, useGSAP } from "./gsap";

type ParallaxProps = { variant: "row" | "bleed" | "drift"; className?: string; children: ReactNode };

/** Scrubbed parallax: row images travel inside their frame, full-bleed images drift and settle, mock windows drift a few pixels. */
export function Parallax({ variant, className, children }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ isDesktop: DESKTOP, isMobile: MOBILE, reduceMotion: REDUCED }, (context) => {
        const { isMobile, reduceMotion } = context.conditions!;
        if (reduceMotion) return;

        const scrollTrigger = {
          trigger: ref.current!.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.3,
        };

        if (variant === "drift") {
          const y = isMobile ? 14 : 28;
          gsap.fromTo(ref.current, { y: y }, { y: -y, ease: "none", scrollTrigger });
        } else if (variant === "row") {
          const y = isMobile ? 6 : 8;
          gsap.fromTo(
            ref.current,
            { yPercent: -y, scale: 1.12 },
            { yPercent: y, scale: 1.12, ease: "none", scrollTrigger },
          );
        } else {
          const y = isMobile ? 6 : 10;
          gsap.fromTo(
            ref.current,
            { yPercent: -y, scale: isMobile ? 1.16 : 1.2 },
            { yPercent: y, scale: 1, ease: "none", scrollTrigger },
          );
        }
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
