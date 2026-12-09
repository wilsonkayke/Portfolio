import ProfessionalSection from "@/components/metricas/sections/ProfessionalSection";
import { requireSession } from "@/lib/auth/session";

export default async function Page() {
  await requireSession();
  return <ProfessionalSection />;
}
