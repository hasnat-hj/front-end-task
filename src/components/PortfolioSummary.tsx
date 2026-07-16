import type { PortfolioTotals } from "@/types/onboarding";
import styles from "./PortfolioSummary.module.css";

interface PortfolioSummaryProps {
  totals: PortfolioTotals;
}

export function PortfolioSummary({ totals }: PortfolioSummaryProps) {
  return (
    <section className={styles.summary} aria-labelledby="portfolio-heading">
      <div>
        <p className={styles.eyebrow}>Portfolio onboarding</p>
        <h2 id="portfolio-heading">
          {totals.completedSteps} of {totals.totalSteps} onboarding steps complete
        </h2>
      </div>

      <div className={styles.metrics} aria-label="Portfolio status totals">
        <div>
          <strong>{totals.totalProperties}</strong>
          <span>Properties</span>
        </div>
        <div>
          <strong>{totals.liveProperties}</strong>
          <span>Live</span>
        </div>
        <div>
          <strong>{totals.needsAttention}</strong>
          <span>Need attention</span>
        </div>
      </div>

      <div className={styles.progressArea}>
        <div className={styles.progressMeta}>
          <span>Overall progress</span>
          <strong>{totals.progressPercentage}%</strong>
        </div>
        <div className={styles.progressTrack} aria-hidden="true">
          <span style={{ width: `${totals.progressPercentage}%` }} />
        </div>
      </div>
    </section>
  );
}
