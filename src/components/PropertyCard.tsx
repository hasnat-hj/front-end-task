import Image from "next/image";

import { formatDisplayDate } from "@/lib/dates";
import { getPropertyProgress } from "@/lib/onboarding";
import type { OnboardingStepDefinition, Property } from "@/types/onboarding";
import { StatusBadge } from "./StatusBadge";
import styles from "./PropertyCard.module.css";

interface PropertyCardProps {
  property: Property;
  definitions: OnboardingStepDefinition[];
  onSelect: (property: Property) => void;
}

export function PropertyCard({ property, definitions, onSelect }: PropertyCardProps) {
  const progress = getPropertyProgress(property, definitions);
  const hasImage = property.image.trim().length > 0;

  return (
    <article className={styles.card} data-property-id={property.id}>
      <div className={styles.media}>
        {hasImage ? (
          <Image src={property.image} alt="" fill sizes="(max-width: 760px) 100vw, 33vw" />
        ) : (
          <div className={styles.imageFallback}>
            <span>Property image coming soon</span>
          </div>
        )}
      </div>

      <div className={styles.content}>
        <div className={styles.titleRow}>
          <h3 className={styles.propertyName}>{property.name}</h3>
          <StatusBadge status={progress.status} variant="property" />
        </div>

        <p className={styles.meta}>
          {property.location} · {property.bedrooms} bedrooms
        </p>

        <div className={styles.progressBlock}>
          <div className={styles.progressCopy}>
            <span>
              {progress.completed} of {progress.total} steps complete
            </span>
            <strong>{progress.percentage}%</strong>
          </div>
          <div className={styles.progressTrack} aria-hidden="true">
            <span style={{ width: `${progress.percentage}%` }} />
          </div>
        </div>

        <div className={styles.footer}>
          <div>
            <span className={styles.footerLabel}>Owner actions</span>
            <strong>{progress.actionRequired}</strong>
          </div>
          <div>
            <span className={styles.footerLabel}>Target go-live</span>
            <strong>{formatDisplayDate(property.targetGoLiveDate)}</strong>
          </div>
        </div>

        <button
          className={styles.button}
          data-property-action={property.id}
          type="button"
          onClick={() => onSelect(property)}
        >
          View onboarding
        </button>
      </div>
    </article>
  );
}
