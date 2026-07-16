import { normalizeStatusLabel, propertyStatusLabels } from "@/lib/onboarding";
import type { PropertyStatus } from "@/types/onboarding";
import styles from "./StatusBadge.module.css";

interface StatusBadgeProps {
  status: string;
  variant?: "property" | "step";
}

const knownStepLabels: Record<string, string> = {
  complete: "Complete",
  in_progress: "In progress",
  action_required: "Action required",
  not_started: "Not started",
};

export function StatusBadge({ status, variant = "step" }: StatusBadgeProps) {
  const propertyLabel = propertyStatusLabels[status as PropertyStatus];
  const label =
    variant === "property" && propertyLabel
      ? propertyLabel
      : knownStepLabels[status] ?? normalizeStatusLabel(status);

  return (
    <span className={`${styles.badge} ${styles[status] ?? styles.neutral}`} data-status={status}>
      {label}
    </span>
  );
}
