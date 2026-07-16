import { Suspense } from "react";

import { Dashboard } from "@/components/Dashboard";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { getOnboardingDashboard } from "@/lib/onboarding-repository";

export const dynamic = "force-dynamic";

async function DashboardData() {
  const data = await getOnboardingDashboard();
  return <Dashboard data={data} />;
}

export default function Home() {
  return (
    <Suspense fallback={<LoadingSkeleton />}>
      <DashboardData />
    </Suspense>
  );
}
