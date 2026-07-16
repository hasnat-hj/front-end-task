import type {
  OnboardingData,
  OnboardingStepDefinition,
  NormalizedStep,
  PortfolioTotals,
  Property,
  PropertyProgress,
  PropertyStatus,
  PropertyStep,
} from "@/types/onboarding";

export const propertyStatusLabels: Record<PropertyStatus, string> = {
  needs_attention: "Needs attention",
  in_progress: "In progress",
  live: "Live",
  not_started: "Not started",
};

export const filterLabels: Record<"all" | PropertyStatus, string> = {
  all: "All",
  ...propertyStatusLabels,
};

export type PropertyFilter = keyof typeof filterLabels;

export function normalizeStatusLabel(status: string): string {
  return status
    .split("_")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function normalizeSteps(
  definitions: OnboardingStepDefinition[],
  steps: PropertyStep[],
): NormalizedStep[] {
  const stepsById = new Map(steps.map((step) => [step.id, step]));

  return [...definitions]
    .sort((a, b) => a.order - b.order)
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

export function calculateCompletedCount(steps: NormalizedStep[]): number {
  return steps.filter((step) => step.status === "complete").length;
}

export function calculateActionRequiredCount(steps: NormalizedStep[]): number {
  return steps.filter((step) => step.status === "action_required").length;
}

export function calculateProgressPercentage(completed: number, total: number): number {
  if (total === 0) {
    return 0;
  }

  return Math.round((completed / total) * 100);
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

export function getPropertyProgress(
  property: Property,
  definitions: OnboardingStepDefinition[],
): PropertyProgress {
  const normalizedSteps = normalizeSteps(definitions, property.steps);
  const completed = calculateCompletedCount(normalizedSteps);
  const total = normalizedSteps.length;

  return {
    completed,
    total,
    percentage: calculateProgressPercentage(completed, total),
    actionRequired: calculateActionRequiredCount(normalizedSteps),
    status: derivePropertyStatus(normalizedSteps),
  };
}

export function getPortfolioTotals(data: OnboardingData): PortfolioTotals {
  const progressItems = data.properties.map((property) =>
    getPropertyProgress(property, data.onboardingStepDefinitions),
  );

  const completedSteps = progressItems.reduce((sum, item) => sum + item.completed, 0);
  const totalSteps = progressItems.reduce((sum, item) => sum + item.total, 0);

  return {
    totalProperties: data.properties.length,
    liveProperties: progressItems.filter((item) => item.status === "live").length,
    needsAttention: progressItems.filter((item) => item.status === "needs_attention").length,
    completedSteps,
    totalSteps,
    progressPercentage: calculateProgressPercentage(completedSteps, totalSteps),
  };
}

export function getFilterCounts(data: OnboardingData): Record<PropertyFilter, number> {
  const counts: Record<PropertyFilter, number> = {
    all: data.properties.length,
    needs_attention: 0,
    in_progress: 0,
    live: 0,
    not_started: 0,
  };

  data.properties.forEach((property) => {
    const status = getPropertyProgress(property, data.onboardingStepDefinitions).status;
    counts[status] += 1;
  });

  return counts;
}

export function filterProperties(data: OnboardingData, filter: PropertyFilter): Property[] {
  if (filter === "all") {
    return data.properties;
  }

  return data.properties.filter(
    (property) => getPropertyProgress(property, data.onboardingStepDefinitions).status === filter,
  );
}
