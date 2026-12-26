import type { FlowStep, ThemeKey } from "@/content/types";
import styles from "./sections.module.css";

type Props = { title: string; steps: FlowStep[]; failure?: string; theme: ThemeKey };

const LABEL: Record<FlowStep["kind"], string> = {
  trigger: "Trigger",
  step: "Step",
  llm: "LLM",
  human: "Person",
  result: "Result",
};

export function Flow({ title, steps, failure, theme }: Props) {
  return (
    <section className={`grid ${styles.flow}`} data-theme={theme}>
      <h3>{title}</h3>
      <ol>
        {steps.map((step, i) => (
          <li key={step.text} className={step.kind === "human" ? styles.human : undefined}>
            <span className={`${styles.kind} wide`}>
              {i + 1} {LABEL[step.kind]}
            </span>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
      {failure && (
        <p className={`${styles.fail} muted`}>
          <strong>If it fails:</strong> {failure}
        </p>
      )}
    </section>
  );
}
