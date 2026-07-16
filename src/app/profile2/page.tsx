import { Dashboard } from "@/components/Dashboard";
import { getOnboardingDashboard } from "@/lib/onboarding-repository";

export const dynamic = "force-dynamic";

export default async function ProfileTwoPage() {
  const data = await getOnboardingDashboard("profile2");
  return <Dashboard data={data} />;
}
