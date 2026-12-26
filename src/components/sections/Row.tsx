import Link from "next/link";
import { Art } from "@/components/art/Art";
import { Diagram } from "@/components/art/Diagram";
import type { Diagram as DiagramData } from "@/content/projects";
import type { ArtKind, ThemeKey } from "@/content/types";
import { Parallax } from "@/motion/Parallax";
import { Reveal } from "@/motion/Reveal";
import styles from "./sections.module.css";

type Props = {
  id?: string;
  art: ArtKind;
  /** drawn over the artwork in place of its motif */
  diagram?: DiagramData;
  title: [string, string];
  body: string;
  made: string;
  fact?: string;
  whose?: string;
  link?: { href: string; label: string };
  alt?: boolean;
  small?: boolean;
  theme: ThemeKey;
};

export function Row({
  id,
  art,
  diagram,
  title,
  body,
  made,
  fact,
  whose,
  link,
  alt,
  small,
  theme,
}: Props) {
  const className = ["grid", styles.row, alt ? styles.alt : "", small ? styles.small : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={className} id={id} data-theme={theme}>
      <figure className={styles.figure}>
        <Parallax variant="row" className={styles.media}>
          <Art kind={art} className={styles.fill} plain={!!diagram} />
        </Parallax>
        {diagram && <Diagram {...diagram} />}
      </figure>
      <div className={styles.copy}>
        <Reveal as="h3">
          {title[0]}
          {title[1] && (
            <>
              {/* the space keeps the heading's text "Voice dictation", not "Voicedictation" */}{" "}
              <br />
              {title[1]}
            </>
          )}
        </Reveal>
        {whose && <p className={`${styles.whose} muted`}>{whose}</p>}
        {fact && <span className={`${styles.fact} wide`}>{fact}</span>}
        <Reveal as="p">{body}</Reveal>
        {/* outside Reveal, so SplitText leaves the link element alone */}
        {link && (
          <p>
            {link.href.startsWith("/") ? (
              <Link className="ul" href={link.href}>
                {link.label}
              </Link>
            ) : (
              <a className="ul" href={link.href}>
                {link.label}
              </a>
            )}
          </p>
        )}
        <p className={`${styles.made} muted`}>{made}</p>
      </div>
    </section>
  );
}
