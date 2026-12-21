import "server-only";
import type { AudienceData, NamedValue } from "../../types";
import { runReports, type GaRow } from "../ga-client";
import { currentRange, dims, mets, orderByMetric, type SectionContext } from "../report-utils";

const NOT_SET = "(not set)";

function toNamed(
  ctx: SectionContext,
  rows: GaRow[],
  dimension: string,
  label = (value: string) => value,
): NamedValue[] {
  return rows.map((row) => {
    const value = row.dimensions[dimension];
    return {
      name: value === NOT_SET || !value ? ctx.m.notIdentified : label(value),
      value: row.metrics.activeUsers ?? 0,
    };
  });
}

export async function getAudience(ctx: SectionContext): Promise<AudienceData> {
  const report = (dimension: string, limit = 10) => ({
    dateRanges: currentRange(ctx),
    dimensions: dims(dimension),
    metrics: mets("activeUsers"),
    orderBys: orderByMetric("activeUsers"),
    limit,
  });

  const [devices, browsers, systems, countries, regions, cities, heatmap] = await runReports([
    report("deviceCategory"),
    report("browser"),
    report("operatingSystem"),
    report("country"),
    report("region"),
    report("city", 15),
    {
      dateRanges: currentRange(ctx),
      dimensions: dims("dayOfWeek", "hour"),
      metrics: mets("activeUsers"),
      limit: 200,
    },
  ]);

  const deviceLabels: Record<string, string> = ctx.m.devices;

  return {
    devices: toNamed(ctx, devices, "deviceCategory", (value) => deviceLabels[value] ?? value),
    browsers: toNamed(ctx, browsers, "browser"),
    operatingSystems: toNamed(ctx, systems, "operatingSystem"),
    countries: toNamed(ctx, countries, "country"),
    regions: toNamed(ctx, regions, "region"),
    cities: toNamed(ctx, cities, "city"),
    heatmap: heatmap.map((row) => ({
      day: Number(row.dimensions.dayOfWeek),
      hour: Number(row.dimensions.hour),
      users: row.metrics.activeUsers,
    })),
  };
}
