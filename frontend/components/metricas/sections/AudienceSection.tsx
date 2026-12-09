"use client";

import type { AudienceData } from "@/lib/analytics/types";
import BarList from "../BarList";
import DonutChart from "../DonutChart";
import Heatmap from "../Heatmap";
import Panel from "../Panel";
import SectionShell from "../SectionShell";

/** Dispositivos, navegadores e sistemas operacionais. */
function DeviceChart({ data }: { data: AudienceData }) {
  return (
    <div className="grid gap-4 xl:grid-cols-3">
      <Panel title="Dispositivos">
        <DonutChart items={data.devices} centerLabel="usuários" />
      </Panel>
      <Panel title="Navegadores">
        <BarList items={data.browsers} showShare />
      </Panel>
      <Panel title="Sistemas operacionais">
        <BarList items={data.operatingSystems} showShare />
      </Panel>
    </div>
  );
}

/** Localização aproximada fornecida pelo GA4, sem localização precisa. */
function GeographicMetrics({ data }: { data: AudienceData }) {
  return (
    <div className="grid gap-4 xl:grid-cols-3">
      <Panel title="Países">
        <BarList items={data.countries} showShare />
      </Panel>
      <Panel title="Estados ou regiões">
        <BarList items={data.regions} showShare />
      </Panel>
      <Panel title="Cidades aproximadas" description="Estimadas pelo GA4; podem não estar disponíveis para todos os acessos.">
        <BarList items={data.cities} showShare />
      </Panel>
    </div>
  );
}

export default function AudienceSection() {
  return (
    <SectionShell section="audience">
      {(data) => (
        <>
          <DeviceChart data={data} />
          <GeographicMetrics data={data} />
          <Panel title="Dias e horários de maior movimento" description="Usuários ativos por dia da semana e hora (America/Bahia).">
            <Heatmap data={data.heatmap} />
          </Panel>
        </>
      )}
    </SectionShell>
  );
}
