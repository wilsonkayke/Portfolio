import { defaultLocale, intlLocales, type Locale } from "@/lib/i18n/config";

const cache = new Map<string, Intl.NumberFormat>();

function numberFormat(locale: Locale, options: Intl.NumberFormatOptions): Intl.NumberFormat {
  const key = `${locale}:${JSON.stringify(options)}`;
  let formatter = cache.get(key);
  if (!formatter) {
    formatter = new Intl.NumberFormat(intlLocales[locale], options);
    cache.set(key, formatter);
  }
  return formatter;
}

export function formatNumber(value: number | null | undefined, locale: Locale = defaultLocale): string {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  return numberFormat(locale, { maximumFractionDigits: 0 }).format(value);
}

/** Recebe uma fração (0.42) e devolve "42%" (ou "42 %", conforme o idioma). */
export function formatPercent(
  value: number | null | undefined,
  digits = 1,
  locale: Locale = defaultLocale,
): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return "—";
  return numberFormat(locale, { style: "percent", maximumFractionDigits: digits }).format(value);
}

/** Segundos em "1 min 23 s" (unidades iguais em português e espanhol). */
export function formatDuration(seconds: number | null | undefined): string {
  if (seconds === null || seconds === undefined || !Number.isFinite(seconds)) return "—";
  const total = Math.round(seconds);
  const minutes = Math.floor(total / 60);
  const rest = total % 60;
  if (minutes === 0) return `${rest} s`;
  if (minutes < 60) return `${minutes} min ${rest} s`;
  return `${Math.floor(minutes / 60)} h ${minutes % 60} min`;
}

export function formatCompact(value: number, locale: Locale = defaultLocale): string {
  return numberFormat(locale, { notation: "compact", maximumFractionDigits: 1 }).format(value);
}

/** Variação relativa. Retorna null quando não há base de comparação. */
export function computeDelta(current: number, previous: number | null | undefined): number | null {
  if (previous === null || previous === undefined || previous === 0) return null;
  return (current - previous) / previous;
}

export function safeRatio(part: number, total: number): number | null {
  return total > 0 ? part / total : null;
}

/** Formatadores já ligados a um idioma, para uso nos componentes. */
export function createFormatters(locale: Locale) {
  return {
    number: (value: number | null | undefined) => formatNumber(value, locale),
    percent: (value: number | null | undefined, digits = 1) => formatPercent(value, digits, locale),
    duration: formatDuration,
    compact: (value: number) => formatCompact(value, locale),
  };
}

export type Formatters = ReturnType<typeof createFormatters>;
