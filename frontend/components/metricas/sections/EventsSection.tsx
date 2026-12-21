"use client";

import { CUSTOM_DIMENSIONS } from "@/lib/analytics/events";
import EventsTable from "../EventsTable";
import { useMessages } from "@/components/i18n/I18nProvider";
import Panel from "../Panel";
import SectionShell from "../SectionShell";

export default function EventsSection() {
  const t = useMessages().metricas.eventsSection;
  return (
    <SectionShell section="events">
      {(data) => (
        <>
          <Panel title={t.registered} description={t.registeredDescription}>
            <EventsTable events={data.events} />
          </Panel>
          <Panel title={t.dimensions} description={t.dimensionsDescription}>
            <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
              {CUSTOM_DIMENSIONS.map((dimension) => (
                <li key={dimension.parameter} className="rounded-lg border border-(--m-line) bg-(--m-surface-2) px-3 py-2 text-sm">
                  <span className="font-mono text-xs text-(--m-blue)">{dimension.parameter}</span>
                  <span className="block text-neutral-300">{t.dimensionNames[dimension.parameter]}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </>
      )}
    </SectionShell>
  );
}
