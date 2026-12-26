import type { Diagram as DiagramData } from "@/content/projects";
import styles from "./Diagram.module.css";

/** How a project works, step by step, on top of its artwork. White cards are the steps a person does. */
export function Diagram({ title, steps }: DiagramData) {
  return (
    <div className={styles.diagram}>
      <p className={styles.title}>{title}</p>
      <ol>
        {steps.map(({ by, text }) => (
          <li key={text} className={by === "Person" ? styles.person : undefined}>
            <span className={`wide ${styles.by}`}>{by}</span>
            <span>{text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
