"use client";

import { useEffect } from "react";

import { formatDisplayDate } from "@/lib/dates";
import { getPropertyProgress, normalizeSteps } from "@/lib/onboarding";
import type { OnboardingStepDefinition, Property } from "@/types/onboarding";
import { StatusBadge } from "./StatusBadge";
import styles from "./PropertyDrawer.module.css";

interface PropertyDrawerProps {
  property: Property;
  definitions: OnboardingStepDefinition[];
  onClose: () => void;
}

export function PropertyDrawer({ property, definitions, onClose }: PropertyDrawerProps) {
  const steps = normalizeSteps(definitions, property.steps);
  const progress = getPropertyProgress(property, definitions);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  return (
    <div className={styles.overlay} role="presentation" onMouseDown={onClose}>
      <aside
        className={styles.drawer}
        role="dialog"
        aria-modal="true"
        aria-labelledby="property-drawer-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>Property onboarding</p>
            <h2 id="property-drawer-title">{property.name}</h2>
            <p className={styles.meta}>
              {property.location} · {property.bedrooms} bedrooms · Target{" "}
              {formatDisplayDate(property.targetGoLiveDate)}
            </p>
          </div>
          <button className={styles.closeButton} type="button" onClick={onClose} aria-label="Close">
            ×
          </button>
        </header>

        <section className={styles.progressPanel} aria-label="Property progress">
          <StatusBadge status={progress.status} variant="property" />
          <div className={styles.progressCopy}>
            <span>
              {progress.completed} of {progress.total} steps complete
            </span>
            <strong>{progress.percentage}%</strong>
          </div>
          <div className={styles.progressTrack} aria-hidden="true">
            <span style={{ width: `${progress.percentage}%` }} />
          </div>
        </section>

        <ol className={styles.steps}>
          {steps.map((step) => (
            <li className={styles.step} key={step.id}>
              <div className={styles.stepOrder}>{step.order}</div>
              <div className={styles.stepBody}>
                <div className={styles.stepTitleRow}>
                  <h3>{step.label}</h3>
                  <StatusBadge status={step.status} />
                </div>
                {step.note ? <p className={styles.note}>{step.note}</p> : null}
              </div>
            </li>
          ))}
        </ol>
      </aside>
    </div>
  );
}
