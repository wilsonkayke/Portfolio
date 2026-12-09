"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import {
  DEFAULT_PRESET,
  isPeriodPreset,
  isValidDate,
  type PeriodPreset,
} from "@/lib/analytics/dates";

export type DashboardFilters = {
  preset: PeriodPreset;
  start: string | null;
  end: string | null;
  compare: boolean;
  /** Query string normalizada, compartilhada entre seções e a API. */
  query: string;
};

/** Filtros do dashboard guardados na URL (?periodo=&inicio=&fim=&comparar=). */
export function useDashboardFilters(): DashboardFilters {
  const params = useSearchParams();

  return useMemo(() => {
    const presetParam = params.get("periodo");
    const preset = isPeriodPreset(presetParam) ? presetParam : DEFAULT_PRESET;
    const start = preset === "custom" && isValidDate(params.get("inicio")) ? params.get("inicio") : null;
    const end = preset === "custom" && isValidDate(params.get("fim")) ? params.get("fim") : null;
    const compare = params.get("comparar") !== "0";

    const query = new URLSearchParams({ periodo: preset });
    if (start) query.set("inicio", start);
    if (end) query.set("fim", end);
    if (!compare) query.set("comparar", "0");

    return { preset, start, end, compare, query: query.toString() };
  }, [params]);
}
