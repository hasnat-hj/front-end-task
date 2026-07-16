import type {
  DashboardViewModel,
  NormalizedStep,
  OnboardingData,
  OnboardingStepDefinition,
  PortfolioTotals,
  Property,
  PropertyProgress,
  PropertyStatus,
  PropertyStep,
  PropertyViewModel,
} from "@/types/onboarding";
import { parseIsoDate } from "@/lib/dates";

export const propertyStatusLabels: Record<PropertyStatus, string> = {
  needs_attention: "Needs attention",
  in_progress: "In progress",
  live: "Live",
  not_started: "Not started",
};

export const filterLabels: Record<"all" | PropertyStatus, string> = {
  all: "All properties",
  ...propertyStatusLabels,
};

export type PropertyFilter = keyof typeof filterLabels;

const statusPriority: Record<PropertyStatus, number> = {
  needs_attention: 0,
  in_progress: 1,
  not_started: 2,
  live: 3,
};

export function normalizeStatusLabel(status: string): string {
  const label = status
    .split("_")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

  return label || "Unknown";
}

export function normalizeSteps(
  definitions: OnboardingStepDefinition[],
  steps: PropertyStep[],
): NormalizedStep[] {
  const stepsById = new Map(steps.map((step) => [step.id, step]));

  return [...definitions]
    .sort((first, second) => first.order - second.order)
    .map((definition) => {
      const suppliedStep = stepsById.get(definition.id);

      return {
        id: definition.id,
        label: definition.label,
        order: definition.order,
        status: suppliedStep?.status ?? "not_started",
        note: suppliedStep?.note,
      };
    });
}

export function calculateProgressPercentage(completed: number, total: number): number {
  return total > 0 ? Math.round((completed / total) * 100) : 0;
}

export function derivePropertyStatus(steps: NormalizedStep[]): PropertyStatus {
  if (steps.length > 0 && steps.every((step) => step.status === "complete")) {
    return "live";
  }

  if (steps.some((step) => step.status === "action_required")) {
    return "needs_attention";
  }

  if (steps.some((step) => step.status === "complete" || step.status === "in_progress")) {
    return "in_progress";
  }

  return "not_started";
}

function getProgress(steps: NormalizedStep[]): PropertyProgress {
  const completed = steps.filter((step) => step.status === "complete").length;

  return {
    completed,
    total: steps.length,
    percentage: calculateProgressPercentage(completed, steps.length),
    actionRequired: steps.filter((step) => step.status === "action_required").length,
    status: derivePropertyStatus(steps),
  };
}

function isTargetOverdue(value: string, status: PropertyStatus, now: Date): boolean {
  if (status === "live") {
    return false;
  }

  const target = parseIsoDate(value);
  if (!target) {
    return false;
  }

  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return target.getTime() < today;
}

function createPropertyViewModel(
  property: Property,
  definitions: OnboardingStepDefinition[],
  now: Date,
): PropertyViewModel {
  const steps = normalizeSteps(definitions, property.steps);
  const progress = getProgress(steps);

  return {
    ...property,
    steps,
    progress,
    isTargetOverdue: isTargetOverdue(property.targetGoLiveDate, progress.status, now),
  };
}

function sortProperties(properties: PropertyViewModel[]): PropertyViewModel[] {
  return [...properties].sort((first, second) => {
    const statusDifference = statusPriority[first.progress.status] - statusPriority[second.progress.status];
    if (statusDifference !== 0) {
      return statusDifference;
    }

    if (first.isTargetOverdue !== second.isTargetOverdue) {
      return first.isTargetOverdue ? -1 : 1;
    }

    const firstDate = parseIsoDate(first.targetGoLiveDate)?.getTime() ?? Number.POSITIVE_INFINITY;
    const secondDate = parseIsoDate(second.targetGoLiveDate)?.getTime() ?? Number.POSITIVE_INFINITY;
    return firstDate - secondDate;
  });
}

function getPortfolioTotals(properties: PropertyViewModel[]): PortfolioTotals {
  const completedSteps = properties.reduce((sum, property) => sum + property.progress.completed, 0);
  const totalSteps = properties.reduce((sum, property) => sum + property.progress.total, 0);

  return {
    totalProperties: properties.length,
    liveProperties: properties.filter((property) => property.progress.status === "live").length,
    needsAttention: properties.filter(
      (property) => property.progress.status === "needs_attention",
    ).length,
    overdueProperties: properties.filter((property) => property.isTargetOverdue).length,
    completedSteps,
    totalSteps,
    progressPercentage: calculateProgressPercentage(completedSteps, totalSteps),
  };
}

function getFilterCounts(properties: PropertyViewModel[]): Record<PropertyFilter, number> {
  const counts: Record<PropertyFilter, number> = {
    all: properties.length,
    needs_attention: 0,
    in_progress: 0,
    live: 0,
    not_started: 0,
  };

  properties.forEach((property) => {
    counts[property.progress.status] += 1;
  });

  return counts;
}

export function createDashboardViewModel(data: OnboardingData, now = new Date()): DashboardViewModel {
  const properties = sortProperties(
    data.properties.map((property) =>
      createPropertyViewModel(property, data.onboardingStepDefinitions, now),
    ),
  );

  return {
    owner: data.owner,
    properties,
    totals: getPortfolioTotals(properties),
    filterCounts: getFilterCounts(properties),
  };
}

export function filterProperties(
  properties: PropertyViewModel[],
  filter: PropertyFilter,
): PropertyViewModel[] {
  return filter === "all"
    ? properties
    : properties.filter((property) => property.progress.status === filter);
}
