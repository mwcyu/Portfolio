import type { ThemeKey } from "@/content/types";
import { site } from "@/content/site";
import { Reveal } from "@/motion/Reveal";
import styles from "./sections.module.css";

type Props = { title: string; text?: string; id?: string; theme: ThemeKey };

export function Cta({ title, text, id, theme }: Props) {
  return (
    <section className={styles.cta} id={id} data-theme={theme}>
      <div className="hairline" />
      <Reveal as="h2" className="serif">
        {title}
      </Reveal>
      {text && <p className="muted">{text}</p>}
      <div className={styles.links}>
        <a className="ul" href={`mailto:${site.email}`}>
          Email me
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M2 8h11M9 4l4 4-4 4" />
          </svg>
        </a>
        {site.resume && (
          <a className="ul" href={site.resume}>
            Résumé (PDF)
          </a>
        )}
        <a className="ul" href={site.github}>
          GitHub
        </a>
        <a className="ul" href={site.linkedin}>
          LinkedIn
        </a>
      </div>
    </section>
  );
}
