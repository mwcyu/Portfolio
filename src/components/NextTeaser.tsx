import Link from "next/link";
import { Art } from "@/components/art/Art";
import { ScrollRing } from "@/components/chrome/ScrollRing";
import type { Chapter, ThemeKey } from "@/content/types";
import { Parallax } from "@/motion/Parallax";
import styles from "./NextTeaser.module.css";

type Props = { chapter: Chapter; theme: ThemeKey };

export function NextTeaser({ chapter, theme }: Props) {
  return (
    <Link href={`/${chapter.slug}`} className={styles.next} data-theme={theme} data-next="">
      <Parallax variant="bleed" className={styles.media}>
        <Art kind={chapter.art} className={styles.fill} />
      </Parallax>
      <div className={styles.shade} />
      <div className={styles.label}>
        <span className={styles.pillNext}>Next</span>
        <span className={styles.title}>{chapter.title}</span>
        <span className={styles.sub}>{chapter.line}</span>
      </div>
      <ScrollRing href={`/${chapter.slug}`} />
    </Link>
  );
}
