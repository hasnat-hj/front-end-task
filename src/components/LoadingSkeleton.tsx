import styles from "./LoadingSkeleton.module.css";

export function LoadingSkeleton() {
  return (
    <div className={styles.wrap} aria-label="Loading onboarding dashboard">
      <div className={styles.summary}>
        <span />
        <span />
        <span />
      </div>
      <div className={styles.grid}>
        {[0, 1, 2].map((item) => (
          <div className={styles.card} key={item}>
            <span />
            <span />
            <span />
            <span />
          </div>
        ))}
      </div>
    </div>
  );
}
