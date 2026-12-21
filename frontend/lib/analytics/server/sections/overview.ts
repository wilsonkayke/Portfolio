import "server-only";
import {
  ANALYTICS_EVENT_NAMES,
  isAnalyticsEventName,
  type AnalyticsEventName,
} from "../../events";
import type { EventMetric, OverviewData } from "../../types";
import { beginsWithFilter, inListFilter, notFilter, runReports, type GaRow } from "../ga-client";
import {
  averageEngagement,
  compareRanges,
  currentRange,
  dims,
  fillDaily,
  gaDate,
  metricValue,
  mets,
  orderByMetric,
  rowsFor,
  type SectionContext,
} from "../report-utils";

/** Converte um relatório por eventName em métricas de eventos configurados. */
export function toEventMetrics(rows: GaRow[], ctx: SectionContext): EventMetric[] {
  const current = rowsFor(rows, "current");
  const previous = rowsFor(rows, "previous");

  return current
    .map((row) => {
      const event = row.dimensions.eventName as AnalyticsEventName;
      const before = previous.find((item) => item.dimensions.eventName === event);
      return {
        event,
        label: isAnalyticsEventName(event) ? ctx.m.events[event] : event,
        count: row.metrics.eventCount ?? 0,
        users: row.metrics.totalUsers ?? 0,
        previous: ctx.previous ? (before?.metrics.eventCount ?? 0) : null,
      };
    })
    .sort((a, b) => b.count - a.count);
}

export async function getOverview(ctx: SectionContext): Promise<OverviewData> {
  const [totals, newVsReturning, daily, hourly, pages, interactions] = await runReports([
    {
      dateRanges: compareRanges(ctx),
      metrics: mets(
        "totalUsers",
        "sessions",
        "screenPageViews",
        "userEngagementDuration",
        "activeUsers",
        "newUsers",
        "engagementRate",
        "eventCount",
      ),
    },
    {
      dateRanges: compareRanges(ctx),
      dimensions: dims("newVsReturning"),
      metrics: mets("activeUsers"),
    },
    {
      dateRanges: currentRange(ctx),
      dimensions: dims("date"),
      metrics: mets("totalUsers", "screenPageViews", "sessions"),
      limit: 500,
    },
    {
      dateRanges: currentRange(ctx),
      dimensions: dims("hour"),
      metrics: mets("sessions"),
      limit: 24,
    },
    {
      dateRanges: currentRange(ctx),
      dimensions: dims("pagePath"),
      metrics: mets("screenPageViews", "totalUsers"),
      dimensionFilter: notFilter(beginsWithFilter("pagePath", "/metricas")),
      orderBys: orderByMetric("screenPageViews"),
      limit: 10,
    },
    {
      dateRanges: compareRanges(ctx),
      dimensions: dims("eventName"),
      metrics: mets("eventCount", "totalUsers"),
      dimensionFilter: inListFilter("eventName", ANALYTICS_EVENT_NAMES),
      limit: 50,
    },
  ]);

  const byDate = new Map(daily.map((row) => [gaDate(row.dimensions.date), row.metrics]));
  const byHour = new Map(hourly.map((row) => [Number(row.dimensions.hour), row.metrics.sessions]));
  const engagementRate = metricValue(totals, "engagementRate", ctx);

  return {
    kpis: {
      totalUsers: metricValue(totals, "totalUsers", ctx),
      sessions: metricValue(totals, "sessions", ctx),
      pageViews: metricValue(totals, "screenPageViews", ctx),
      avgEngagementTime: averageEngagement(totals, ctx),
      newUsers: metricValue(totals, "newUsers", ctx),
      returningUsers: metricValue(
        newVsReturning,
        "activeUsers",
        ctx,
        (row) => row.dimensions.newVsReturning === "returning",
      ),
      engagementRate,
      eventCount: metricValue(totals, "eventCount", ctx),
    },
    daily: fillDaily(ctx.range, (date) => ({
      users: byDate.get(date)?.totalUsers ?? 0,
      views: byDate.get(date)?.screenPageViews ?? 0,
      sessions: byDate.get(date)?.sessions ?? 0,
    })),
    hourly: Array.from({ length: 24 }, (_, hour) => ({ hour, sessions: byHour.get(hour) ?? 0 })),
    topPages: pages.map((row) => ({
      path: row.dimensions.pagePath,
      views: row.metrics.screenPageViews,
      users: row.metrics.totalUsers,
    })),
    interactions: toEventMetrics(interactions, ctx),
  };
}
