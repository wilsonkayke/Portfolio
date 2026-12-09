import "server-only";
import { ANALYTICS_EVENTS, ANALYTICS_EVENT_NAMES, isAnalyticsEventName } from "../../events";
import type { EventsData } from "../../types";
import { runReports } from "../ga-client";
import { compareRanges, dims, mets, rowsFor, type SectionContext } from "../report-utils";

export async function getEvents(ctx: SectionContext): Promise<EventsData> {
  const [rows] = await runReports([
    {
      dateRanges: compareRanges(ctx),
      dimensions: dims("eventName"),
      metrics: mets("eventCount", "totalUsers"),
      limit: 250,
    },
  ]);

  const current = rowsFor(rows, "current");
  const previous = rowsFor(rows, "previous");
  const names = new Set([...ANALYTICS_EVENT_NAMES, ...current.map((row) => row.dimensions.eventName)]);

  return {
    events: [...names]
      .map((name) => {
        const row = current.find((item) => item.dimensions.eventName === name);
        const before = previous.find((item) => item.dimensions.eventName === name);
        const custom = isAnalyticsEventName(name);
        return {
          name,
          label: custom ? ANALYTICS_EVENTS[name].label : null,
          custom,
          count: row?.metrics.eventCount ?? 0,
          users: row?.metrics.totalUsers ?? 0,
          previous: ctx.previous ? (before?.metrics.eventCount ?? 0) : null,
        };
      })
      .sort((a, b) => b.count - a.count || Number(b.custom) - Number(a.custom)),
  };
}
