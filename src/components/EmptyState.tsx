import { Building2, RotateCcw } from "lucide-react";

import styles from "./EmptyState.module.css";

interface EmptyStateProps {
  isPortfolioEmpty?: boolean;
  onReset: () => void;
}

export function EmptyState({ isPortfolioEmpty = false, onReset }: EmptyStateProps) {
  return (
    <section className={styles.empty} aria-live="polite">
      <span className={styles.icon} aria-hidden="true"><Building2 size={24} /></span>
      <h2>{isPortfolioEmpty ? "No properties yet" : "No properties match this status"}</h2>
      <p>
        {isPortfolioEmpty
          ? "New properties will appear here when onboarding begins."
          : "Choose another status to continue reviewing your portfolio."}
      </p>
      {!isPortfolioEmpty ? (
        <button type="button" onClick={onReset}>
          <RotateCcw size={16} aria-hidden="true" />
          Reset filters
        </button>
      ) : null}
    </section>
  );
}
