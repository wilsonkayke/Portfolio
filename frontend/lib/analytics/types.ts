import type { AnalyticsEventName } from "./events";
import type { DateRange } from "./dates";

export const DASHBOARD_SECTIONS = [
  "overview",
  "projects",
  "professional",
  "barberflow",
  "audience",
  "acquisition",
  "events",
] as const;

export type DashboardSection = (typeof DASHBOARD_SECTIONS)[number];

export function isDashboardSection(value: string | null): value is DashboardSection {
  return DASHBOARD_SECTIONS.includes(value as DashboardSection);
}

/** Valor do período atual e do período anterior (null sem comparação). */
export type MetricValue = { value: number; previous: number | null };

export type NamedValue = { name: string; value: number; users?: number };

export type EventMetric = {
  event: AnalyticsEventName;
  label: string;
  count: number;
  users: number;
  previous: number | null;
};

export type OverviewData = {
  kpis: {
    totalUsers: MetricValue;
    sessions: MetricValue;
    pageViews: MetricValue;
    avgEngagementTime: MetricValue;
    newUsers: MetricValue;
    returningUsers: MetricValue;
    engagementRate: MetricValue;
    eventCount: MetricValue;
  };
  daily: { date: string; users: number; views: number; sessions: number }[];
  hourly: { hour: number; sessions: number }[];
  topPages: { path: string; views: number; users: number }[];
  interactions: EventMetric[];
};

export type ProjectMetrics = {
  slug: string;
  name: string;
  pagePath: string | null;
  views: number | null;
  users: number | null;
  avgEngagementTime: number | null;
  cardClicks: number;
  demoClicks: number;
  repositoryClicks: number;
  interactions: number;
  share: number | null;
};

export type ProjectsData = {
  projects: ProjectMetrics[];
  /** false quando a dimensão project_name ainda não existe no GA4. */
  perProjectAvailable: boolean;
  totals: Record<"project_click" | "project_demo_click" | "project_repository_click", number>;
};

export type ProfessionalData = {
  items: (EventMetric & { contextAvailable: boolean })[];
  daily: ({ date: string } & Partial<Record<AnalyticsEventName, number>>)[];
  contextAvailable: boolean;
};

export type FunnelStep = {
  name: string;
  users: number;
  completionRate: number | null;
  abandonments: number | null;
};

export type BarberFlowData = {
  page: {
    users: MetricValue;
    views: MetricValue;
    sessions: MetricValue;
    avgEngagementTime: MetricValue;
  };
  events: EventMetric[];
  modules: {
    name: "plus" | "premium";
    label: string;
    clicks: number;
    users: number;
    share: number | null;
    previous: number | null;
  }[];
  /** Usuários únicos que clicaram no Plus ou no Premium. */
  interestUsers: number;
  /** Usuários distintos da landing page que clicaram em contato comercial (null se indisponível). */
  contactUsers: number | null;
  /** null quando numerador e denominador não são compatíveis. */
  contactRate: number | null;
  /** Metodologia ou motivo da indisponibilidade. */
  contactRateNote: string;
  contactIncludesChannels: boolean;
  commercialChannels: { event: "whatsapp_click" | "instagram_click"; label: string; count: number; users: number }[] | null;
  trend: { date: string; plus: number; premium: number; demo: number; quote: number }[];
  funnel: FunnelStep[] | null;
  funnelError: string | null;
};

export type AudienceData = {
  devices: NamedValue[];
  browsers: NamedValue[];
  operatingSystems: NamedValue[];
  countries: NamedValue[];
  regions: NamedValue[];
  cities: NamedValue[];
  heatmap: { day: number; hour: number; users: number }[];
};

export type AcquisitionData = {
  buckets: NamedValue[];
  channels: NamedValue[];
  sources: { source: string; medium: string; sessions: number; users: number }[];
  campaigns: {
    source: string;
    medium: string;
    campaign: string;
    content: string;
    sessions: number;
    users: number;
    engagedSessions: number;
  }[];
};

export type EventsData = {
  events: {
    name: string;
    label: string | null;
    custom: boolean;
    count: number;
    users: number;
    previous: number | null;
  }[];
};

export type SectionDataMap = {
  overview: OverviewData;
  projects: ProjectsData;
  professional: ProfessionalData;
  barberflow: BarberFlowData;
  audience: AudienceData;
  acquisition: AcquisitionData;
  events: EventsData;
};

export type ApiErrorStatus =
  | "not_configured"
  | "quota"
  | "permission"
  | "invalid"
  | "unauthorized"
  | "error";

export type ApiMeta = {
  range: DateRange;
  previous: DateRange | null;
  generatedAt: string;
  cached: boolean;
  warnings: string[];
};

export type ApiResponse<S extends DashboardSection> =
  | { status: "ok"; data: SectionDataMap[S]; meta: ApiMeta }
  | { status: ApiErrorStatus; message: string };
