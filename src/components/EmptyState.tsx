import styles from "./EmptyState.module.css";

interface EmptyStateProps {
  onReset: () => void;
}

export function EmptyState({ onReset }: EmptyStateProps) {
  return (
    <section className={styles.empty} aria-live="polite">
      <h2>No properties match this filter</h2>
      <p>Try another onboarding status to continue reviewing the portfolio.</p>
      <button type="button" onClick={onReset}>
        Reset filters
      </button>
    </section>
  );
}
