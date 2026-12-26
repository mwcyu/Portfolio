import type { ArchRow, ThemeKey } from "@/content/types";
import styles from "./sections.module.css";

type Props = { title: string; intro: string; rows: ArchRow[]; theme: ThemeKey };

export function ArchTable({ title, intro, rows, theme }: Props) {
  return (
    <section className={`grid ${styles.arch}`} data-theme={theme}>
      <h3>{title}</h3>
      <p className={`${styles.intro} muted`}>{intro}</p>
      <table>
        <thead>
          <tr>
            <th>Part</th>
            <th>
              <span className="sr">Details</span>
            </th>
            <th>Built by</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.part} className={row.sub ? styles.sub : undefined}>
              <td>{row.part}</td>
              <td className="muted">{row.detail}</td>
              <td>{row.owner && <span className={`${styles.own} wide`}>{row.owner}</span>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
