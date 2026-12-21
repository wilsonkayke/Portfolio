"use client";

import { format } from "@/lib/i18n/messages";
import { useMessages } from "@/components/i18n/I18nProvider";
import { EmptyData } from "./Panel";
import { useFormatters } from "./useFormatters";

/** Dias da semana x horários de maior movimento (usuários ativos). */
export default function Heatmap({ data }: { data: { day: number; hour: number; users: number }[] }) {
  const messages = useMessages().metricas;
  const f = useFormatters();
  const DAYS = messages.data.weekdays;
  const max = Math.max(0, ...data.map((item) => item.users));
  if (max === 0) return <EmptyData />;

  const value = (day: number, hour: number) =>
    data.find((item) => item.day === day && item.hour === hour)?.users ?? 0;

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] border-separate border-spacing-0.5 text-[10px]">
        <caption className="sr-only">{messages.charts.heatmapCaption}</caption>
        <thead>
          <tr>
            <th scope="col" className="w-10" />
            {Array.from({ length: 24 }, (_, hour) => (
              <th key={hour} scope="col" className="font-normal text-neutral-500">
                {hour % 3 === 0 ? `${hour}h` : ""}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {DAYS.map((label, day) => (
            <tr key={label}>
              <th scope="row" className="pr-2 text-left font-normal text-(--m-muted)">
                {label}
              </th>
              {Array.from({ length: 24 }, (_, hour) => {
                const users = value(day, hour);
                const intensity = users / max;
                return (
                  <td
                    key={hour}
                    title={format(messages.charts.heatmapCell, { day: label, hour, count: f.number(users) })}
                    className="h-6 rounded-[3px]"
                    style={{
                      background: users > 0 ? `rgba(96, 165, 250, ${0.12 + intensity * 0.8})` : "#1b1b1e",
                    }}
                  >
                    <span className="sr-only">{f.number(users)}</span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
