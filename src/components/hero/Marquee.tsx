import styles from "./Marquee.module.css";

/** A huge name scrolling behind the hero. 8 copies: 4 visible, 4 to loop into. */
export function Marquee({ text }: { text: string }) {
  return (
    <div className={styles.marquee} aria-hidden="true" data-marquee="">
      <div className={styles.track}>
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i}>{text}</span>
        ))}
      </div>
    </div>
  );
}
