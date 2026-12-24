import type { LucideIcon } from "lucide-react";
import {
  Boxes,
  ClipboardList,
  Globe,
  Landmark,
  Layers,
  Package,
  Printer,
  RefreshCw,
  ShoppingCart,
  Store,
  Truck,
} from "lucide-react";
import type { ProjectSlug } from "@/lib/analytics/projects";
import type { Messages } from "@/lib/i18n/messages";
import { solutionPaths } from "./paths";

/**
 * Soluções da central comercial (/solucoes).
 *
 * Para adicionar um produto: registre a rota em ./paths, o identificador em
 * lib/analytics/projects, os textos em messages/<idioma>.json
 * (solutions.catalog.items) e uma entrada nesta lista.
 */
type SolutionMessages = Messages["solutions"];

export type DevelopmentStatus = keyof SolutionMessages["status"];

export type Solution = {
  id: keyof SolutionMessages["catalog"]["items"];
  /** Nome comercial, igual em todos os idiomas. */
  name: string;
  path: string;
  /** Identificador nas métricas. Pode ser diferente da rota (loja-roupas × /lojaroupa). */
  projectSlug: ProjectSlug;
  status: DevelopmentStatus;
  /** Captura real do sistema. Com `null`, o card é tipográfico. */
  image: { src: string; width: number; height: number } | null;
};

export const solutions = [
  {
    id: "barberflow",
    name: "BarberFlow",
    path: solutionPaths.barberflow,
    projectSlug: "barberflow",
    status: "demoReady",
    image: { src: "/assets/images/barberflow/BarberFlowAdmin.png", width: 1917, height: 908 },
  },
  {
    id: "lojaroupa",
    name: "LojaRoupa",
    path: solutionPaths.lojaroupa,
    projectSlug: "loja-roupas",
    status: "inDevelopment",
    image: null,
  },
] as const satisfies readonly Solution[];

/** Protótipo público da vitrine: usa produtos de exemplo, sem conexão com a gestão. */
export const lojaRoupaPrototypeUrl = "https://loja-roupa-rust.vercel.app/";

/**
 * Funcionalidades do LojaRoupa pelo estado real do código:
 * - `prototype`: existe como protótipo público, ainda sem integração;
 * - `inDevelopment`: implementação identificada no repositório, não concluída;
 * - `planned`: ainda sem implementação utilizável.
 */
export const lojaRoupaFeatures: {
  id: keyof SolutionMessages["lojaroupa"]["features"]["items"];
  icon: LucideIcon;
  status: Extract<DevelopmentStatus, "prototype" | "inDevelopment" | "planned">;
}[] = [
  { id: "products", icon: Package, status: "inDevelopment" },
  { id: "variants", icon: Layers, status: "inDevelopment" },
  { id: "stock", icon: Boxes, status: "inDevelopment" },
  { id: "pos", icon: ShoppingCart, status: "inDevelopment" },
  { id: "cash", icon: Landmark, status: "inDevelopment" },
  { id: "catalog", icon: Globe, status: "prototype" },
  { id: "integration", icon: RefreshCw, status: "planned" },
  { id: "orders", icon: ClipboardList, status: "planned" },
  { id: "fulfillment", icon: Truck, status: "planned" },
  { id: "receipts", icon: Printer, status: "planned" },
];

export const lojaRoupaBenefits: {
  id: keyof SolutionMessages["lojaroupa"]["benefits"]["items"];
  icon: LucideIcon;
}[] = [
  { id: "singleSource", icon: Store },
  { id: "lessManual", icon: ClipboardList },
  { id: "visibility", icon: Boxes },
];
