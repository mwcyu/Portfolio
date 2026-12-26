"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

if (typeof window !== "undefined") {
  // stop iOS address-bar show/hide from re-measuring every ScrollTrigger
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export const REDUCED = "(prefers-reduced-motion: reduce)";
export const MOTION = "(prefers-reduced-motion: no-preference)";
export const DESKTOP = "(min-width: 651px)";
export const MOBILE = "(max-width: 650px)";

export { gsap, ScrollTrigger, SplitText, useGSAP };
