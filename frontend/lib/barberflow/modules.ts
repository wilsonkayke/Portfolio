/**
 * Módulos comerciais do BarberFlow.
 *
 * Esta é a fonte única da divisão de recursos entre os módulos. Para ajustar
 * a oferta, edite apenas este arquivo:
 * - `status: "available"`: recurso já implementado no sistema.
 * - `status: "planned"`: recurso em planejamento (exibido com o selo "Planejado").
 *
 * Preços não são exibidos nesta etapa.
 */
export type ModuleFeatureStatus = "available" | "planned";

export type ModuleFeature = {
  label: string;
  status: ModuleFeatureStatus;
};

export type CommercialModule = {
  id: "plus" | "premium";
  name: string;
  audience: string;
  description: string;
  highlighted: boolean;
  /** Texto exibido antes da lista, por exemplo "Tudo do Plus, e também:". */
  includesLabel?: string;
  features: ModuleFeature[];
  ctaLabel: string;
  contactMessage: string;
};

export const commercialModules: CommercialModule[] = [
  {
    id: "plus",
    name: "BarberFlow Plus",
    audience: "Para pequenas barbearias",
    description:
      "O essencial para organizar a rotina: agenda, fila e atendimentos em um só lugar.",
    highlighted: false,
    features: [
      { label: "Organização dos agendamentos", status: "available" },
      { label: "Gerenciamento da fila de espera", status: "available" },
      { label: "Painel do barbeiro para chamar clientes", status: "available" },
      { label: "Controle dos atendimentos", status: "available" },
      { label: "Gestão operacional pelo painel administrativo", status: "available" },
    ],
    ctaLabel: "Quero saber sobre o Plus",
    contactMessage:
      "Olá! Gostaria de receber mais informações sobre o BarberFlow Plus.",
  },
  {
    id: "premium",
    name: "BarberFlow Premium",
    audience: "Para barbearias que precisam de mais controle e automação",
    description:
      "Uma proposta de gestão avançada, com mais visibilidade sobre a operação e recursos de automação.",
    highlighted: true,
    includesLabel: "Tudo do Plus, e também:",
    features: [
      { label: "Indicadores de faturamento e atendimentos", status: "available" },
      { label: "Histórico de atendimentos por período", status: "available" },
      { label: "Relatórios gerenciais detalhados", status: "planned" },
      { label: "Notificações automáticas aos clientes", status: "planned" },
      { label: "Automações da rotina de atendimento", status: "planned" },
    ],
    ctaLabel: "Quero saber sobre o Premium",
    contactMessage:
      "Olá! Gostaria de receber mais informações sobre o BarberFlow Premium.",
  },
];
