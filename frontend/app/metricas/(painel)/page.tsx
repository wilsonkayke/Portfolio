import OverviewSection from "@/components/metricas/sections/OverviewSection";
import { requireSession } from "@/lib/auth/session";

export default async function Page() {
  await requireSession();
  return <OverviewSection />;
}
