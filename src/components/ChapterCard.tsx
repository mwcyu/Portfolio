import Link from "next/link";
import type { CSSProperties } from "react";
import { Art } from "@/components/art/Art";
import type { Chapter } from "@/content/types";
import styles from "./ChapterCard.module.css";

type Props = {
  chapter: Chapter;
  variant: "home" | "overlay";
  onClick?: () => void;
};

export function ChapterCard({ chapter, variant, onClick }: Props) {
  return (
    <Link
      href={`/${chapter.slug}`}
      className={`${styles.card} ${styles[variant]}`}
      style={{ "--c": chapter.color } as CSSProperties}
      onClick={onClick}
      data-card=""
    >
      <span className={styles.top}>
        <span className={styles.mark} aria-hidden="true">
          MY
        </span>
        <span className={styles.title}>{chapter.title}</span>
        <span className={styles.line}>{chapter.line}</span>
      </span>
      <Art kind={chapter.art} className={styles.art} />
    </Link>
  );
}
