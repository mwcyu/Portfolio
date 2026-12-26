import styles from "./Pill.module.css";

/** Wide caps label in a 1px box whose four sides draw in one after another (see heroIntro). */
export function Pill({ children }: { children: string }) {
  return (
    <span className={`${styles.pill} wide`} data-pill="">
      {children}
      <b className={`${styles.side} ${styles.t}`} data-side="" />
      <b className={`${styles.side} ${styles.r}`} data-side="" />
      <b className={`${styles.side} ${styles.b}`} data-side="" />
      <b className={`${styles.side} ${styles.l}`} data-side="" />
    </span>
  );
}
