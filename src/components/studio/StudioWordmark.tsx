import styles from "./StudioShell.module.css";

/** The studio mark also serves as its tab icon. */
export function StudioWordmark() {
  return (
    <span className={styles.signature}>
      <span className={styles.device} aria-hidden="true" />
      <span className={styles.name}>Kumma<span className={styles.labs}>Labs</span></span>
    </span>
  );
}
