import BarberFlowSection from "@/components/metricas/sections/BarberFlowSection";
import { requireSession } from "@/lib/auth/session";

export default async function Page() {
  await requireSession();
  return <BarberFlowSection />;
}
