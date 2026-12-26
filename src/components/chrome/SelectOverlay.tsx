"use client";

import { useEffect, useRef } from "react";
import { ChapterCard } from "@/components/ChapterCard";
import { chapters } from "@/content/chapters";
import { gsap, MOTION, useGSAP } from "@/motion/gsap";
import styles from "./SelectOverlay.module.css";

type Props = { open: boolean; onClose: () => void };

export function SelectOverlay({ open, onClose }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  // lock the page behind the dialog and take it out of the tab order
  useEffect(() => {
    if (!open) return;
    const frame = document.getElementById("frame");
    document.documentElement.style.setProperty("--lock-bg", "var(--grey)");
    document.documentElement.classList.add("is-locked");
    if (frame) frame.inert = true;
    return () => {
      document.documentElement.classList.remove("is-locked");
      if (frame) frame.inert = false;
    };
  }, [open]);

  useGSAP(
    () => {
      if (!open) return;
      ref.current!.querySelector<HTMLElement>("[data-card]")?.focus({ preventScroll: true });
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        gsap.from("[data-card]", {
          yPercent: 110,
          opacity: 0, // not autoAlpha: visibility:hidden would drop the focus just given to the first card
          duration: 0.86,
          ease: "power3.out",
          stagger: 0.14,
          delay: 0.08,
        });
      });
    },
    { dependencies: [open], scope: ref, revertOnUpdate: true },
  );

  return (
    <div
      ref={ref}
      id="select"
      role="dialog"
      aria-modal="true"
      aria-label="Chapters"
      className={`${styles.select} ${open ? styles.open : ""}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button type="button" className={styles.close} onClick={onClose}>
        Close
      </button>
      <div className={styles.cards}>
        {chapters.map((chapter) => (
          <ChapterCard key={chapter.slug} chapter={chapter} variant="overlay" onClick={onClose} />
        ))}
      </div>
      <p className={styles.hint}>Pick a chapter, or click outside the cards to go back.</p>
    </div>
  );
}
