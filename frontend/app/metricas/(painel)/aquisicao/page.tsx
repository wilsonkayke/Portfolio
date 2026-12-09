import AcquisitionSection from "@/components/metricas/sections/AcquisitionSection";
import { requireSession } from "@/lib/auth/session";

export default async function Page() {
  await requireSession();
  return <AcquisitionSection />;
}
