import "server-only";
import type { AudienceData, NamedValue } from "../../types";
import { runReports, type GaRow } from "../ga-client";
import { currentRange, dims, mets, orderByMetric, type SectionContext } from "../report-utils";

const DEVICE_LABELS: Record<string, string> = {
  mobile: "Celular",
  desktop: "Computador",
  tablet: "Tablet",
  "smart tv": "Smart TV",
};

const NOT_SET = "(not set)";

function toNamed(rows: GaRow[], dimension: string, label = (value: string) => value): NamedValue[] {
  return rows.map((row) => {
    const value = row.dimensions[dimension];
    return {
      name: value === NOT_SET || !value ? "Não identificado" : label(value),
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

  return {
    devices: toNamed(devices, "deviceCategory", (value) => DEVICE_LABELS[value] ?? value),
    browsers: toNamed(browsers, "browser"),
    operatingSystems: toNamed(systems, "operatingSystem"),
    countries: toNamed(countries, "country"),
    regions: toNamed(regions, "region"),
    cities: toNamed(cities, "city"),
    heatmap: heatmap.map((row) => ({
      day: Number(row.dimensions.dayOfWeek),
      hour: Number(row.dimensions.hour),
      users: row.metrics.activeUsers,
    })),
  };
}
