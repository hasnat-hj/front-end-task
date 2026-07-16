"use client";

import { useEffect, useRef } from "react";
import { BedDouble, CalendarDays, Check, MapPin, X } from "lucide-react";

import { formatDisplayDate } from "@/lib/dates";
import type { PropertyViewModel } from "@/types/onboarding";
import { PropertyImage } from "./PropertyImage";
import { StatusBadge } from "./StatusBadge";
import styles from "./PropertyDrawer.module.css";

interface PropertyDrawerProps {
  property: PropertyViewModel;
  onClose: () => void;
}

const focusableSelector = [
  "button:not([disabled])",
  "a[href]",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

export function PropertyDrawer({ property, onClose }: PropertyDrawerProps) {
  const drawerRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const { progress } = property;

  useEffect(() => {
    const previousActiveElement =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !drawerRef.current) {
        return;
      }

      const focusableElements = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(focusableSelector),
      ).filter((element) => !element.hasAttribute("disabled"));
      const firstElement = focusableElements[0];
      const lastElement = focusableElements.at(-1);

      if (!firstElement || !lastElement) {
        event.preventDefault();
        return;
      }

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousActiveElement?.focus();
    };
  }, [onClose]);

  return (
    <div className={styles.overlay} role="presentation" onPointerDown={onClose}>
      <aside
        ref={drawerRef}
        className={styles.drawer}
        role="dialog"
        aria-modal="true"
        aria-labelledby="property-drawer-title"
        aria-describedby="property-drawer-meta"
        onPointerDown={(event) => event.stopPropagation()}
      >
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>Property onboarding</p>
            <h2 id="property-drawer-title">{property.name}</h2>
          </div>
          <button
            ref={closeButtonRef}
            className={styles.closeButton}
            type="button"
            onClick={onClose}
            aria-label="Close property details"
            title="Close"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        <div className={styles.media}>
          <PropertyImage
            src={property.image}
            alt={`${property.name} property`}
            sizes="(max-width: 640px) 100vw, 580px"
          />
        </div>

        <div className={styles.meta} id="property-drawer-meta">
          <span><MapPin size={16} aria-hidden="true" />{property.location}</span>
          <span><BedDouble size={16} aria-hidden="true" />{property.bedrooms} bedrooms</span>
          <span className={property.isTargetOverdue ? styles.overdue : undefined}>
            <CalendarDays size={16} aria-hidden="true" />
            {property.isTargetOverdue ? "Target passed" : "Target"} {formatDisplayDate(property.targetGoLiveDate)}
          </span>
        </div>

        <section className={styles.progressPanel} aria-label="Property progress">
          <div className={styles.progressHeader}>
            <StatusBadge status={progress.status} variant="property" />
            <strong>{progress.percentage}%</strong>
          </div>
          <p>{progress.completed} of {progress.total} onboarding steps complete</p>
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
        </section>

        <section className={styles.checklist} aria-labelledby="checklist-heading">
          <div className={styles.checklistHeading}>
            <div>
              <p className={styles.eyebrow}>Readiness checklist</p>
              <h3 id="checklist-heading">Onboarding steps</h3>
            </div>
            <span>{property.steps.length} steps</span>
          </div>

          <ol className={styles.steps}>
            {property.steps.map((step) => (
              <li className={styles.step} key={step.id}>
                <div className={styles.stepOrder} aria-hidden="true">
                  {step.status === "complete" ? <Check size={16} /> : step.order}
                </div>
                <div className={styles.stepBody}>
                  <div className={styles.stepTitleRow}>
                    <h4>{step.label}</h4>
                    <StatusBadge status={step.status} />
                  </div>
                  {step.note ? <p className={styles.note}>{step.note}</p> : null}
                </div>
              </li>
            ))}
          </ol>
        </section>
      </aside>
    </div>
  );
}
