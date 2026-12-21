"use client";

import type { AudienceData } from "@/lib/analytics/types";
import { useMessages } from "@/components/i18n/I18nProvider";
import BarList from "../BarList";
import DonutChart from "../DonutChart";
import Heatmap from "../Heatmap";
import Panel from "../Panel";
import SectionShell from "../SectionShell";

/** Dispositivos, navegadores e sistemas operacionais. */
function DeviceChart({ data }: { data: AudienceData }) {
  const messages = useMessages().metricas;
  const t = messages.audience;
  return (
    <div className="grid gap-4 xl:grid-cols-3">
      <Panel title={t.devices}>
        <DonutChart items={data.devices} centerLabel={messages.common.users} />
      </Panel>
      <Panel title={t.browsers}>
        <BarList items={data.browsers} showShare />
      </Panel>
      <Panel title={t.os}>
        <BarList items={data.operatingSystems} showShare />
      </Panel>
    </div>
  );
}

/** Localização aproximada fornecida pelo GA4, sem localização precisa. */
function GeographicMetrics({ data }: { data: AudienceData }) {
  const t = useMessages().metricas.audience;
  return (
    <div className="grid gap-4 xl:grid-cols-3">
      <Panel title={t.countries}>
        <BarList items={data.countries} showShare />
      </Panel>
      <Panel title={t.regions}>
        <BarList items={data.regions} showShare />
      </Panel>
      <Panel title={t.cities} description={t.citiesDescription}>
        <BarList items={data.cities} showShare />
      </Panel>
    </div>
  );
}

export default function AudienceSection() {
  const t = useMessages().metricas.audience;
  return (
    <SectionShell section="audience">
      {(data) => (
        <>
          <DeviceChart data={data} />
          <GeographicMetrics data={data} />
          <Panel title={t.heatmap} description={t.heatmapDescription}>
            <Heatmap data={data.heatmap} />
          </Panel>
        </>
      )}
    </SectionShell>
  );
}
