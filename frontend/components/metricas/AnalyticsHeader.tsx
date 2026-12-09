"use client";

import { usePathname } from "next/navigation";
import { Clock } from "lucide-react";
import { ANALYTICS_TIMEZONE, previousRange, resolveRange } from "@/lib/analytics/dates";
import { formatRangeLabel } from "@/lib/analytics/dates";
import DateRangeFilter from "./DateRangeFilter";
import { findNavItem } from "./navigation";
import { useDashboardFilters } from "./useDashboardFilters";

/** Título da seção, filtros e informações sobre o período consultado. */
export default function AnalyticsHeader() {
  const pathname = usePathname();
  const item = findNavItem(pathname);
  const filters = useDashboardFilters();
  const result = resolveRange(filters.preset, filters.start, filters.end);

  return (
    <header className="space-y-5 border-b border-(--m-line) pb-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">{item.label}</h1>
        <p className="mt-1 text-sm text-(--m-muted)">{item.description}</p>
      </div>

      <DateRangeFilter />

      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-500">
        <Clock aria-hidden="true" className="size-3.5" />
        {result.ok ? (
          <>
            <span>
              Período: <span className="text-neutral-300">{formatRangeLabel(result.range)}</span>
            </span>
            {filters.compare && (
              <span>· comparado a {formatRangeLabel(previousRange(result.range))}</span>
            )}
          </>
        ) : (
          <span>Período inválido</span>
        )}
        <span>
          · fuso {ANALYTICS_TIMEZONE} · os dados do GA4 podem levar de algumas horas até 48 h para serem processados
        </span>
      </p>
    </header>
  );
}
