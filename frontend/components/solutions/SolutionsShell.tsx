import type { ReactNode } from "react";
import SolutionsFooter from "./SolutionsFooter";
import SolutionsTopbar from "./SolutionsTopbar";
import { solutionsTheme } from "./theme";

/** Estrutura comum das páginas da central comercial. */
export default function SolutionsShell({ children }: { children: ReactNode }) {
  return (
    <div className={`${solutionsTheme} min-h-screen bg-(--bf-black) text-white`}>
      <SolutionsTopbar />
      <main>{children}</main>
      <SolutionsFooter />
    </div>
  );
}
