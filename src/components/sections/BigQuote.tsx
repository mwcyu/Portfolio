import type { ThemeKey } from "@/content/types";
import { Reveal } from "@/motion/Reveal";
import styles from "./sections.module.css";

type Props = { text: string; caption: string; theme: ThemeKey };

export function BigQuote({ text, caption, theme }: Props) {
  return (
    <section className={styles.quote} data-theme={theme}>
      <figure>
        <Reveal as="blockquote">{text}</Reveal>
        <figcaption className="muted">{caption}</figcaption>
      </figure>
    </section>
  );
}
