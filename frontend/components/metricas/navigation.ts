import type { LucideIcon } from "lucide-react";
import { Activity, Briefcase, FolderKanban, Globe2, LayoutDashboard, MousePointerClick, Scissors } from "lucide-react";

export type DashboardNavItem = {
  href: string;
  label: string;
  description: string;
  icon: LucideIcon;
};

/** Seções da área administrativa (visíveis somente após o login). */
export const dashboardNav: DashboardNavItem[] = [
  { href: "/metricas", label: "Visão geral", description: "Visitantes, sessões e engajamento do portfólio.", icon: LayoutDashboard },
  { href: "/metricas/projetos", label: "Projetos", description: "Interesse e acessos em cada projeto do portfólio.", icon: FolderKanban },
  { href: "/metricas/barberflow", label: "BarberFlow", description: "Desempenho comercial da landing page do BarberFlow.", icon: Scissors },
  { href: "/metricas/profissional", label: "Desempenho profissional", description: "Currículo, GitHub, WhatsApp, e-mail e outros contatos profissionais.", icon: Briefcase },
  { href: "/metricas/publico", label: "Público", description: "Dispositivos, tecnologias, localização aproximada e horários.", icon: Globe2 },
  { href: "/metricas/aquisicao", label: "Aquisição de tráfego", description: "Origens dos visitantes e campanhas UTM.", icon: Activity },
  { href: "/metricas/eventos", label: "Eventos", description: "Todos os eventos registrados no período.", icon: MousePointerClick },
];

export function findNavItem(pathname: string): DashboardNavItem {
  return dashboardNav.find((item) => item.href === pathname) ?? dashboardNav[0];
}
