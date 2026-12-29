import type { ArtKind } from "@/content/types";

// data-a names the parts that src/motion/artTimeline.ts moves
type Motif = { colors: [string, string, string]; markup: string };

const W = 'fill="none" stroke="#fff" stroke-width="1.5"';
const PANE = "rgba(255,255,255,.12)";

function sine(y: number, amp: number, freq: number, phase: number) {
  // starts well off the left edge, so a wave can slide in by one full period
  const points = [];
  for (let x = -260; x <= 420; x += 8) {
    points.push(`${x} ${(y + Math.sin(x * freq + phase) * amp).toFixed(1)}`);
  }
  return `M${points.join(" L")}`;
}

function range(n: number) {
  return Array.from({ length: n }, (_, i) => i);
}

export const motifs: Record<ArtKind, Motif> = {
  hero: {
    colors: ["#f4b38a", "#8a5aa6", "#1f2b5e"],
    markup: `<circle cx="200" cy="230" r="70" fill="#ffe3c2" opacity=".9"/>
      <path d="M-20 330 Q100 280 200 310 T420 300 V520 H-20Z" fill="#2b2a63" opacity=".85"/>
      <path d="M-20 370 Q120 330 240 360 T420 350 V520 H-20Z" fill="#1f2b5e"/>`,
  },
  pages: {
    colors: ["#c9d3f5", "#7d88c9", "#3c467f"],
    markup: `<g ${W}>
      <g data-a="back1"><rect x="118" y="132" width="170" height="230" transform="rotate(-6 200 250)" opacity=".45"/></g>
      <g data-a="back2"><rect x="112" y="128" width="170" height="230" transform="rotate(3 200 250)" opacity=".7"/></g>
      <rect x="115" y="130" width="170" height="230" fill="${PANE}"/>
      <path d="M137 170h126M137 190h126M137 210h100M137 240h126M137 260h126M137 280h60"/>
      <path data-a="cite" d="M137 300h80" stroke-width="5" stroke-opacity=".7"/><circle data-a="page" cx="240" cy="300" r="9"/></g>`,
  },
  plug: {
    colors: ["#bcd6ef", "#5a88b3", "#223f63"],
    markup: `<g ${W}>
      <g data-a="left"><rect x="90" y="200" width="90" height="100" fill="${PANE}"/><circle cx="135" cy="250" r="14"/></g>
      <g data-a="right"><rect x="220" y="200" width="90" height="100" fill="${PANE}"/><path d="M252 235h26M252 250h26M252 265h26"/></g>
      <path data-a="late" d="M180 235h40M180 265h40"/></g>`,
  },
  badge: {
    colors: ["#f2d27e", "#d58d4c", "#8f4a2d"],
    markup: `<g ${W}>
      <g data-a="badge"><path d="M200 110v40"/><rect x="130" y="150" width="140" height="190" rx="4" fill="${PANE}"/>
      <circle cx="200" cy="215" r="30"/><path d="M160 290h80M170 310h60"/><rect x="185" y="140" width="30" height="16" rx="3"/></g></g>`,
  },
  hook: {
    colors: ["#a9d9cc", "#4f9a93", "#23565c"],
    markup: `<g ${W}>
      <g data-a="hook"><path d="M250 -60v260a26 26 0 1 1-52 0v-14"/><path d="M198 186l-8 10"/></g>
      <g data-a="mail"><rect x="120" y="240" width="160" height="110" fill="${PANE}"/><path d="M120 240l80 60 80-60"/></g></g>`,
  },
  letters: {
    colors: ["#f6c0ae", "#d17a86", "#8b3e57"],
    markup: `<g ${W}>
      <rect x="90" y="170" width="140" height="95" opacity=".6"/><path d="M90 170l70 50 70-50" opacity=".6"/>
      <g data-a="sent"><rect x="170" y="245" width="140" height="95" fill="${PANE}"/><path d="M170 245l70 50 70-50"/></g>
      <path d="M150 300 Q150 360 220 370" stroke-dasharray="4 5"/><path data-a="late" d="M212 362l10 8-10 8"/></g>`,
  },
  waves: {
    colors: ["#bfe3a8", "#5e9c73", "#244e3d"],
    markup: `<g ${W}>
      ${range(6)
        .map(
          (i) =>
            `<path data-a="wave" data-period="${((2 * Math.PI) / (0.03 + i * 0.004)).toFixed(1)}" d="${sine(170 + i * 32, 8 + i * 5, 0.03 + i * 0.004, i)}" opacity="${1 - i * 0.13}"/>`,
        )
        .join("")}
      <circle cx="286" cy="150" r="5" fill="#fff"/><circle data-a="ring" cx="286" cy="150" r="16"/><circle data-a="ring" cx="286" cy="150" r="30" opacity=".5"/></g>`,
  },
  cluster: {
    colors: ["#d3ecb8", "#79ad7c", "#2f5a45"],
    markup: `<g fill="#fff">
      ${range(64)
        .map((i) => {
          const g = i % 4;
          const cx = [140, 260, 150, 262][g];
          const cy = [170, 180, 310, 318][g];
          const a = i * 2.4;
          const r = 8 + ((i * 13) % 42);
          return `<circle data-a="dot" cx="${(cx + Math.cos(a) * r).toFixed(1)}" cy="${(cy + Math.sin(a) * r).toFixed(1)}" r="${g === 3 ? 3.5 : 2.5}" opacity="${g === 3 ? 1 : 0.7}"/>`;
        })
        .join("")}
      <circle cx="262" cy="318" r="58" fill="none" stroke="#fff" stroke-dasharray="3 5"/></g>`,
  },
  bubble: {
    colors: ["#f3e2ae", "#a6b784", "#4d6b52"],
    markup: `<g ${W}>
      <path d="M110 150h180v130H190l-40 36v-36h-40z" fill="${PANE}"/>
      <path data-a="late" d="M135 190h130"/><path data-a="late" d="M135 215h130"/><path data-a="late" d="M135 240h80"/><path data-a="plus" d="M280 320v40M260 340h40"/></g>`,
  },
  leaf: {
    colors: ["#f5c89d", "#d9804f", "#8f3d2c"],
    markup: `<g ${W}>
      <path data-a="leaf" d="M200 380C110 320 110 190 200 110c90 80 90 210 0 270z" fill="${PANE}"/>
      <path data-a="late" d="M200 400V140M200 200l-35-30M200 250l-45-35M200 300l-40-30M200 225l38-32M200 275l44-34"/></g>`,
  },
  calendar: {
    colors: ["#d4c3f3", "#8a6cc4", "#4a2f78"],
    markup: `<g ${W}>
      ${range(20)
        .map((i) => {
          const x = 110 + (i % 5) * 38;
          const y = 160 + Math.floor(i / 5) * 42;
          const filled = [2, 6, 7, 13, 17].includes(i) ? 'data-a="day" fill="#fff" fill-opacity=".85"' : "";
          return `<rect x="${x}" y="${y}" width="28" height="28" ${filled}/>`;
        })
        .join("")}
      <path d="M110 140h180"/></g>`,
  },
  rack: {
    colors: ["#b6cde0", "#5f7f9f", "#26374d"],
    markup: `<g ${W}>
      <rect x="130" y="110" width="140" height="280"/>
      ${range(6)
        .map(
          (i) =>
            `<g data-a="unit"><rect x="142" y="${124 + i * 44}" width="116" height="32" fill="rgba(255,255,255,.1)"/><circle data-a="led" cx="160" cy="${140 + i * 44}" r="3" fill="#fff"/><path d="M200 ${140 + i * 44}h44"/></g>`,
        )
        .join("")}</g>`,
  },
  window: {
    colors: ["#6a6f9e", "#2f2b4a", "#141218"],
    markup: `<rect x="135" y="160" width="130" height="170" fill="#ffcb7a" opacity=".92"/>
      <rect x="135" y="160" width="130" height="170" fill="#ffcb7a" opacity=".45" filter="blur(18px)"/>
      <g ${W} stroke="#2b2433" stroke-width="6"><path d="M200 160v170M135 245h130"/></g>
      <rect x="135" y="160" width="130" height="170" ${W}/>`,
  },
  folders: {
    colors: ["#b6cde0", "#5f7f9f", "#26374d"],
    markup: `<g ${W}>${range(4)
      .map(
        (i) => `<path data-a="folder" d="M${100 + i * 12} ${122 + i * 40}h60l14 16h110v110h-184z" fill="${PANE}"/>`,
      )
      .join("")}</g>`,
  },
  key: {
    colors: ["#f6c0ae", "#b8688a", "#5b2f55"],
    markup: `<g ${W}>
      <g data-a="key"><circle cx="160" cy="220" r="44" fill="${PANE}"/><circle cx="160" cy="220" r="14"/>
      <path d="M191 251l94 94M255 315l20-20M275 335l18-18"/></g></g>`,
  },
  bars: {
    colors: ["#d9dce4", "#8d95a8", "#3d4356"],
    markup: `<g ${W}>${[60, 90, 74, 120, 150, 132, 176]
      .map(
        (h, i) =>
          `<rect data-a="bar" x="${96 + i * 31}" y="${350 - h}" width="20" height="${h}" fill="${PANE}"/>`,
      )
      .join("")}
      <path d="M90 350h230"/><path data-a="late" d="M106 270l31-24 31 12 31-44 31-28 31 14 31-46"/></g>`,
  },
  frames: {
    colors: ["#f2d27e", "#c98a5c", "#6b3a4a"],
    markup: `<g ${W}>
      <rect x="100" y="150" width="130" height="130" opacity=".6"/><g data-a="copy"><rect x="170" y="220" width="130" height="130" fill="${PANE}"/>
      <path d="M170 325l40-45 30 32 22-20 38 40"/><circle cx="266" cy="254" r="11"/></g></g>`,
  },
  pipe: {
    colors: ["#bcd6ef", "#5a78b3", "#262f63"],
    markup: `<g ${W}>${[110, 200, 290]
      .map(
        (x) =>
          `<circle cx="${x}" cy="250" r="24" fill="${PANE}"/><path data-a="check" d="M${x - 9} 250l7 7 12-13"/>`,
      )
      .join("")}
      <path data-a="link" d="M134 250h42"/><path data-a="link" d="M224 250h42"/></g>`,
  },
  blocks: {
    colors: ["#f5c89d", "#cf7a5a", "#7a3440"],
    markup: `<g ${W}>
      <path data-a="top" d="M200 130l70 40v80l-70 40-70-40v-80zM130 170l70 40 70-40M200 210v80" fill="${PANE}"/>
      <path d="M130 290l70 40 70-40M130 325l70 40 70-40" opacity=".6"/></g>`,
  },
  nodes: {
    colors: ["#a9d9cc", "#4f8a9a", "#23405c"],
    markup: `<g ${W}>
      <path data-a="late" d="M200 160l-80 90M200 160l80 90M120 250h160M120 250l80 90M280 250l-80 90"/>
      <g fill="#4f8a9a"><circle data-a="node" cx="200" cy="160" r="18"/><circle data-a="node" cx="120" cy="250" r="18"/><circle data-a="node" cx="280" cy="250" r="18"/><circle data-a="node" cx="200" cy="340" r="18"/></g></g>`,
  },
  ticket: {
    colors: ["#f3e2ae", "#c99a55", "#6b4a2d"],
    markup: `<g ${W}>
      <path d="M90 170h220v38a17 17 0 0 0 0 34v38H90v-38a17 17 0 0 0 0-34z" fill="${PANE}"/>
      <path d="M250 170v110" stroke-dasharray="4 6"/><path d="M120 205h90M120 225h90M120 245h55"/>
      <path data-a="arrow" d="M200 280v46M192 318l8 8 8-8"/><circle cx="200" cy="352" r="22" fill="${PANE}"/><path data-a="late" d="M191 352l7 7 12-13"/></g>`,
  },
};
