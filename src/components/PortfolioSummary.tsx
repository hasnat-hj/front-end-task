import { Building2, CalendarClock, CircleCheckBig, TriangleAlert } from "lucide-react";

import type { PortfolioTotals } from "@/types/onboarding";
import styles from "./PortfolioSummary.module.css";

interface PortfolioSummaryProps {
  totals: PortfolioTotals;
}

export function PortfolioSummary({ totals }: PortfolioSummaryProps) {
  return (
    <section className={styles.summary} aria-labelledby="portfolio-heading">
      <div className={styles.overview}>
        <p className={styles.eyebrow}>Portfolio readiness</p>
        <h2 id="portfolio-heading">{totals.progressPercentage}% ready for market</h2>
        <p>
          {totals.completedSteps} of {totals.totalSteps} onboarding steps are approved.
        </p>

        <div
          className={styles.progressTrack}
          role="progressbar"
          aria-label="Overall portfolio progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={totals.progressPercentage}
        >
          <span style={{ width: `${totals.progressPercentage}%` }} />
        </div>
      </div>

      <div className={styles.metrics} aria-label="Portfolio status totals">
        <div className={styles.metric}>
          <Building2 size={20} aria-hidden="true" />
          <strong>{totals.totalProperties}</strong>
          <span>Properties</span>
        </div>
        <div className={styles.metric}>
          <CircleCheckBig size={20} aria-hidden="true" />
          <strong>{totals.liveProperties}</strong>
          <span>Live</span>
        </div>
        <div className={styles.metric}>
          <TriangleAlert size={20} aria-hidden="true" />
          <strong>{totals.needsAttention}</strong>
          <span>Need action</span>
        </div>
        <div className={styles.metric}>
          <CalendarClock size={20} aria-hidden="true" />
          <strong>{totals.overdueProperties}</strong>
          <span>Past target</span>
        </div>
      </div>
    </section>
  );
}
