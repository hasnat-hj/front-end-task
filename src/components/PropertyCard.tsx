import { ArrowRight, BedDouble, CalendarDays, MapPin, TriangleAlert } from "lucide-react";

import { formatDisplayDate } from "@/lib/dates";
import type { PropertyViewModel } from "@/types/onboarding";
import { PropertyImage } from "./PropertyImage";
import { StatusBadge } from "./StatusBadge";
import styles from "./PropertyCard.module.css";

interface PropertyCardProps {
  property: PropertyViewModel;
  onSelect: (propertyId: string) => void;
}

export function PropertyCard({ property, onSelect }: PropertyCardProps) {
  const { progress } = property;
  const actionLabel = `${progress.actionRequired} owner ${
    progress.actionRequired === 1 ? "action" : "actions"
  }`;

  return (
    <article className={styles.card} data-property-id={property.id}>
      <div className={styles.media}>
        <PropertyImage
          src={property.image}
          alt={`${property.name} property`}
          sizes="(max-width: 700px) 100vw, (max-width: 1080px) 50vw, 33vw"
        />
      </div>

      <div className={styles.content}>
        <div className={styles.titleBlock}>
          <StatusBadge status={progress.status} variant="property" />
          <h3 className={styles.propertyName}>{property.name}</h3>
          <div className={styles.meta}>
            <span>
              <MapPin size={15} aria-hidden="true" />
              {property.location}
            </span>
            <span>
              <BedDouble size={15} aria-hidden="true" />
              {property.bedrooms} {property.bedrooms === 1 ? "bedroom" : "bedrooms"}
            </span>
          </div>
        </div>

        <div className={styles.progressBlock}>
          <div className={styles.progressCopy}>
            <span>{progress.completed} of {progress.total} complete</span>
            <strong>{progress.percentage}%</strong>
          </div>
          <div
            className={styles.progressTrack}
            role="progressbar"
            aria-label={`${property.name} onboarding progress`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress.percentage}
          >
            <span style={{ width: `${progress.percentage}%` }} />
          </div>
        </div>

        <div className={styles.details}>
          <span className={progress.actionRequired > 0 ? styles.actionNeeded : undefined}>
            <TriangleAlert size={16} aria-hidden="true" />
            {actionLabel}
          </span>
          <span className={property.isTargetOverdue ? styles.overdue : undefined}>
            <CalendarDays size={16} aria-hidden="true" />
            <span>
              <small>{property.isTargetOverdue ? "Target passed" : "Target go-live"}</small>
              {formatDisplayDate(property.targetGoLiveDate)}
            </span>
          </span>
        </div>

        <button
          className={styles.button}
          data-property-action={property.id}
          type="button"
          onClick={() => onSelect(property.id)}
          aria-label={`Review onboarding for ${property.name}`}
        >
          <span>Review onboarding</span>
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
