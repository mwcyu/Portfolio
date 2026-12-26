import type { ThemeKey } from "@/content/types";
import styles from "./sections.module.css";

type Props = { items: { value: string; label: string }[]; theme: ThemeKey };

export function FactsRow({ items, theme }: Props) {
  return (
    <section className={styles.facts} data-theme={theme}>
      {items.map((item) => (
        <div key={item.label}>
          <strong>{item.value}</strong>
          <span className="muted">{item.label}</span>
        </div>
      ))}
    </section>
  );
}
