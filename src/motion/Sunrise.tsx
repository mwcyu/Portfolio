"use client";

import { useRef } from "react";
import { gsap, MOTION, useGSAP } from "./gsap";
import styles from "./Sunrise.module.css";

/** The end of the home page's night: the sun comes up behind the mountains as the page reaches its foot. */
export function Sunrise() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        gsap
          .timeline({
            defaults: { ease: "none", duration: 1 },
            scrollTrigger: {
              trigger: ref.current!.parentElement,
              start: "top 70%",
              end: "bottom bottom",
              scrub: 0.5,
            },
          })
          .from("[data-sun]", { yPercent: 95 }, 0)
          .from("[data-ridge='far']", { yPercent: 22 }, 0)
          .from("[data-ridge='near']", { yPercent: 45 }, 0);
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={styles.sky} aria-hidden="true">
      <div className={styles.sun} data-sun="" />
      <svg
        className={styles.ridge}
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        data-ridge="far"
      >
        <path
          fill="#8a5a8c"
          d="M0 210L90 160 150 185 260 92 330 140 392 112 470 176 560 140 640 196 730 150 800 178 905 84 960 122 1012 98 1110 172 1190 128 1262 168 1350 104 1440 150V330H0z"
        />
      </svg>
      <svg
        className={styles.ridge}
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        data-ridge="near"
      >
        <path
          fill="#1c1d4f"
          d="M0 262L70 226 160 254 250 196 322 232 420 208 540 268 650 240 742 276 850 236 930 258 1040 200 1130 244 1220 188 1300 232 1372 206 1440 240V330H0z"
        />
      </svg>
    </div>
  );
}
