import { Cta } from "@/components/sections/Cta";
import { site } from "@/content/site";
import type { ThemeKey } from "@/content/types";
import styles from "./SiteFooter.module.css";

type Props = { title: string; text?: string; id?: string; theme?: ThemeKey };

/** Closing call to action and contact line. Render it after <Main>, so it is the page's footer landmark. */
export function SiteFooter({ title, text, id, theme }: Props) {
  return (
    <footer>
      <Cta title={title} text={text} id={id} theme={theme ?? "home-dark"} />
      <div className={styles.foot} data-theme={theme ?? "grey"}>
        <span className="muted">{site.footer}</span>
        <a className="ul" href={`mailto:${site.email}`}>
          {site.email}
        </a>
      </div>
    </footer>
  );
}
