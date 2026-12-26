import type { ThemeKey } from "@/content/types";
import { Reveal } from "@/motion/Reveal";
import styles from "./sections.module.css";

type Props = { title: string; text: string; theme: ThemeKey };

export function ChapterHead({ title, text, theme }: Props) {
  return (
    <section className={styles.chapterHead} data-theme={theme}>
      <div className="hairline" />
      <Reveal as="h2" className="serif">
        {title}
      </Reveal>
      <Reveal as="p" className="muted">
        {text}
      </Reveal>
    </section>
  );
}
