import type { ArtKind } from "@/content/types";
import { gsap } from "./gsap";

type Timeline = gsap.core.Timeline;
type Parts = (name: string) => SVGGeometryElement[];

const POP = "back.out(1.7)";

/** Draws strokes from start to end. Lengths are out of 100, because GSAP rounds small pixel values. */
function draw(tl: Timeline, els: Element[], at: number, duration = 0.9, stagger = 0.05) {
  if (!els.length) return;
  // not part of the timeline: a paused timeline skips its set() calls, and the line would show before it is drawn
  gsap.set(els, { attr: { pathLength: 100 }, strokeDasharray: "101 200" });
  tl.fromTo(
    els,
    { strokeDashoffset: 101 },
    { strokeDashoffset: 0, duration, stagger, ease: "power2.inOut" },
    at,
  );
}

/**
 * What each project does, in one short gesture. Times are in seconds from the first stroke;
 * everything ends in the still artwork's own position. Origins are in the 400 x 500 artwork's units.
 */
const acts: Partial<Record<ArtKind, (tl: Timeline, part: Parts) => void>> = {
  // the sheets fan out and a highlight runs down the page to the passage it cites
  pages(tl, part) {
    tl.from(part("back1"), { rotation: 6, svgOrigin: "200 250", duration: 0.9, ease: POP }, 0.6);
    tl.from(part("back2"), { rotation: -3, svgOrigin: "200 250", duration: 0.9, ease: POP }, 0.6);
    tl.from(part("cite"), { y: -130, duration: 1.3, ease: "power2.inOut" }, 0.9);
    tl.from(part("page"), { scale: 0, transformOrigin: "50% 50%", duration: 0.5, ease: POP }, 2.1);
  },
  // the hook drops in and lifts the email out
  hook(tl, part) {
    const [hook, mail] = [part("hook"), part("mail")];
    tl.fromTo(hook, { y: -200 }, { y: 45, duration: 0.8, ease: "power2.inOut" }, 0.5);
    tl.to(hook, { y: 0, duration: 0.9, ease: POP }, 1.35);
    tl.from(mail, { y: 45, duration: 0.9, ease: POP }, 1.35);
    tl.fromTo(
      mail,
      { rotation: 0, svgOrigin: "200 215" },
      { keyframes: { rotation: [0, -6, 4, -2, 0] }, duration: 1.4, ease: "none" },
      1.35,
    );
  },
  // the reply is written line by line, then gets its improvement
  bubble(tl, part) {
    draw(tl, part("late"), 0.7, 0.5, 0.35);
    tl.from(
      part("plus"),
      { scale: 0, rotation: -180, transformOrigin: "50% 50%", duration: 0.7, ease: POP },
      1.9,
    );
  },
  // the signals run through and settle while the receiver picks one up
  waves(tl, part) {
    tl.from(
      part("wave"),
      { x: (_, el: SVGElement) => -Number(el.dataset.period), duration: 3, ease: "power2.out" },
      0,
    );
    tl.from(
      part("ring"),
      {
        scale: 0.2,
        autoAlpha: 0,
        transformOrigin: "50% 50%",
        duration: 0.8,
        stagger: 0.2,
        repeat: 1,
      },
      0.9,
    );
  },
  // access is passed from one mailbox to the other
  letters(tl, part) {
    tl.from(part("sent"), { x: -80, y: -75, duration: 1, ease: "power3.inOut" }, 0.7);
    draw(tl, part("late"), 1.6, 0.4);
  },
  // the folders are filed one by one
  folders(tl, part) {
    tl.from(
      part("folder"),
      { x: (i) => -12 * i, y: (i) => -40 * i, duration: 0.9, stagger: 0.12, ease: POP },
      0.7,
    );
  },
  plug(tl, part) {
    tl.from(part("left"), { x: -45, duration: 0.8, ease: "power3.inOut" }, 0.6);
    tl.from(part("right"), { x: 45, duration: 0.8, ease: "power3.inOut" }, 0.6);
    draw(tl, part("late"), 1.3, 0.4);
  },
  badge(tl, part) {
    tl.from(
      part("badge"),
      { rotation: 16, svgOrigin: "200 110", duration: 2.4, ease: "elastic.out(1, 0.35)" },
      0.4,
    );
  },
  ticket(tl, part) {
    tl.from(part("arrow"), { y: -24, duration: 0.6, ease: POP }, 0.9);
    draw(tl, part("late"), 1.4, 0.4);
  },
  // scattered requests gather into groups
  cluster(tl, part) {
    tl.from(
      part("dot"),
      {
        x: (i) => Math.sin(i * 5) * 110,
        y: (i) => Math.cos(i * 7) * 130,
        duration: 1.4,
        stagger: 0.008,
        ease: "power3.inOut",
      },
      0,
    );
  },
  key(tl, part) {
    tl.from(part("key"), { rotation: -90, svgOrigin: "160 220", duration: 1.1, ease: POP }, 0.6);
  },
  bars(tl, part) {
    tl.from(
      part("bar"),
      { scaleY: 0, transformOrigin: "50% 100%", duration: 0.8, stagger: 0.07, ease: "power3.out" },
      0.2,
    );
    draw(tl, part("late"), 1, 1);
  },
  leaf(tl, part) {
    tl.from(
      part("leaf"),
      { scale: 0.3, svgOrigin: "200 380", duration: 1.2, ease: "power3.out" },
      0,
    );
    draw(tl, part("late"), 0.7, 1);
  },
  frames(tl, part) {
    tl.from(part("copy"), { x: -70, y: -70, duration: 0.9, ease: "power3.inOut" }, 0.7);
  },
  calendar(tl, part) {
    tl.from(part("day"), { fillOpacity: 0, duration: 0.35, stagger: 0.18 }, 0.9);
  },
  rack(tl, part) {
    tl.from(part("unit"), { x: 130, duration: 0.7, stagger: 0.08, ease: "power3.out" }, 0.3);
    tl.from(part("led"), { autoAlpha: 0.1, duration: 0.3, stagger: 0.12, repeat: 1 }, 1.1);
  },
  // each stage passes before the next one starts
  pipe(tl, part) {
    const links = part("link");
    part("check").forEach((check, i) => {
      draw(tl, [check], 0.7 + i * 0.6, 0.3);
      if (links[i]) draw(tl, [links[i]], 1 + i * 0.6, 0.3);
    });
  },
  blocks(tl, part) {
    tl.from(part("top"), { y: -90, duration: 0.9, ease: "bounce.out" }, 0.6);
  },
  nodes(tl, part) {
    tl.from(
      part("node"),
      { scale: 0, transformOrigin: "50% 50%", duration: 0.6, stagger: 0.12, ease: POP },
      0,
    );
    draw(tl, part("late"), 0.6, 1);
  },
};

