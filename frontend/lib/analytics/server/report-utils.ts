import "server-only";
import { listDates, type DateRange } from "../dates";
import type { MetricValue } from "../types";
import { GaError, type GaReportRequest, type GaRow } from "./ga-client";
import { format, type Messages } from "@/lib/i18n/messages";

export type SectionContext = {
  range: DateRange;
  previous: DateRange | null;
  warnings: string[];
  /** Textos gerados pelo servidor, no idioma da requisição. */
  m: Messages["metricas"]["data"];
};

export const dims = (...names: string[]) => names.map((name) => ({ name }));
export const mets = (...names: string[]) => names.map((name) => ({ name }));

/** Período atual e, quando houver comparação, o anterior (nomeados). */
export function compareRanges(ctx: SectionContext): GaReportRequest["dateRanges"] {
  const ranges = [{ startDate: ctx.range.start, endDate: ctx.range.end, name: "current" }];
  if (ctx.previous) {
    ranges.push({ startDate: ctx.previous.start, endDate: ctx.previous.end, name: "previous" });
  }
  return ranges;
}

export function currentRange(ctx: SectionContext): GaReportRequest["dateRanges"] {
  return [{ startDate: ctx.range.start, endDate: ctx.range.end }];
}

export const orderByMetric = (metricName: string) => [{ metric: { metricName }, desc: true }];

/** Com mais de um período a API acrescenta a dimensão "dateRange". */
export function rowsFor(rows: GaRow[], rangeName: "current" | "previous"): GaRow[] {
  return rows.filter((row) => (row.dimensions.dateRange ?? "current") === rangeName);
}

export function sumMetric(rows: GaRow[], metric: string): number {
  return rows.reduce((total, row) => total + (row.metrics[metric] ?? 0), 0);
}

/** Soma uma métrica nos dois períodos. */
export function metricValue(
  rows: GaRow[],
  metric: string,
  ctx: SectionContext,
  predicate: (row: GaRow) => boolean = () => true,
): MetricValue {
  const filtered = rows.filter(predicate);
  return {
    value: sumMetric(rowsFor(filtered, "current"), metric),
    previous: ctx.previous ? sumMetric(rowsFor(filtered, "previous"), metric) : null,
  };
}

/** Tempo médio de engajamento por usuário ativo, em segundos. */
export function averageEngagement(rows: GaRow[], ctx: SectionContext): MetricValue {
  const ratio = (rangeRows: GaRow[]) => {
    const users = sumMetric(rangeRows, "activeUsers");
    return users > 0 ? sumMetric(rangeRows, "userEngagementDuration") / users : 0;
  };
  return {
    value: ratio(rowsFor(rows, "current")),
    previous: ctx.previous ? ratio(rowsFor(rows, "previous")) : null,
  };
}

/** "20261209" → "2026-12-09". */
export function gaDate(value: string): string {
  return `${value.slice(0, 4)}-${value.slice(4, 6)}-${value.slice(6, 8)}`;
}

/** Garante um ponto por dia do período, preenchendo dias sem dados com zero. */
export function fillDaily<T extends object>(
  range: DateRange,
  build: (date: string) => T,
): ({ date: string } & T)[] {
  return listDates(range).map((date) => ({ date, ...build(date) }));
}

/**
 * Executa consultas que dependem de dimensões personalizadas. Se a dimensão
 * ainda não foi cadastrada no GA4, registra um aviso e devolve null em vez de
 * derrubar a seção inteira.
 */
export async function withCustomDimension<T>(
  ctx: SectionContext,
  parameter: string,
  run: () => Promise<T>,
): Promise<T | null> {
  try {
    return await run();
  } catch (error) {
    if (error instanceof GaError && error.kind === "custom_dimension") {
      const warning = format(ctx.m.customDimensionWarning, { parameter });
      if (!ctx.warnings.includes(warning)) ctx.warnings.push(warning);
      return null;
    }
    throw error;
  }
}
