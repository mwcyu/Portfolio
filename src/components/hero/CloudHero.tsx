"use client";

import { getImageProps, type StaticImageData } from "next/image";
import { useRef } from "react";
import { home, type HomeCopy } from "@/content/home";
import { site } from "@/content/site";
import { gsap, MOTION, useGSAP } from "@/motion/gsap";
import { Reveal } from "@/motion/Reveal";
import ringTall from "./clouds/ring-tall.webp";
import ringWide from "./clouds/ring.webp";
import skyTall from "./clouds/sky-tall.webp";
import skyWide from "./clouds/sky.webp";
import styles from "./CloudHero.module.css";

const UPRIGHT = "(max-aspect-ratio: 1/1)";
const props = (src: StaticImageData, sizes: string, quality = 75) =>
  getImageProps({ src, sizes, quality, alt: "", loading: "eager" }).props;

// upright screens get their own pictures. Sharp screens
// ask for fewer pixels than they have: the pictures are soft, and full size is over 2 MB
const sky = {
  wide: props(skyWide, "(min-resolution: 1.5dppx) max(60vw, 105vh), max(100vw, 178vh)", 90),
  tall: props(skyTall, "max(100vw, 75vh)", 90),
};
const ring = {
  wide: props(ringWide, "(min-resolution: 1.5dppx) 60vw, 100vw"),
  tall: props(ringTall, "100vw"),
};

/**
 * Back to front. Each ring starts smaller than the one in front, which hides its outer edge, and
 * grows by its own amount. A negative x mirrors the picture so the rings do not look alike.
 */
const RINGS = [
  { size: 0.74, x: 1, grow: 3.4, turn: -7, light: 1 },
  { size: 0.92, x: -1, grow: 3.6, turn: 8, light: 0.74 },
  { size: 1.16, x: 1, grow: 3.8, turn: -10, light: 0.5 },
];

/** The home hero: the page stays put while scrolling flies through three rings of cloud to the Milky Way. */
export function CloudHero({ hero = home.hero }: { hero?: HomeCopy["hero"] }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const flight = gsap.timeline({
          defaults: { ease: "none", duration: 1 },
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.5,
          },
        });
        flight.fromTo("[data-sky]", { scale: 1 }, { scale: 1.14 }, 0);
        gsap.utils.toArray<HTMLElement>("[data-ring]").forEach((el, i) => {
          const { size, x, grow, turn } = RINGS[i];
          flight.fromTo(
            el,
            { scaleX: size * x, scaleY: size, rotation: 0 },
            { scaleX: size * x * grow, scaleY: size * grow, rotation: turn },
            0,
          );
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className={styles.hero} data-theme="night">
      <div className={styles.stage}>
        <picture>
          <source media={UPRIGHT} srcSet={sky.tall.srcSet} sizes={sky.tall.sizes} />
          <img {...sky.wide} alt="" className={styles.sky} data-sky="" />
        </picture>
        {RINGS.map(({ size, x, light }) => (
          <picture key={size}>
            <source media={UPRIGHT} srcSet={ring.tall.srcSet} sizes={ring.tall.sizes} />
            <img
              {...ring.wide}
              alt=""
              className={styles.ring}
              style={{ transform: `scale(${size * x}, ${size})`, filter: `brightness(${light})` }}
              data-ring=""
            />
          </picture>
        ))}
        <div className={styles.ground} />
        <div className={styles.copy}>
          <h1 id="hero-name" className={`serif ${styles.intro}`}>
            {site.name}
          </h1>
          <Reveal as="p" className={`serif ${styles.statement}`}>
            {hero.line}
          </Reveal>
          <p className={`${styles.ctas} ${styles.intro}`}>
            <a className="btn solid" href="#work">
              {hero.primary}
            </a>
            <a className="btn" href={`mailto:${site.email}`}>
              {hero.secondary}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