/** Parts whose own gesture brings them in, so the opening strokes leave them alone. */
const OWN_ENTRANCE = new Set(["late", "check", "link", "ring", "dot", "led"]);

/** The paused timeline for one artwork, already showing its first frame. */
export function buildArtTimeline(art: HTMLElement, kind: ArtKind) {
  const part: Parts = (name) => gsap.utils.toArray(art.querySelectorAll(`[data-a="${name}"]`));
  const tl = gsap.timeline({ paused: true });

  const lines = gsap.utils
    .toArray<SVGElement>(art.querySelectorAll("path, rect, circle"))
    .filter((el) => el.closest('[stroke="#fff"]') && !OWN_ENTRANCE.has(el.dataset.a ?? ""));
  const dashed = lines.filter((el) => el.hasAttribute("stroke-dasharray"));
  const solid = lines.filter((el) => !dashed.includes(el));
  const panes = solid.filter((el) => el.hasAttribute("fill") && el.dataset.a !== "day");

  draw(tl, solid, 0);
  if (panes.length) tl.from(panes, { fillOpacity: 0, duration: 0.6 }, 0.5);
  if (dashed.length) tl.from(dashed, { autoAlpha: 0, duration: 0.6 }, 1.1);
  acts[kind]?.(tl, part);
  return tl;
}
