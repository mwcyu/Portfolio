import { gsap } from "./gsap";

export const PRELOADER_KEY = "preloader-seen";

export function shouldPlayPreloader() {
  try {
    return sessionStorage.getItem(PRELOADER_KEY) !== "1";
  } catch {
    return false;
  }
}

/** Covers open one after another while a counter ticks, then the white screen wipes upward. */
export function playPreloader(preloader: HTMLElement, onReveal: () => void) {
  const arts = preloader.querySelectorAll<HTMLElement>("[data-art]");
  const count = preloader.querySelector<HTMLElement>("[data-count]")!;
  const counter = { value: 0 };
  const root = document.documentElement;

  root.style.setProperty("--lock-bg", "#fff");
  root.classList.add("is-locked");

  const tl = gsap.timeline({
    onComplete: () => {
      gsap.set(preloader, { display: "none" });
      root.classList.remove("is-locked");
      try {
        sessionStorage.setItem(PRELOADER_KEY, "1");
      } catch {}
    },
  });

  arts.forEach((art, i) => {
    tl.fromTo(art, { clipPath: "inset(50%)" }, { clipPath: "inset(0%)", duration: 1.1, ease: "power4.out" }, i * 0.5);
    tl.fromTo(art.firstElementChild, { scale: 1.5 }, { scale: 1, duration: 1.5, ease: "power4.out" }, i * 0.5);
  });

  [27, 42, 68, 92, 99].forEach((value, i) => {
    tl.to(
      counter,
      {
        value,
        duration: 0.6,
        ease: "expo.out",
        onUpdate: () => {
          count.textContent = String(Math.round(counter.value));
        },
      },
      i * 0.42,
    );
  });

  tl.to(count, { yPercent: -110, duration: 0.5, ease: "power3.in" }, 2.2)
    .to(preloader, { clipPath: "inset(0 0 100% 0)", duration: 1.2, ease: "power3.inOut" }, 2.5)
    .add(onReveal, 2.9);
}
