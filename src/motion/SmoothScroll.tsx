"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { gsap, REDUCED, ScrollTrigger } from "./gsap";
import { useMediaQuery } from "./useMediaQuery";

export function SmoothScroll() {
  const lenisRef = useRef<LenisRef>(null);
  const reduced = useMediaQuery(REDUCED, true);
  const pathname = usePathname();

  // keep ScrollTrigger in step with Lenis
  useLenis(ScrollTrigger.update);

  // drive Lenis from GSAP's ticker so both share one frame loop
  useEffect(() => {
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(update);
  }, []);

  // Next.js scrolls the window on navigation (to the top or the #hash); Lenis follows native
  // scrolls, so only the new page's ScrollTriggers need measuring
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [pathname]);

  // Back/Forward is not a link click, so stopInertiaOnNavigate misses it; stop() + start() resets Lenis
  // so a smooth scroll that is still running can't override the position the browser restores
  useEffect(() => {
    function onPopState() {
      const lenis = lenisRef.current?.lenis;
      lenis?.stop();
      lenis?.start();
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  if (reduced) return null;

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        autoRaf: false,
        lerp: 0.042,
        wheelMultiplier: 0.8,
        // a click on an internal link stops any smooth scroll still running, so it can't fight Next's
        stopInertiaOnNavigate: true,
        // same-page #hash links (Contact on /about) scroll through Lenis instead of being overridden by it
        anchors: true,
        // while the preloader or overlay has locked the page, let the wheel do nothing
        virtualScroll: () => !document.documentElement.classList.contains("is-locked"),
      }}
    />
  );
}
