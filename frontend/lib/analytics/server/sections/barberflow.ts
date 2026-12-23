import "server-only";
import { format } from "@/lib/i18n/messages";
import {
  BARBERFLOW_CONTACT_EVENTS,
  BARBERFLOW_EVENTS,
  BARBERFLOW_INTEREST_EVENTS,
  SHARED_CONTACT_EVENTS,
} from "../../events";
import type { BarberFlowData, FunnelStep } from "../../types";
import {
  andFilter,
  exactFilter,
  GaError,
  inListFilter,
  runFunnelReport,
  runReports,
  type GaFilterExpression,
} from "../ga-client";
import {
  averageEngagement,
  compareRanges,
  currentRange,
  dims,
  fillDaily,
  gaDate,
  metricValue,
  mets,
  rowsFor,
  sumMetric,
  withCustomDimension,
  type SectionContext,
} from "../report-utils";
import { commercialContact, pagePaths as barberflowPagePaths } from "@/lib/barberflow/config";
import { toEventMetrics } from "./overview";

/**
 * Rotas da landing page (a original e a da central comercial). As consultas
 * filtram pelas duas sem usar pagePath como dimensão: assim o GA4 devolve
 * usuários distintos do conjunto, sem contar duas vezes quem visitou ambas.
 */
const onLandingPage = inListFilter("pagePath", barberflowPagePaths);

/** WhatsApp e Instagram comerciais também existem em outras soluções: só contam os das rotas do BarberFlow. */
const commercialChannelsFilter = andFilter(
  onLandingPage,
  inListFilter("eventName", SHARED_CONTACT_EVENTS),
  exactFilter("customEvent:contact_context", "commercial"),
);

/**
 * Taxa de cliques para contato = usuários distintos que, na landing page,
 * clicaram em ao menos um contato comercial ÷ usuários distintos da landing
 * page. Mesma métrica (totalUsers), mesmo período e mesmo filtro de página:
 * o numerador é um subconjunto do denominador.
 */
const directContactsOnPage = andFilter(onLandingPage, inListFilter("eventName", BARBERFLOW_CONTACT_EVENTS));
const allContactsOnPage = andFilter(onLandingPage, {
  orGroup: { expressions: [inListFilter("eventName", BARBERFLOW_CONTACT_EVENTS), commercialChannelsFilter] },
});

const TREND_EVENTS = {
  barberflow_plus_click: "plus",
  barberflow_premium_click: "premium",
  barberflow_demo_click: "demo",
  barberflow_quote_click: "quote",
} as const;

