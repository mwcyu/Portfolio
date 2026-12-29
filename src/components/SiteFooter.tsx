import { Cta } from "@/components/sections/Cta";
import { Sunrise } from "@/motion/Sunrise";
import { site } from "@/content/site";
import type { ThemeKey } from "@/content/types";
import styles from "./SiteFooter.module.css";

type Props = { title: string; id?: string; theme?: ThemeKey };

/** Closing call to action and contact line. Render it after <Main>, so it is the page's footer landmark. */
export function SiteFooter({ title, id, theme }: Props) {
  const dawn = theme === "sky-dawn";
  return (
    <footer>
      <Cta title={title} id={id} theme={theme ?? "home-dark"} backdrop={dawn && <Sunrise />} />
      <div className={`${styles.foot} ${dawn ? styles.ground : ""}`} data-theme={theme ?? "grey"}>
        <span className="muted">{site.footer}</span>
        <a className="ul" href={`mailto:${site.email}`}>
          {site.email}
        </a>
      </div>
    </footer>
  );
}
