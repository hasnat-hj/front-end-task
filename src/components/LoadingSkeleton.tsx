import styles from "./LoadingSkeleton.module.css";

export function LoadingSkeleton() {
  return (
    <main className={styles.page} aria-busy="true" aria-label="Loading onboarding dashboard">
      <div className={styles.shell}>
        <div className={styles.topbar}><span /><span /></div>
        <div className={styles.intro}><span /><span /><span /></div>
        <div className={styles.summary}><span /><span /><span /><span /></div>
        <div className={styles.filters}><span /><span /><span /><span /></div>
        <div className={styles.grid}>
          {[0, 1, 2, 3, 4, 5].map((item) => (
            <div className={styles.card} key={item}>
              <span /><span /><span /><span />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
