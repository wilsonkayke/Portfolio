"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { formatNumber, formatPercent } from "@/lib/analytics/format";
import { EmptyData } from "./Panel";
import { categoricalBlues, tooltipStyle } from "./theme";

type DonutChartProps = {
  items: { name: string; value: number }[];
  colors?: string[];
  centerLabel?: string;
};

/** Participação percentual de categorias (dispositivos, módulos…). */
export default function DonutChart({ items, colors = categoricalBlues, centerLabel }: DonutChartProps) {
  const visible = items.filter((item) => item.value > 0);
  const total = visible.reduce((sum, item) => sum + item.value, 0);
  if (total === 0) return <EmptyData />;

  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
      <div className="relative size-40 shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={visible}
              dataKey="value"
              nameKey="name"
              innerRadius="64%"
              outerRadius="100%"
              paddingAngle={visible.length > 1 ? 2 : 0}
              stroke="none"
              isAnimationActive={false}
            >
              {visible.map((item, index) => (
                <Cell key={item.name} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip
              {...tooltipStyle}
              formatter={(value, name) => [`${formatNumber(Number(value))} (${formatPercent(Number(value) / total)})`, name]}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-lg font-semibold text-white tabular-nums">{formatNumber(total)}</span>
          {centerLabel && <span className="text-[11px] text-(--m-muted)">{centerLabel}</span>}
        </div>
      </div>
      <ul className="w-full min-w-0 space-y-2">
        {visible.map((item, index) => (
          <li key={item.name} className="flex items-center justify-between gap-3 text-sm">
            <span className="flex min-w-0 items-center gap-2">
              <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full" style={{ background: colors[index % colors.length] }} />
              <span className="truncate text-neutral-200">{item.name}</span>
            </span>
            <span className="shrink-0 tabular-nums text-white">
              {formatPercent(item.value / total)}
              <span className="ml-2 text-xs text-(--m-muted)">{formatNumber(item.value)}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