export async function getBarberFlow(ctx: SectionContext): Promise<BarberFlowData> {
  const [page, events, trend, interest, directContacts] = await runReports([
    {
      dateRanges: compareRanges(ctx),
      metrics: mets("totalUsers", "screenPageViews", "sessions", "userEngagementDuration", "activeUsers"),
      dimensionFilter: onLandingPage,
    },
    {
      dateRanges: compareRanges(ctx),
      dimensions: dims("eventName"),
      metrics: mets("eventCount", "totalUsers"),
      dimensionFilter: inListFilter("eventName", BARBERFLOW_EVENTS),
    },
    {
      dateRanges: currentRange(ctx),
      dimensions: dims("date", "eventName"),
      metrics: mets("eventCount"),
      dimensionFilter: inListFilter("eventName", Object.keys(TREND_EVENTS)),
      limit: 5000,
    },
    {
      dateRanges: currentRange(ctx),
      metrics: mets("totalUsers"),
      dimensionFilter: inListFilter("eventName", BARBERFLOW_INTEREST_EVENTS),
    },
    {
      dateRanges: currentRange(ctx),
      metrics: mets("totalUsers"),
      dimensionFilter: directContactsOnPage,
    },
  ]);

  // WhatsApp e Instagram comerciais dependem da dimensão contact_context.
  const channels = await withCustomDimension(ctx, "contact_context", () =>
    runReports([
      {
        dateRanges: currentRange(ctx),
        dimensions: dims("eventName"),
        metrics: mets("eventCount", "totalUsers"),
        dimensionFilter: commercialChannelsFilter,
      },
      {
        dateRanges: currentRange(ctx),
        metrics: mets("totalUsers"),
        dimensionFilter: allContactsOnPage,
      },
    ]),
  );

  const eventMetrics = toEventMetrics(events, ctx);
  const pageUsers = metricValue(page, "totalUsers", ctx);
  const contact = contactRate(
    ctx,
    pageUsers.value,
    channels ? sumMetric(channels[1], "totalUsers") : sumMetric(directContacts, "totalUsers"),
    channels !== null,
  );

  const moduleClicks = (["plus", "premium"] as const).map((name) => {
    const metric = eventMetrics.find((item) => item.event === `barberflow_${name}_click`);
    return {
      name,
      label: name === "plus" ? "BarberFlow Plus" : "BarberFlow Premium",
      clicks: metric?.count ?? 0,
      users: metric?.users ?? 0,
      previous: metric?.previous ?? (ctx.previous ? 0 : null),
      share: null as number | null,
    };
  });
  const totalModuleClicks = moduleClicks.reduce((total, item) => total + item.clicks, 0);
  for (const item of moduleClicks) {
    item.share = totalModuleClicks > 0 ? item.clicks / totalModuleClicks : null;
  }

  const byDate = new Map<string, Record<string, number>>();
  for (const row of trend) {
    const key = TREND_EVENTS[row.dimensions.eventName as keyof typeof TREND_EVENTS];
    if (!key) continue;
    const date = gaDate(row.dimensions.date);
    const entry = byDate.get(date) ?? {};
    entry[key] = (entry[key] ?? 0) + row.metrics.eventCount;
    byDate.set(date, entry);
  }

  const { funnel, funnelError } = await getFunnel(ctx);

  return {
    page: {
      users: pageUsers,
      views: metricValue(page, "screenPageViews", ctx),
      sessions: metricValue(page, "sessions", ctx),
      avgEngagementTime: averageEngagement(page, ctx),
    },
    events: eventMetrics,
    modules: moduleClicks,
    interestUsers: sumMetric(rowsFor(interest, "current"), "totalUsers"),
    contactUsers: contact.users,
    contactRate: contact.rate,
    contactRateNote: contact.note,
    contactIncludesChannels: channels !== null,
    commercialChannels: channels
      ? (["whatsapp_click", "instagram_click"] as const).map((event) => {
          const row = channels[0].find((item) => item.dimensions.eventName === event);
          return {
            event,
            label: format(ctx.m.commercialChannel, { label: ctx.m.events[event] }),
            count: row?.metrics.eventCount ?? 0,
            users: row?.metrics.totalUsers ?? 0,
          };
        })
      : null,
    trend: fillDaily(ctx.range, (date) => {
      const entry = byDate.get(date) ?? {};
      return {
        plus: entry.plus ?? 0,
        premium: entry.premium ?? 0,
        demo: entry.demo ?? 0,
        quote: entry.quote ?? 0,
      };
    }),
    funnel,
    funnelError,
  };
}

/** Calcula a taxa somente quando numerador e denominador são compatíveis. */
function contactRate(
  ctx: SectionContext,
  pageUsers: number,
  contactUsers: number,
  channelsMeasured: boolean,
): { rate: number | null; users: number | null; note: string } {
  const channelsConfigured = !!commercialContact.whatsapp || !!commercialContact.instagram;

  if (channelsConfigured && !channelsMeasured) {
    return {
      rate: null,
      users: null,
      note: ctx.m.contactRate.channelsNeedContext,
    };
  }
  if (pageUsers === 0) {
    return { rate: null, users: contactUsers, note: ctx.m.contactRate.noVisitors };
  }
  if (contactUsers > pageUsers) {
    return {
      rate: null,
      users: contactUsers,
      note: ctx.m.contactRate.inconsistent,
    };
  }

  const scope = channelsMeasured ? ctx.m.contactRate.scopeWithChannels : ctx.m.contactRate.scopeDirect;
  return {
    rate: contactUsers / pageUsers,
    users: contactUsers,
    note: format(ctx.m.contactRate.note, { scope }),
  };
}

