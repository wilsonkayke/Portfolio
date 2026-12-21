import { defaultLocale, intlLocales, type Locale } from "@/lib/i18n/config";

/**
 * Períodos do dashboard. Todas as datas são strings YYYY-MM-DD no fuso da
 * propriedade GA4 (America/Bahia), que é como a Data API as interpreta.
 */
export const ANALYTICS_TIMEZONE = "America/Bahia";

/** Os rótulos ficam em messages/<idioma>.json (metricas.filters.presets). */
export const PERIOD_PRESETS = [
  { value: "today" },
  { value: "yesterday" },
  { value: "7d" },
  { value: "30d" },
  { value: "90d" },
  { value: "custom" },
] as const;

export type PeriodPreset = (typeof PERIOD_PRESETS)[number]["value"];
export type DateRange = { start: string; end: string };

export const DEFAULT_PRESET: PeriodPreset = "30d";
/** Data mínima aceita pela Data API. */
export const MIN_DATE = "2015-08-14";
export const MAX_RANGE_DAYS = 400;

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export function isPeriodPreset(value: string | null | undefined): value is PeriodPreset {
  return PERIOD_PRESETS.some((preset) => preset.value === value);
}

export function isValidDate(value: string | null | undefined): value is string {
  if (!value || !DATE_PATTERN.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

/** Data de hoje no fuso da propriedade. */
export function todayInTimezone(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: ANALYTICS_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function addDays(date: string, days: number): string {
  const value = new Date(`${date}T00:00:00Z`);
  value.setUTCDate(value.getUTCDate() + days);
  return value.toISOString().slice(0, 10);
}

export function daysBetween(range: DateRange): number {
  const start = Date.parse(`${range.start}T00:00:00Z`);
  const end = Date.parse(`${range.end}T00:00:00Z`);
  return Math.round((end - start) / 86_400_000) + 1;
}

export function listDates(range: DateRange): string[] {
  const dates: string[] = [];
  for (let date = range.start; date <= range.end; date = addDays(date, 1)) dates.push(date);
  return dates;
}

/** Códigos de erro traduzidos em metricas.filters.errors. */
export type RangeErrorCode = "invalid_dates" | "start_after_end" | "future_end" | "before_min" | "too_long";

export type RangeResult = { ok: true; range: DateRange } | { ok: false; error: RangeErrorCode };

/** Converte o filtro escolhido em um intervalo. "Últimos N dias" inclui o dia de hoje. */
export function resolveRange(
  preset: PeriodPreset,
  start?: string | null,
  end?: string | null,
  today = todayInTimezone(),
): RangeResult {
  switch (preset) {
    case "today":
      return { ok: true, range: { start: today, end: today } };
    case "yesterday": {
      const yesterday = addDays(today, -1);
      return { ok: true, range: { start: yesterday, end: yesterday } };
    }
    case "7d":
    case "30d":
    case "90d": {
      const days = Number.parseInt(preset, 10);
      return { ok: true, range: { start: addDays(today, -(days - 1)), end: today } };
    }
    case "custom": {
      if (!isValidDate(start) || !isValidDate(end)) {
        return { ok: false, error: "invalid_dates" };
      }
      if (start > end) return { ok: false, error: "start_after_end" };
      if (end > today) return { ok: false, error: "future_end" };
      if (start < MIN_DATE) return { ok: false, error: "before_min" };
      const range = { start, end };
      if (daysBetween(range) > MAX_RANGE_DAYS) {
        return { ok: false, error: "too_long" };
      }
      return { ok: true, range };
    }
  }
}

/** Período anterior equivalente, com o mesmo número de dias e imediatamente antes. */
export function previousRange(range: DateRange): DateRange {
  const length = daysBetween(range);
  const end = addDays(range.start, -1);
  return { start: addDays(end, -(length - 1)), end };
}

export function formatDateLabel(
  date: string,
  options: Intl.DateTimeFormatOptions = { day: "2-digit", month: "2-digit" },
  locale: Locale = defaultLocale,
): string {
  return new Intl.DateTimeFormat(intlLocales[locale], { timeZone: "UTC", ...options }).format(
    new Date(`${date}T00:00:00Z`),
  );
}

export function formatRangeLabel(range: DateRange, locale: Locale = defaultLocale): string {
  const options: Intl.DateTimeFormatOptions = { day: "2-digit", month: "2-digit", year: "numeric" };
  return range.start === range.end
    ? formatDateLabel(range.start, options, locale)
    : `${formatDateLabel(range.start, options, locale)} – ${formatDateLabel(range.end, options, locale)}`;
}
