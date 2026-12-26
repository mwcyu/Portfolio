"use client";

import styles from "./SkipLink.module.css";

export function SkipLink() {
  return (
    <a
      className={styles.skip}
      href="#main"
      // Lenis handles same-page #hash clicks, so the browser does not move focus by itself
      onClick={() => document.getElementById("main")?.focus({ preventScroll: true })}
    >
      Skip to content
    </a>
  );
}
