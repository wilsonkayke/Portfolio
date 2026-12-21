/**
 * Módulos comerciais do BarberFlow.
 *
 * Esta é a fonte única da divisão de recursos entre os módulos. Para ajustar
 * a oferta, edite este arquivo e os textos correspondentes em
 * messages/<idioma>.json (barberflow.plans.modules):
 * - `status: "available"`: recurso já implementado no sistema.
 * - `status: "planned"`: recurso em planejamento (exibido com o selo "Planejado").
 *
 * Preços não são exibidos nesta etapa.
 */
export type ModuleFeatureStatus = "available" | "planned";

export type ModuleFeature = {
  id: string;
  status: ModuleFeatureStatus;
};

export type CommercialModule = {
  id: "plus" | "premium";
  /** Nome comercial, igual em todos os idiomas. */
  name: string;
  highlighted: boolean;
  features: ModuleFeature[];
};

export const commercialModules: CommercialModule[] = [
  {
    id: "plus",
    name: "BarberFlow Plus",
    highlighted: false,
    features: [
      { id: "scheduling", status: "available" },
      { id: "queue", status: "available" },
      { id: "barberPanel", status: "available" },
      { id: "services", status: "available" },
      { id: "operations", status: "available" },
    ],
  },
  {
    id: "premium",
    name: "BarberFlow Premium",
    highlighted: true,
    features: [
      { id: "revenue", status: "available" },
      { id: "history", status: "available" },
      { id: "reports", status: "planned" },
      { id: "notifications", status: "planned" },
      { id: "automation", status: "planned" },
    ],
  },
];
