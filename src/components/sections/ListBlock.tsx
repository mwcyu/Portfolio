import type { ThemeKey } from "@/content/types";
import styles from "./sections.module.css";

type Props = { title: string; heading?: "h2"; items: { term: string; detail: string }[]; theme: ThemeKey };

export function ListBlock({ title, heading, items, theme }: Props) {
  const Heading = heading ?? "h3";
  return (
    <section className={`grid ${styles.list}`} data-theme={theme}>
      <Heading>{title}</Heading>
      <ul>
        {items.map((item) => (
          <li key={item.term}>
            <strong>{item.term}</strong>
            <span className="muted">{item.detail}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