const eventStep = (eventName: string): GaFilterExpression => ({ funnelEventFilter: { eventName } });

const commercialEventStep = (eventName: string): GaFilterExpression => ({
  funnelEventFilter: {
    eventName,
    funnelParameterFilterExpression: {
      funnelParameterFilter: {
        eventParameterName: "contact_context",
        stringFilter: { matchType: "EXACT", value: "commercial" },
      },
    },
  },
});

const pageStep = (...pagePaths: string[]): GaFilterExpression => ({
  funnelFieldFilter: { fieldName: "pagePath", inListFilter: { values: pagePaths } },
});

/**
 * Os nomes enviados ao GA4 ficam fixos (independentes do idioma); o rótulo
 * exibido vem de `key` (metricas.data.funnel).
 */
const FUNNEL_STEPS = [
  { key: "portfolio" as const, name: "Acessou o portfólio", filterExpression: pageStep("/") },
  { key: "landing" as const, name: "Acessou a landing page", filterExpression: pageStep(...barberflowPagePaths) },
  { key: "modules" as const, name: "Visualizou os módulos", filterExpression: eventStep("barberflow_modules_view") },
  {
    key: "interest" as const,
    name: "Interesse no Plus ou Premium",
    filterExpression: { orGroup: { expressions: BARBERFLOW_INTEREST_EVENTS.map(eventStep) } },
  },
  {
    key: "contact" as const,
    name: "Clicou em contato comercial",
    filterExpression: {
      orGroup: {
        expressions: [
          ...BARBERFLOW_CONTACT_EVENTS.map(eventStep),
          {
            andGroup: {
              expressions: [
                pageStep(...barberflowPagePaths),
                { orGroup: { expressions: SHARED_CONTACT_EVENTS.map(commercialEventStep) } },
              ],
            },
          },
        ],
      },
    },
  },
];

/**
 * Funil sequencial calculado pelo próprio GA4 (runFunnelReport, v1alpha).
 * É um funil aberto: quem chega direto à landing page entra na etapa 2.
 * Se a API não conseguir calculá-lo, o dashboard não exibe um funil aproximado.
 */
async function getFunnel(
  ctx: SectionContext,
): Promise<{ funnel: FunnelStep[] | null; funnelError: string | null }> {
  try {
    const result = await runFunnelReport({
      dateRanges: [{ startDate: ctx.range.start, endDate: ctx.range.end }],
      funnel: { isOpenFunnel: true, steps: FUNNEL_STEPS.map(({ name, filterExpression }) => ({ name, filterExpression })) },
    });

    const steps = FUNNEL_STEPS.map((step, index) => {
      const row = result.steps.find((item) => item.name.replace(/^\d+\.\s*/, "") === step.name)
        ?? result.steps[index];
      return {
        name: ctx.m.funnel[step.key],
        users: row?.metrics.activeUsers ?? 0,
        completionRate: row?.metrics.funnelStepCompletionRate ?? null,
        abandonments: row?.metrics.funnelStepAbandonments ?? null,
      };
    });

    if (result.steps.length < FUNNEL_STEPS.length && result.steps.length > 0) {
      return { funnel: null, funnelError: ctx.m.funnel.incomplete };
    }
    return { funnel: steps, funnelError: null };
  } catch (error) {
    if (error instanceof GaError && error.kind === "quota") throw error;
    return {
      funnel: null,
      funnelError: ctx.m.funnel.failed,
    };
  }
}
