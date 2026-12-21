"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useMessages } from "@/components/i18n/I18nProvider";
import { useFormatters } from "./useFormatters";
import { EmptyData } from "./Panel";
import { chartColors, tooltipStyle } from "./theme";

/** Sessões por hora do dia (fuso America/Bahia). */
export default function HourlyChart({ data }: { data: { hour: number; sessions: number }[] }) {
  const t = useMessages().metricas.common;
  const f = useFormatters();
  if (!data.some((item) => item.sessions > 0)) return <EmptyData />;

  return (
    <div className="h-60 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
          <CartesianGrid stroke={chartColors.grid} vertical={false} />
          <XAxis
            dataKey="hour"
            tickFormatter={(hour: number) => `${hour}h`}
            stroke={chartColors.axis}
            fontSize={11}
            tickLine={false}
            axisLine={false}
            interval={2}
          />
          <YAxis stroke={chartColors.axis} fontSize={11} tickLine={false} axisLine={false} allowDecimals={false} width={48} />
          <Tooltip
            {...tooltipStyle}
            labelFormatter={(hour) => `${hour}h – ${hour}h59`}
            formatter={(value) => [f.number(Number(value)), t.sessions]}
          />
          <Bar dataKey="sessions" fill={chartColors.blueStrong} radius={[3, 3, 0, 0]} maxBarSize={24} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
