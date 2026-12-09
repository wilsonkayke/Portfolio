"use client";

import { useState, type FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import { CalendarRange } from "lucide-react";
import {
  addDays,
  PERIOD_PRESETS,
  resolveRange,
  todayInTimezone,
  type PeriodPreset,
} from "@/lib/analytics/dates";
import { focusRing } from "./theme";
import { useDashboardFilters } from "./useDashboardFilters";

const control = `min-h-9 rounded-lg border border-(--m-line) bg-(--m-surface) px-3 text-sm text-white ${focusRing}`;

/** Filtro de período (fuso America/Bahia) e comparação com o período anterior. */
export default function DateRangeFilter() {
  const router = useRouter();
  const pathname = usePathname();
  const filters = useDashboardFilters();
  const today = todayInTimezone();

  const [customOpen, setCustomOpen] = useState(filters.preset === "custom");
  const [start, setStart] = useState(filters.start ?? addDays(today, -13));
  const [end, setEnd] = useState(filters.end ?? today);
  const [error, setError] = useState<string | null>(null);

  const navigate = (next: { preset: PeriodPreset; start?: string; end?: string; compare?: boolean }) => {
    const params = new URLSearchParams({ periodo: next.preset });
    if (next.preset === "custom" && next.start && next.end) {
      params.set("inicio", next.start);
      params.set("fim", next.end);
    }
    if (!(next.compare ?? filters.compare)) params.set("comparar", "0");
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const selectPreset = (preset: PeriodPreset) => {
    setError(null);
    if (preset === "custom") {
      setCustomOpen(true);
      return;
    }
    setCustomOpen(false);
    navigate({ preset });
  };

  const applyCustom = (event: FormEvent) => {
    event.preventDefault();
    const result = resolveRange("custom", start, end, today);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setError(null);
    navigate({ preset: "custom", start, end });
  };

  const selected = customOpen ? "custom" : filters.preset;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <div role="group" aria-label="Período" className="flex flex-wrap gap-1 rounded-lg border border-(--m-line) bg-(--m-surface) p-1">
          {PERIOD_PRESETS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={selected === value}
              onClick={() => selectPreset(value)}
              className={`min-h-8 rounded-md px-3 text-xs font-medium transition-colors ${focusRing} ${
                selected === value ? "bg-(--m-blue)/15 text-(--m-blue)" : "text-(--m-muted) hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg px-2 text-xs text-(--m-muted)">
          <input
            type="checkbox"
            checked={filters.compare}
            onChange={(event) =>
              navigate({
                preset: filters.preset,
                start: filters.start ?? undefined,
                end: filters.end ?? undefined,
                compare: event.target.checked,
              })
            }
            className="size-4 accent-(--m-blue)"
          />
          Comparar com o período anterior
        </label>
      </div>

      {customOpen && (
        <form onSubmit={applyCustom} className="flex flex-wrap items-end gap-2" aria-label="Período personalizado">
          <label className="flex flex-col gap-1 text-xs text-(--m-muted)">
            Início
            <input type="date" value={start} max={end} onChange={(event) => setStart(event.target.value)} className={control} required />
          </label>
          <label className="flex flex-col gap-1 text-xs text-(--m-muted)">
            Fim
            <input type="date" value={end} min={start} max={today} onChange={(event) => setEnd(event.target.value)} className={control} required />
          </label>
          <button
            type="submit"
            className={`inline-flex min-h-9 items-center gap-2 rounded-lg bg-(--m-blue) px-4 text-sm font-semibold text-neutral-950 transition-colors hover:bg-blue-300 ${focusRing}`}
          >
            <CalendarRange aria-hidden="true" className="size-4" />
            Aplicar
          </button>
          {error && (
            <p role="alert" className="w-full text-xs text-(--m-red)">
              {error}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
