"use client";

import type { EventsData } from "@/lib/analytics/types";
import { useMessages } from "@/components/i18n/I18nProvider";
import { DeltaBadge } from "./MetricCard";
import { useFormatters } from "./useFormatters";

/** Todos os eventos do período, destacando os personalizados configurados. */
export default function EventsTable({ events }: { events: EventsData["events"] }) {
  const t = useMessages().metricas.eventsTable;
  const f = useFormatters();
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[560px] text-left text-sm">
        <thead>
          <tr className="border-b border-(--m-line) text-xs text-(--m-muted)">
            <th scope="col" className="py-2 pr-4 font-medium">{t.event}</th>
            <th scope="col" className="py-2 pr-4 font-medium">{t.type}</th>
            <th scope="col" className="py-2 pr-4 text-right font-medium">{t.count}</th>
            <th scope="col" className="py-2 pr-4 text-right font-medium">{t.users}</th>
            <th scope="col" className="py-2 text-right font-medium">{t.change}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-(--m-line)">
          {events.map((event) => (
            <tr key={event.name} className={event.count === 0 ? "text-neutral-500" : "text-neutral-200"}>
              <td className="py-2.5 pr-4">
                <span className="font-mono text-xs">{event.name}</span>
                {event.label && <span className="block text-xs text-neutral-500">{event.label}</span>}
              </td>
              <td className="py-2.5 pr-4 text-xs">
                {event.custom ? (
                  <span className="rounded border border-(--m-blue)/30 px-1.5 py-0.5 text-(--m-blue)">{t.custom}</span>
                ) : (
                  <span className="text-neutral-500">{t.automatic}</span>
                )}
              </td>
              <td className="py-2.5 pr-4 text-right tabular-nums">
                {event.count > 0 ? f.number(event.count) : t.noRecords}
              </td>
              <td className="py-2.5 pr-4 text-right tabular-nums">{f.number(event.users)}</td>
              <td className="py-2.5 text-right">
                <DeltaBadge value={event.count} previous={event.previous} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
