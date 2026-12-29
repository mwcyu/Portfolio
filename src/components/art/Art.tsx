import { useId, type Ref } from "react";
import type { ArtKind } from "@/content/types";
import { motifs } from "./motifs";
import styles from "./Art.module.css";

type ArtProps = { kind: ArtKind; className?: string; ref?: Ref<HTMLDivElement> };

/** A grainy gradient field with a thin white motif: the site's stand-in for photography. */
export function Art({ kind, className, ref }: ArtProps) {
  // useId output contains characters that are awkward inside url(#...), so keep letters and digits only
  const gradientId = `g${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const { colors, markup } = motifs[kind];
  const svg = `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" focusable="false">
    <defs><linearGradient id="${gradientId}" x1="0" y1="0" x2=".35" y2="1">
      <stop offset="0" stop-color="${colors[0]}"/><stop offset=".55" stop-color="${colors[1]}"/><stop offset="1" stop-color="${colors[2]}"/>
    </linearGradient></defs>
    <rect x="-50" y="-50" width="500" height="600" fill="url(#${gradientId})"/>${markup}
  </svg>
  <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" focusable="false" class="${styles.grain}">
    <rect x="-50" y="-50" width="500" height="600" filter="url(#grain)"/>
  </svg>`;

  return (
    <div
      ref={ref}
      className={className ? `${styles.art} ${className}` : styles.art}
      data-art={kind}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
