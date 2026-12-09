import EventsSection from "@/components/metricas/sections/EventsSection";
import { requireSession } from "@/lib/auth/session";

export default async function Page() {
  await requireSession();
  return <EventsSection />;
}
