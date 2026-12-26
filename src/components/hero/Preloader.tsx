import { Art } from "@/components/art/Art";
import type { ArtKind } from "@/content/types";
import styles from "./Preloader.module.css";

const COVERS: ArtKind[] = ["pages", "waves", "leaf", "hero"];

/** Markup only; HomeHero decides whether to play it (see motion/preloader.ts). */
export function Preloader() {
  return (
    <div className={styles.preloader} aria-hidden="true" data-preloader="">
      {/* without JavaScript nothing would ever remove the preloader, so hide it */}
      <noscript>
        <style>{"[data-preloader]{display:none}"}</style>
      </noscript>
      <div className={styles.square}>
        {COVERS.map((kind) => (
          <Art key={kind} kind={kind} className={styles.art} />
        ))}
      </div>
      <div className={styles.count}>
        <span data-count="">0</span>
      </div>
    </div>
  );
}
