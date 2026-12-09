import AudienceSection from "@/components/metricas/sections/AudienceSection";
import { requireSession } from "@/lib/auth/session";

export default async function Page() {
  await requireSession();
  return <AudienceSection />;
}
