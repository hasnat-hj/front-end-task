export interface Owner {
  id: string;
  name: string;
  email: string;
  joinedDate: string;
  accountManager: string;
}

export interface OnboardingStepDefinition {
  id: string;
  label: string;
  order: number;
}

export interface PropertyStep {
  id: string;
  status: string;
  note?: string;
}

export interface Property {
  id: string;
  name: string;
  location: string;
  bedrooms: number;
  image: string;
  targetGoLiveDate: string;
  steps: PropertyStep[];
}

export interface OnboardingData {
  owner: Owner;
  onboardingStepDefinitions: OnboardingStepDefinition[];
  statusLegend: Record<string, string>;
  properties: Property[];
}

export type PropertyStatus =
  | "needs_attention"
  | "in_progress"
  | "live"
  | "not_started";

export interface NormalizedStep extends PropertyStep {
  label: string;
  order: number;
}

export interface PropertyProgress {
  completed: number;
  total: number;
  percentage: number;
  actionRequired: number;
  status: PropertyStatus;
}

export interface PortfolioTotals {
  totalProperties: number;
  liveProperties: number;
  needsAttention: number;
  completedSteps: number;
  totalSteps: number;
  progressPercentage: number;
}
