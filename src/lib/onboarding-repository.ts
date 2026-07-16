import "server-only";

import { cache } from "react";

import rawOnboardingData from "../../onboarding-data.json";
import { createDashboardViewModel } from "@/lib/onboarding";
import { parseOnboardingData } from "@/lib/onboarding-schema";
import type { DashboardViewModel } from "@/types/onboarding";

const SIMULATED_LATENCY_MS = 450;

function delay(milliseconds: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

export const getOnboardingDashboard = cache(async (): Promise<DashboardViewModel> => {
  await delay(SIMULATED_LATENCY_MS);
  const data = parseOnboardingData(rawOnboardingData);
  return createDashboardViewModel(data);
});
