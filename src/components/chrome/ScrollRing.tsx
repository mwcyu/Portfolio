"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useLenis } from "lenis/react";
import { gsap } from "@/motion/gsap";
import { useMediaQuery } from "@/motion/useMediaQuery";
import styles from "./ScrollRing.module.css";

const THRESHOLD = 1100; // px of extra wheel input at the bottom to move on
const CIRCUMFERENCE = 289; // 2π × r (46)

/** At the bottom of a page, extra wheel input fills a ring that follows the cursor; full means next chapter. */
export function ScrollRing({ href }: { href: string }) {
  const router = useRouter();
  const lenis = useLenis();
  const isDesktop = useMediaQuery("(min-width: 651px) and (pointer: fine)", false);
  const ringRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    if (!lenis || !isDesktop) return;
    const ring = ringRef.current!;
    const fill = fillRef.current!;
    let progress = 0;
    let lastWheel = 0;
    let going = false;

    const draw = () => {
      fill.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - progress));
    };

    const offWheel = lenis.on("virtual-scroll", ({ deltaY }) => {
      const atBottom = lenis.scroll >= lenis.limit - 4;
      if (going || deltaY <= 0 || !atBottom) return;
      progress = Math.min(1, progress + Math.min(64, deltaY) / THRESHOLD);
      lastWheel = performance.now();
      draw();
      if (progress >= 1) {
        going = true;
        router.push(href);
      }
    });

    const offScroll = lenis.on("scroll", () => {
      ring.classList.toggle(styles.on, lenis.scroll > lenis.limit - window.innerHeight * 0.4);
    });

    // drain back when the wheel stops
    const drain = () => {
      if (going || progress === 0 || performance.now() - lastWheel < 140) return;
      progress = progress < 0.002 ? 0 : progress * 0.84;
      draw();
    };
    gsap.ticker.add(drain);

    const follow = (event: MouseEvent) => {
      ring.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
    };
    window.addEventListener("mousemove", follow, { passive: true });

    return () => {
      offWheel();
      offScroll();
      gsap.ticker.remove(drain);
      window.removeEventListener("mousemove", follow);
    };
  }, [lenis, isDesktop, href, router]);

  return (
    <div ref={ringRef} className={styles.ring} aria-hidden="true" data-ring="">
      <svg viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeOpacity=".3" strokeWidth="1" />
        <circle
          ref={fillRef}
          cx="50"
          cy="50"
          r="46"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE}
        />
      </svg>
      <span>Scroll</span>
    </div>
  );
}
