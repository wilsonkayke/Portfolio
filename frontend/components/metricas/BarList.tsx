"use client";

import { EmptyData } from "./Panel";
import { useFormatters } from "./useFormatters";

type BarListItem = { name: string; value: number; detail?: string };

type BarListProps = {
  items: BarListItem[];
  tone?: "blue" | "gold";
  valueLabel?: string;
  showShare?: boolean;
  emptyMessage?: string;
  format?: (value: number) => string;
};

/** Ranking com barras horizontais proporcionais. */
export default function BarList({
  items,
  tone = "blue",
  valueLabel,
  showShare = false,
  emptyMessage,
  format,
}: BarListProps) {
  const f = useFormatters();
  const formatValue = format ?? f.number;
  const visible = items.filter((item) => item.value > 0);
  if (visible.length === 0) return <EmptyData message={emptyMessage} />;

  const max = Math.max(...visible.map((item) => item.value));
  const total = visible.reduce((sum, item) => sum + item.value, 0);
  const bar = tone === "gold" ? "bg-(--m-gold)/20" : "bg-(--m-blue)/15";

  return (
    <ol className="space-y-1.5" aria-label={valueLabel}>
      {visible.map((item, index) => (
        <li key={`${item.name}-${index}`} className="relative overflow-hidden rounded-md">
          <span
            aria-hidden="true"
            className={`absolute inset-y-0 left-0 rounded-md ${bar}`}
            style={{ width: `${Math.max((item.value / max) * 100, 2)}%` }}
          />
          <span className="relative flex items-center justify-between gap-3 px-3 py-2 text-sm">
            <span className="min-w-0">
              <span className="block truncate text-neutral-200">{item.name}</span>
              {item.detail && <span className="block truncate text-xs text-neutral-500">{item.detail}</span>}
            </span>
            <span className="shrink-0 text-right tabular-nums">
              <span className="font-medium text-white">{formatValue(item.value)}</span>
              {showShare && (
                <span className="ml-2 text-xs text-(--m-muted)">{f.percent(item.value / total)}</span>
              )}
            </span>
          </span>
        </li>
      ))}
    </ol>
  );
}
