import styles from "./SkipLink.module.css";

/** The page's main landmark. Each page renders its own so a page can put a footer after it. */
export function Main({ children }: { children: React.ReactNode }) {
  return (
    <main id="main" tabIndex={-1} className={styles.main}>
      {children}
    </main>
  );
}
