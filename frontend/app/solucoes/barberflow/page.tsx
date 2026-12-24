import type { Metadata } from "next";
import LandingSections from "@/components/barberflow/LandingSections";
import SolutionsShell from "@/components/solutions/SolutionsShell";
import { solutionsTheme } from "@/components/solutions/theme";
import { getSolutionMetadata } from "@/lib/solutions/metadata";

export function generateMetadata(): Promise<Metadata> {
  return getSolutionMetadata("barberflow");
}

/** Mesmo conteúdo de /projetos/barberflow, com a identidade da central comercial. */
export default function BarberFlowSolutionPage() {
  return (
    <SolutionsShell>
      <LandingSections theme={solutionsTheme} />
    </SolutionsShell>
  );
}
