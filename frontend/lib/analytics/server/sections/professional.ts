import "server-only";
import {
  ANALYTICS_EVENTS,
  PROFESSIONAL_EVENTS,
  SHARED_CONTACT_EVENTS,
  type AnalyticsEventName,
} from "../../events";
import type { ProfessionalData } from "../../types";
import { andFilter, exactFilter, inListFilter, runReports, type GaRow } from "../ga-client";
import {
  compareRanges,
  currentRange,
  dims,
  fillDaily,
  gaDate,
  mets,
  rowsFor,
  sumMetric,
  withCustomDimension,
  type SectionContext,
} from "../report-utils";

const isShared = (event: string) => (SHARED_CONTACT_EVENTS as readonly string[]).includes(event);
const EXCLUSIVE_EVENTS = PROFESSIONAL_EVENTS.filter((event) => !isShared(event));
const professionalFilter = andFilter(
  inListFilter("eventName", SHARED_CONTACT_EVENTS),
  exactFilter("customEvent:contact_context", "professional"),
);

export async function getProfessional(ctx: SectionContext): Promise<ProfessionalData> {
  const [exclusive, exclusiveDaily] = await runReports([
    {
      dateRanges: compareRanges(ctx),
      dimensions: dims("eventName"),
      metrics: mets("eventCount", "totalUsers"),
      dimensionFilter: inListFilter("eventName", EXCLUSIVE_EVENTS),
    },
    {
      dateRanges: currentRange(ctx),
      dimensions: dims("date", "eventName"),
      metrics: mets("eventCount"),
      dimensionFilter: inListFilter("eventName", EXCLUSIVE_EVENTS),
      limit: 5000,
    },
  ]);

  // WhatsApp e Instagram existem nos dois contextos: só contam como profissionais via contact_context.
  const shared = await withCustomDimension(ctx, "contact_context", () =>
    runReports([
      {
        dateRanges: compareRanges(ctx),
        dimensions: dims("eventName"),
        metrics: mets("eventCount", "totalUsers"),
        dimensionFilter: professionalFilter,
      },
      {
        dateRanges: currentRange(ctx),
        dimensions: dims("date", "eventName"),
        metrics: mets("eventCount"),
        dimensionFilter: professionalFilter,
        limit: 5000,
      },
    ]),
  );

  const contextAvailable = shared !== null;
  const totals: GaRow[] = [...exclusive, ...(shared?.[0] ?? [])];
  const daily: GaRow[] = [...exclusiveDaily, ...(shared?.[1] ?? [])];

  const items = PROFESSIONAL_EVENTS.map((event) => {
    const rows = totals.filter((row) => row.dimensions.eventName === event);
    const current = rowsFor(rows, "current");
    return {
      event,
      label: ANALYTICS_EVENTS[event].label,
      count: sumMetric(current, "eventCount"),
      users: sumMetric(current, "totalUsers"),
      previous: ctx.previous ? sumMetric(rowsFor(rows, "previous"), "eventCount") : null,
      contextAvailable: !isShared(event) || contextAvailable,
    };
  }).sort((a, b) => b.count - a.count);

  const byDate = new Map<string, Partial<Record<AnalyticsEventName, number>>>();
  for (const row of daily) {
    const date = gaDate(row.dimensions.date);
    const entry = byDate.get(date) ?? {};
    const event = row.dimensions.eventName as AnalyticsEventName;
    entry[event] = (entry[event] ?? 0) + row.metrics.eventCount;
    byDate.set(date, entry);
  }

  return {
    items,
    contextAvailable,
    daily: fillDaily(ctx.range, (date) => {
      const entry = byDate.get(date) ?? {};
      return Object.fromEntries(PROFESSIONAL_EVENTS.map((event) => [event, entry[event] ?? 0]));
    }),
  };
}
