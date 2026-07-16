import "server-only";

import { cache } from "react";

import rawProfileOneData from "../../onboarding-data.json";
import rawProfileTwoData from "../../onboarding-profile2-data.json";
import { createDashboardViewModel } from "@/lib/onboarding";
import { parseOnboardingData } from "@/lib/onboarding-schema";
import type { DashboardViewModel } from "@/types/onboarding";

const SIMULATED_LATENCY_MS = 2500;

export type OnboardingProfile = "profile1" | "profile2";

const profileData = {
  profile1: rawProfileOneData,
  profile2: rawProfileTwoData,
};

function delay(milliseconds: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

export const getOnboardingDashboard = cache(
  async (profile: OnboardingProfile = "profile1"): Promise<DashboardViewModel> => {
    await delay(SIMULATED_LATENCY_MS);
    const data = parseOnboardingData(profileData[profile]);
    return createDashboardViewModel(data);
  },
);
