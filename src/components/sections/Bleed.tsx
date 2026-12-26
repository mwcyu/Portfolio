import { Art } from "@/components/art/Art";
import type { ArtKind, ThemeKey } from "@/content/types";
import { Parallax } from "@/motion/Parallax";
import styles from "./sections.module.css";

type Props = { art: ArtKind; theme: ThemeKey };

export function Bleed({ art, theme }: Props) {
  return (
    <section className={styles.bleed} data-theme={theme}>
      <Parallax variant="bleed" className={styles.bleedMedia}>
        <Art kind={art} className={styles.fill} />
      </Parallax>
    </section>
  );
}
