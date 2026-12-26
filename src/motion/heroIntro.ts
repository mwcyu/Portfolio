import { gsap, SplitText } from "./gsap";

type Options = { delay: number; clipOpen: boolean };

/** The hero entrance: artwork opens (home only), name fades in, lead lines rise, pill draws itself. */
export function playHeroIntro(scope: HTMLElement, { delay, clipOpen }: Options) {
  const tl = gsap.timeline({ delay });

  const art = scope.querySelector("[data-hero-art]");
  if (clipOpen && art) {
    tl.fromTo(
      art,
      { clipPath: "inset(50%)" },
      { clipPath: "inset(0%)", duration: 1.5, ease: "power4.out" },
      0,
    );
  }

  tl.from(scope.querySelectorAll("[data-marquee]"), { autoAlpha: 0, duration: 1.2, ease: "power2.out" }, 0.3);

  // sides are rendered in order top, right, bottom, left
  scope.querySelectorAll("[data-side]").forEach((side, i) => {
    tl.from(side, { [i % 2 ? "scaleY" : "scaleX"]: 0, duration: 0.28, ease: "power2.inOut" }, 0.8 + i * 0.16);
  });
  tl.from(scope.querySelectorAll("[data-pill]"), { color: "transparent", duration: 0.6, ease: "power2.out", clearProps: "color" }, 1);
  tl.from(scope.querySelectorAll("[data-scroll-cue]"), { autoAlpha: 0, duration: 0.8, ease: "power2.out" }, 0.9);

  const heading = scope.querySelector("h1");
  if (heading) {
    SplitText.create(heading, {
      type: "lines",
      mask: "lines",
      linesClass: "line",
      autoSplit: true,
      aria: "none", // see Reveal
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 100,
          skewY: -1,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.09,
          delay: delay + 0.4,
        }),
    });
  }
}
