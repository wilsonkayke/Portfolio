import type { ProjectSlug } from "./projects";

/**
 * Configuração central dos eventos personalizados do GA4.
 *
 * Os componentes não chamam o GA diretamente: eles recebem atributos
 * `data-track` gerados por `trackProps()` e um único listener global
 * (components/analytics/ClickTracker) envia o evento. Assim a aparência
 * e a natureza (server/client) dos componentes não mudam.
 */

export type ContactContext = "professional" | "commercial";
export type ModuleName = "plus" | "premium";
export type DestinationType =
  | "internal_page"
  | "external_site"
  | "github"
  | "whatsapp"
  | "instagram"
  | "linkedin"
  | "email"
  | "file";

/** Parâmetros padronizados. Nenhum deles pode conter dados pessoais. */
export type AnalyticsParams = {
  project_name?: ProjectSlug;
  module_name?: ModuleName;
  page_path?: string;
  button_location?: string;
  contact_context?: ContactContext;
  destination_type?: DestinationType;
  screenshot_name?: string;
};

type EventCategory = "projects" | "professional" | "barberflow" | "solutions" | "contact";

type EventDefinition = {
  label: string;
  category: EventCategory;
  description: string;
};

export const ANALYTICS_EVENTS = {
  project_click: {
    label: "Clique no card do projeto",
    category: "projects",
    description: "Qualquer clique dentro do card de um projeto, incluindo seus botões.",
  },
  project_demo_click: {
    label: "Acesso à demonstração",
    category: "projects",
    description: "Clique em “Abrir projeto”.",
  },
  project_repository_click: {
    label: "Acesso ao repositório",
    category: "projects",
    description: "Clique em “Código no GitHub” de um projeto.",
  },
  barberflow_modules_view: {
    label: "Visualização dos módulos",
    category: "barberflow",
    description: "Seção de módulos visível na tela (uma vez por visita à página).",
  },
  barberflow_plus_click: {
    label: "Interesse no Plus",
    category: "barberflow",
    description: "Clique em “Quero saber sobre o Plus”.",
  },
  barberflow_premium_click: {
    label: "Interesse no Premium",
    category: "barberflow",
    description: "Clique em “Quero saber sobre o Premium”.",
  },
  barberflow_demo_click: {
    label: "Solicitar demonstração",
    category: "barberflow",
    description: "Cliques nos botões de solicitação de demonstração.",
  },
  barberflow_quote_click: {
    label: "Solicitar orçamento",
    category: "barberflow",
    description: "Clique em “Quero um orçamento”.",
  },
  screenshot_view: {
    label: "Tela ampliada",
    category: "barberflow",
    description: "Abertura de uma imagem do sistema na galeria.",
  },
  solutions_nav_click: {
    label: "Clique no menu Soluções",
    category: "solutions",
    description: "Clique em “Soluções” no menu do portfólio ou da central comercial.",
  },
  solution_details_click: {
    label: "Clique no card da solução",
    category: "solutions",
    description: "Clique em “Conhecer sistema” na central comercial.",
  },
  solution_demo_click: {
    label: "Solicitar demonstração (soluções)",
    category: "solutions",
    description: "Pedido de demonstração na central ou no LojaRoupa. O BarberFlow usa barberflow_demo_click.",
  },
  solution_quote_click: {
    label: "Solicitar proposta (soluções)",
    category: "solutions",
    description: "Pedido de proposta no LojaRoupa. O BarberFlow usa barberflow_quote_click.",
  },
  solution_prototype_click: {
    label: "Acesso ao protótipo da solução",
    category: "solutions",
    description: "Abertura do protótipo público a partir da página comercial.",
  },
  resume_download_click: {
    label: "Solicitação de download do currículo",
    category: "professional",
    description: "Clique para baixar o currículo. A conclusão do download não é verificável.",
  },
  whatsapp_click: {
    label: "WhatsApp",
    category: "contact",
    description: "Clique em link de WhatsApp. Diferenciado por contact_context.",
  },
  linkedin_click: {
    label: "LinkedIn",
    category: "professional",
    description: "Clique em link do LinkedIn.",
  },
  github_click: {
    label: "GitHub (perfil)",
    category: "professional",
    description: "Clique no perfil do GitHub na seção de contato.",
  },
  email_click: {
    label: "E-mail",
    category: "professional",
    description: "Clique em link de e-mail (o endereço não é registrado).",
  },
  instagram_click: {
    label: "Instagram",
    category: "contact",
    description: "Clique em link do Instagram. Diferenciado por contact_context.",
  },
} as const satisfies Record<string, EventDefinition>;

export type AnalyticsEventName = keyof typeof ANALYTICS_EVENTS;

export const ANALYTICS_EVENT_NAMES = Object.keys(ANALYTICS_EVENTS) as AnalyticsEventName[];

export function isAnalyticsEventName(value: string): value is AnalyticsEventName {
  return Object.prototype.hasOwnProperty.call(ANALYTICS_EVENTS, value);
}

/** Grupos usados pelas consultas do dashboard. */
export const PROJECT_EVENTS = [
  "project_click",
  "project_demo_click",
  "project_repository_click",
] as const satisfies readonly AnalyticsEventName[];

export const PROFESSIONAL_EVENTS = [
  "resume_download_click",
  "linkedin_click",
  "github_click",
  "email_click",
  "whatsapp_click",
  "instagram_click",
] as const satisfies readonly AnalyticsEventName[];

/** Eventos que existem nos dois contextos e dependem de contact_context. */
export const SHARED_CONTACT_EVENTS = [
  "whatsapp_click",
  "instagram_click",
] as const satisfies readonly AnalyticsEventName[];

export const BARBERFLOW_EVENTS = [
  "barberflow_modules_view",
  "barberflow_plus_click",
  "barberflow_premium_click",
  "barberflow_demo_click",
  "barberflow_quote_click",
  "screenshot_view",
] as const satisfies readonly AnalyticsEventName[];

export const BARBERFLOW_INTEREST_EVENTS = [
  "barberflow_plus_click",
  "barberflow_premium_click",
] as const satisfies readonly AnalyticsEventName[];

/** Contatos comerciais que não dependem de dimensão personalizada. */
export const BARBERFLOW_CONTACT_EVENTS = [
  "barberflow_demo_click",
  "barberflow_quote_click",
] as const satisfies readonly AnalyticsEventName[];

/**
 * Parâmetros que precisam ser cadastrados como dimensões personalizadas
 * (escopo: evento) no GA4 para aparecerem nos relatórios.
 */
export const CUSTOM_DIMENSIONS = [
  { parameter: "project_name", name: "Projeto" },
  { parameter: "module_name", name: "Módulo BarberFlow" },
  { parameter: "contact_context", name: "Contexto do contato" },
  { parameter: "button_location", name: "Local do botão" },
  { parameter: "destination_type", name: "Tipo de destino" },
  { parameter: "screenshot_name", name: "Tela do sistema" },
] as const;

export const TRACK_ATTRIBUTE = "data-track";
export const TRACK_PARAMS_ATTRIBUTE = "data-track-params";

/**
 * Gera os atributos de rastreamento para um elemento existente.
 * Uso: `<a {...trackProps("github_click", { contact_context: "professional" })}>`
 */
export function trackProps(event: AnalyticsEventName, params: AnalyticsParams = {}) {
  return {
    [TRACK_ATTRIBUTE]: event,
    [TRACK_PARAMS_ATTRIBUTE]: JSON.stringify(params),
  } as Record<string, string>;
}
