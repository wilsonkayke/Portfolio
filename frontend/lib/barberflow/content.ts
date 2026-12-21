import type { LucideIcon } from "lucide-react";
import {
  CalendarCheck,
  CalendarX2,
  ClipboardList,
  Hammer,
  LayoutDashboard,
  ListOrdered,
  MessagesSquare,
  MonitorSmartphone,
  Scissors,
  Settings2,
  Store,
  UserRound,
  Users,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import type { Messages } from "@/lib/i18n/messages";

/**
 * Estrutura da landing page do BarberFlow. Os textos ficam em
 * messages/<idioma>.json (chave "barberflow"); aqui ficam apenas ícones,
 * identificadores e arquivos.
 */
type BarberFlowMessages = Messages["barberflow"];

export const navLinks = [
  { href: "#inicio", key: "inicio" },
  { href: "#funcionalidades", key: "funcionalidades" },
  { href: "#como-funciona", key: "como-funciona" },
  { href: "#modulos", key: "modulos" },
  { href: "#contato", key: "contato" },
] as const satisfies readonly { href: string; key: keyof BarberFlowMessages["nav"]["links"] }[];

export type Problem = {
  id: keyof BarberFlowMessages["problems"]["items"];
  icon: LucideIcon;
};

export const problems: Problem[] = [
  { id: "scheduling", icon: CalendarX2 },
  { id: "conflicts", icon: CalendarCheck },
  { id: "queue", icon: ListOrdered },
  { id: "messages", icon: MessagesSquare },
  { id: "control", icon: ClipboardList },
];

export type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const features: { id: keyof BarberFlowMessages["features"]["items"]; icon: LucideIcon }[] = [
  { id: "booking", icon: CalendarCheck },
  { id: "queue", icon: ListOrdered },
  { id: "barber", icon: Scissors },
  { id: "clients", icon: Users },
  { id: "services", icon: Settings2 },
  { id: "admin", icon: LayoutDashboard },
];

export type FlowStep = {
  id: keyof BarberFlowMessages["howItWorks"]["roles"];
  icon: LucideIcon;
};

export const flowSteps: FlowStep[] = [
  { id: "client", icon: UserRound },
  { id: "barber", icon: Scissors },
  { id: "admin", icon: LayoutDashboard },
];

/** Identificador interno do grupo de telas (não traduzido). */
export type ScreenshotGroup = keyof BarberFlowMessages["screenshots"]["groups"];

export type Screenshot = {
  file: keyof BarberFlowMessages["screenshots"]["items"];
  group: ScreenshotGroup;
};

export const screenshotBasePath = "/assets/images/barberflow";

export const screenshots: Screenshot[] = [
  { file: "BarberFlowLogin.png", group: "Cliente" },
  { file: "BarberFlowAgenda.png", group: "Cliente" },
  { file: "BarberFlowFila.png", group: "Cliente" },
  { file: "BarberFlowRelatorio.png", group: "Cliente" },
  { file: "BarberFlowBarbeiro.png", group: "Barbeiro" },
  { file: "BarberFlowAdmin.png", group: "Administrador" },
  { file: "BarberFlowAdmin2.png", group: "Administrador" },
  { file: "BarberFlowAdminRelatório.png", group: "Administrador" },
  { file: "BarberFlowAdminRelatório2.png", group: "Administrador" },
];

export const differentials: { id: keyof BarberFlowMessages["differentials"]["items"]; icon: LucideIcon }[] = [
  { id: "responsive", icon: ShieldCheck },
  { id: "devices", icon: MonitorSmartphone },
  { id: "customization", icon: Hammer },
  { id: "deployment", icon: Store },
  { id: "evolution", icon: RefreshCw },
];
