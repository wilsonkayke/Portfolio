"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatDateLabel } from "@/lib/analytics/dates";
import { useLocale } from "@/components/i18n/I18nProvider";
import { useFormatters } from "./useFormatters";
import { EmptyData } from "./Panel";
import { chartColors, tooltipStyle } from "./theme";

type Series = { key: string; label: string; color: string };

type TrafficChartProps = {
  data: ({ date: string } & Record<string, number | string>)[];
  series: Series[];
  height?: number;
};

/** Evolução diária de uma ou mais métricas. */
export default function TrafficChart({ data, series, height = 260 }: TrafficChartProps) {
  const locale = useLocale();
  const f = useFormatters();
  const hasData = data.some((point) => series.some(({ key }) => Number(point[key]) > 0));
  if (!hasData) return <EmptyData />;

  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
          <defs>
            {series.map(({ key, color }) => (
              <linearGradient key={key} id={`fill-${key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.25} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid stroke={chartColors.grid} vertical={false} />
          <XAxis
            dataKey="date"
            tickFormatter={(value: string) => formatDateLabel(value, undefined, locale)}
            stroke={chartColors.axis}
            fontSize={11}
            tickLine={false}
            axisLine={false}
            minTickGap={24}
          />
          <YAxis
            stroke={chartColors.axis}
            fontSize={11}
            tickLine={false}
            axisLine={false}
            allowDecimals={false}
            width={48}
          />
          <Tooltip
            {...tooltipStyle}
            labelFormatter={(value) => formatDateLabel(String(value), { day: "2-digit", month: "short", year: "numeric" }, locale)}
            formatter={(value, name) => [f.number(Number(value)), name]}
          />
          {series.length > 1 && (
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, color: chartColors.text }} />
          )}
          {series.map(({ key, label, color }) => (
            <Area
              key={key}
              type="monotone"
              dataKey={key}
              name={label}
              stroke={color}
              strokeWidth={2}
              fill={`url(#fill-${key})`}
              dot={false}
              activeDot={{ r: 4 }}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
