"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, MOTION, SplitText, useGSAP } from "./gsap";

type RevealProps = { as?: ElementType; className?: string; id?: string; children: ReactNode };

/** Text whose lines rise from under a mask as it scrolls into view. */
export function Reveal({ as: Tag = "div", className, id, children }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        SplitText.create(ref.current!, {
          type: "lines",
          mask: "lines",
          linesClass: "line",
          autoSplit: true,
          // lines hold whole words, so screen readers can read the real text; the default swaps it for an
          // aria-label, which is not reliably read on a <p>
          aria: "none",
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 100,
              skewY: -1,
              duration: 0.8,
              ease: "power2.out",
              stagger: 0.09,
              scrollTrigger: { trigger: ref.current, start: "top 90%", once: true },
            }),
        });
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} id={id} data-reveal="">
      {children}
    </Tag>
  );
}
