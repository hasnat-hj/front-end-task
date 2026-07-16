import { Dashboard } from "@/components/Dashboard";
import { getOnboardingDashboard } from "@/lib/onboarding-repository";

export const dynamic = "force-dynamic";

export default async function Home() {
  const data = await getOnboardingDashboard("profile1");
  return <Dashboard data={data} />;
}
