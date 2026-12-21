import type { LucideIcon } from "lucide-react";
import { Activity, Briefcase, FolderKanban, Globe2, LayoutDashboard, MousePointerClick, Scissors } from "lucide-react";

import type { Messages } from "@/lib/i18n/messages";

export type DashboardNavItem = {
  href: string;
  /** Chave dos textos em metricas.nav (rótulo e descrição). */
  key: keyof Messages["metricas"]["nav"];
  icon: LucideIcon;
};

/** Seções da área administrativa (visíveis somente após o login). */
export const dashboardNav: DashboardNavItem[] = [
  { href: "/metricas", key: "overview", icon: LayoutDashboard },
  { href: "/metricas/projetos", key: "projects", icon: FolderKanban },
  { href: "/metricas/barberflow", key: "barberflow", icon: Scissors },
  { href: "/metricas/profissional", key: "professional", icon: Briefcase },
  { href: "/metricas/publico", key: "audience", icon: Globe2 },
  { href: "/metricas/aquisicao", key: "acquisition", icon: Activity },
  { href: "/metricas/eventos", key: "events", icon: MousePointerClick },
];

export function findNavItem(pathname: string): DashboardNavItem {
  return dashboardNav.find((item) => item.href === pathname) ?? dashboardNav[0];
}
