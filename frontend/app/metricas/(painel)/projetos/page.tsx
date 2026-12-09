import ProjectsSection from "@/components/metricas/sections/ProjectsSection";
import { requireSession } from "@/lib/auth/session";

export default async function Page() {
  await requireSession();
  return <ProjectsSection />;
}
