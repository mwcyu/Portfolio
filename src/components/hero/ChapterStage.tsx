"use client";

import { useRef } from "react";
import { Art } from "@/components/art/Art";
import type { Chapter } from "@/content/types";
import { gsap, MOTION, useGSAP } from "@/motion/gsap";
import { playHeroIntro } from "@/motion/heroIntro";
import { Marquee } from "./Marquee";
import { Pill } from "./Pill";
import hero from "./Hero.module.css";
import styles from "./ChapterStage.module.css";

/** A sticky hero whose square artwork grows to full-bleed as you scroll. */
export function ChapterStage({ chapter }: { chapter: Chapter }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom bottom", scrub: 0 } })
          .to("[data-hero-visual]", { width: "100vw", height: "110vh", ease: "none" }, 0)
          .to("[data-hero-copy], [data-scroll-cue]", { yPercent: -60, autoAlpha: 0, ease: "none", duration: 0.35 }, 0);

        // the next section slides over: the pinned hero drifts down and fades under a veil
        gsap
          .timeline({ scrollTrigger: { trigger: ref.current, start: "bottom bottom", end: "bottom top", scrub: 0 } })
          .to("[data-pin]", { yPercent: 10, ease: "none" }, 0)
          .to("[data-veil]", { opacity: 1, ease: "none" }, 0);

        playHeroIntro(ref.current!, { delay: 0.2, clipOpen: false });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={styles.stage}>
      <div className={`${styles.mark} ${styles.dark}`} data-theme={`${chapter.themePrefix}-dark`} />
      <div className={styles.pin} data-pin="">
        <Marquee text={chapter.title} />
        <div className={hero.visual} data-hero-visual="">
          <Art kind={chapter.art} className={hero.fill} />
        </div>
        <div className={hero.copy} data-hero-copy="">
          <h1>{chapter.hero.lead}</h1>
          <Pill>{chapter.hero.pill}</Pill>
        </div>
        <span className={hero.cue} data-scroll-cue="">
          (Scroll)
        </span>
        <div className={styles.veil} data-veil="" />
      </div>
      <div className={`${styles.mark} ${styles.light}`} data-theme={`${chapter.themePrefix}-light`} />
    </div>
  );
}
