"use client";

import { CUSTOM_DIMENSIONS } from "@/lib/analytics/events";
import EventsTable from "../EventsTable";
import Panel from "../Panel";
import SectionShell from "../SectionShell";

export default function EventsSection() {
  return (
    <SectionShell section="events">
      {(data) => (
        <>
          <Panel title="Eventos registrados" description="Eventos personalizados sem registros no período aparecem como “Sem registros”.">
            <EventsTable events={data.events} />
          </Panel>
          <Panel title="Dimensões personalizadas necessárias" description="Cadastre no GA4 em Administrador > Definições personalizadas (escopo: Evento).">
            <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
              {CUSTOM_DIMENSIONS.map((dimension) => (
                <li key={dimension.parameter} className="rounded-lg border border-(--m-line) bg-(--m-surface-2) px-3 py-2 text-sm">
                  <span className="font-mono text-xs text-(--m-blue)">{dimension.parameter}</span>
                  <span className="block text-neutral-300">{dimension.name}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </>
      )}
    </SectionShell>
  );
}
