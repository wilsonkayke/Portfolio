/**
 * Períodos do dashboard. Todas as datas são strings YYYY-MM-DD no fuso da
 * propriedade GA4 (America/Bahia), que é como a Data API as interpreta.
 */
export const ANALYTICS_TIMEZONE = "America/Bahia";

export const PERIOD_PRESETS = [
  { value: "today", label: "Hoje" },
  { value: "yesterday", label: "Ontem" },
  { value: "7d", label: "Últimos 7 dias" },
  { value: "30d", label: "Últimos 30 dias" },
  { value: "90d", label: "Últimos 90 dias" },
  { value: "custom", label: "Personalizado" },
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

export type RangeResult = { ok: true; range: DateRange } | { ok: false; error: string };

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
        return { ok: false, error: "Informe datas válidas de início e fim." };
      }
      if (start > end) return { ok: false, error: "A data inicial deve ser anterior à final." };
      if (end > today) return { ok: false, error: "A data final não pode estar no futuro." };
      if (start < MIN_DATE) return { ok: false, error: "Período anterior ao suportado pelo GA4." };
      const range = { start, end };
      if (daysBetween(range) > MAX_RANGE_DAYS) {
        return { ok: false, error: `Selecione no máximo ${MAX_RANGE_DAYS} dias.` };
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

export function formatDateLabel(date: string, options: Intl.DateTimeFormatOptions = { day: "2-digit", month: "2-digit" }): string {
  return new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC", ...options }).format(
    new Date(`${date}T00:00:00Z`),
  );
}

export function formatRangeLabel(range: DateRange): string {
  const options: Intl.DateTimeFormatOptions = { day: "2-digit", month: "2-digit", year: "numeric" };
  return range.start === range.end
    ? formatDateLabel(range.start, options)
    : `${formatDateLabel(range.start, options)} – ${formatDateLabel(range.end, options)}`;
}
