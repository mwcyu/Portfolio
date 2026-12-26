"use client";

import { useRef } from "react";
import { Art } from "@/components/art/Art";
import { gsap, MOTION, REDUCED, useGSAP } from "@/motion/gsap";
import { playHeroIntro } from "@/motion/heroIntro";
import { playPreloader, shouldPlayPreloader } from "@/motion/preloader";
import { Marquee } from "./Marquee";
import { Pill } from "./Pill";
import { Preloader } from "./Preloader";
import styles from "./Hero.module.css";

type Props = { name: string; lead: string; pill: string };

export function HomeHero({ name, lead, pill }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const scope = ref.current!;
      const preloader = scope.querySelector<HTMLElement>("[data-preloader]")!;
      const mm = gsap.matchMedia();

      mm.add({ motion: MOTION, reduceMotion: REDUCED }, (context) => {
        if (context.conditions!.reduceMotion) return; // CSS already hides the preloader

        if (shouldPlayPreloader()) {
          // no contextSafe here: GSAP already runs timeline callbacks in their context, and wrapping makes a cycle
          playPreloader(preloader, () => playHeroIntro(scope, { delay: 0, clipOpen: true }));
        } else {
          gsap.set(preloader, { display: "none" });
          playHeroIntro(scope, { delay: 0.2, clipOpen: true });
        }

        // leaving the page mid-preloader reverts its timeline before onComplete can unlock
        return () => document.documentElement.classList.remove("is-locked");
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={styles.hero} data-theme="home-dark">
      <Preloader />
      <Marquee text={name} />
      <div className={styles.visual} data-hero-visual="">
        <div className={styles.fill} data-hero-art="">
          <Art kind="hero" className={styles.fill} />
        </div>
      </div>
      <div className={styles.copy} data-hero-copy="">
        <h1>{lead}</h1>
        <Pill>{pill}</Pill>
      </div>
      <span className={styles.cue} data-scroll-cue="">
        (Scroll)
      </span>
    </div>
  );
}
