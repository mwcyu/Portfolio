import type { ThemeKey } from "@/content/types";
import { Reveal } from "@/motion/Reveal";
import styles from "./sections.module.css";

type Props = { text: string; theme: ThemeKey };

export function Lead({ text, theme }: Props) {
  return (
    <section className={styles.lead} data-theme={theme}>
      <Reveal as="p">{text}</Reveal>
    </section>
  );
}
