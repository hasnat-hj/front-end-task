"use client";

import { useEffect, useState } from "react";

import onboardingData from "../../public/onboarding-data.json";
import type { OnboardingData } from "@/types/onboarding";

interface OnboardingDataState {
  data: OnboardingData | null;
  isLoading: boolean;
}

export function useOnboardingData(): OnboardingDataState {
  const [data, setData] = useState<OnboardingData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setData(onboardingData);
      setIsLoading(false);
    }, 700);

    return () => window.clearTimeout(timer);
  }, []);

  return { data, isLoading };
}
