"use client";

import { usePathname } from "next/navigation";
import { Clock } from "lucide-react";
import { ANALYTICS_TIMEZONE, previousRange, resolveRange } from "@/lib/analytics/dates";
import { formatRangeLabel } from "@/lib/analytics/dates";
import DateRangeFilter from "./DateRangeFilter";
import { findNavItem } from "./navigation";
import { useDashboardFilters } from "./useDashboardFilters";
import { useI18n } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n/messages";

/** Título da seção, filtros e informações sobre o período consultado. */
export default function AnalyticsHeader() {
  const pathname = usePathname();
  const item = findNavItem(pathname);
  const filters = useDashboardFilters();
  const result = resolveRange(filters.preset, filters.start, filters.end);
  const { locale, messages } = useI18n();
  const nav = messages.metricas.nav[item.key];
  const t = messages.metricas.header;

  return (
    <header className="space-y-5 border-b border-(--m-line) pb-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">{nav.label}</h1>
        <p className="mt-1 text-sm text-(--m-muted)">{nav.description}</p>
      </div>

      <DateRangeFilter />

      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-500">
        <Clock aria-hidden="true" className="size-3.5" />
        {result.ok ? (
          <>
            <span>
              {t.period} <span className="text-neutral-300">{formatRangeLabel(result.range, locale)}</span>
            </span>
            {filters.compare && (
              <span>{format(t.comparedTo, { range: formatRangeLabel(previousRange(result.range), locale) })}</span>
            )}
          </>
        ) : (
          <span>{t.invalidPeriod}</span>
        )}
        <span>
          {format(t.timezoneNote, { timezone: ANALYTICS_TIMEZONE })}
        </span>
      </p>
    </header>
  );
}
