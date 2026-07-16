import styles from "./LoadingSkeleton.module.css";

interface PropertyGridSkeletonProps {
  cardCount?: number;
}

export function PropertyGridSkeleton({ cardCount = 6 }: PropertyGridSkeletonProps) {
  return (
    <div className={styles.grid} role="status" aria-label="Loading properties">
      {Array.from({ length: cardCount }, (_, index) => (
        <div className={styles.card} key={index} aria-hidden="true">
          <span /><span /><span /><span />
        </div>
      ))}
    </div>
  );
}

export function LoadingSkeleton() {
  return (
    <main className={styles.page} aria-busy="true" aria-label="Loading onboarding dashboard">
      <div className={styles.shell}>
        <div className={styles.topbar}><span /><span /></div>
        <div className={styles.intro}><span /><span /><span /></div>
        <div className={styles.summary}><span /><span /><span /><span /></div>
        <div className={styles.filters}><span /><span /><span /><span /></div>
        <PropertyGridSkeleton />
      </div>
    </main>
  );
}
