"use client";

import { formatNumber, formatPercent } from "@/lib/analytics/format";
import type { AcquisitionData } from "@/lib/analytics/types";
import BarList from "../BarList";
import DonutChart from "../DonutChart";
import Panel, { EmptyData } from "../Panel";
import SectionShell from "../SectionShell";

/** Principais origens agrupadas e canais padrão do GA4. */
function TrafficSources({ data }: { data: AcquisitionData }) {
  return (
    <div className="grid gap-4 xl:grid-cols-3">
      <Panel title="Origens dos visitantes" description="Sessões agrupadas por origem.">
        <DonutChart items={data.buckets} centerLabel="sessões" />
      </Panel>
      <Panel title="Canais do GA4" description="Agrupamento padrão de canais.">
        <BarList items={data.channels.map((channel) => ({ name: channel.name, value: channel.value, detail: `${formatNumber(channel.users)} visitantes` }))} showShare />
      </Panel>
      <Panel title="Origem / mídia">
        <BarList items={data.sources.map((source) => ({ name: `${source.source} / ${source.medium}`, value: source.sessions }))} />
      </Panel>
    </div>
  );
}

function CampaignsTable({ campaigns }: { campaigns: AcquisitionData["campaigns"] }) {
  if (campaigns.length === 0) {
    return (
      <EmptyData message="Nenhuma campanha UTM registrada no período. Use links com utm_source, utm_medium, utm_campaign e utm_content." />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead>
          <tr className="border-b border-(--m-line) text-xs text-(--m-muted)">
            <th scope="col" className="py-2 pr-4 font-medium">utm_campaign</th>
            <th scope="col" className="py-2 pr-4 font-medium">utm_source</th>
            <th scope="col" className="py-2 pr-4 font-medium">utm_medium</th>
            <th scope="col" className="py-2 pr-4 font-medium">utm_content</th>
            <th scope="col" className="py-2 pr-4 text-right font-medium">Sessões</th>
            <th scope="col" className="py-2 pr-4 text-right font-medium">Visitantes</th>
            <th scope="col" className="py-2 text-right font-medium">Engajamento</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-(--m-line) text-neutral-200">
          {campaigns.map((campaign, index) => (
            <tr key={`${campaign.campaign}-${campaign.source}-${campaign.medium}-${campaign.content}-${index}`}>
              <th scope="row" className="py-2.5 pr-4 font-mono text-xs font-normal text-white">{campaign.campaign}</th>
              <td className="py-2.5 pr-4">{campaign.source}</td>
              <td className="py-2.5 pr-4">{campaign.medium}</td>
              <td className="py-2.5 pr-4">{campaign.content}</td>
              <td className="py-2.5 pr-4 text-right tabular-nums">{formatNumber(campaign.sessions)}</td>
              <td className="py-2.5 pr-4 text-right tabular-nums">{formatNumber(campaign.users)}</td>
              <td className="py-2.5 text-right tabular-nums">
                {formatPercent(campaign.sessions > 0 ? campaign.engagedSessions / campaign.sessions : null)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function AcquisitionSection() {
  return (
    <SectionShell section="acquisition">
      {(data) => (
        <>
          <TrafficSources data={data} />
          <Panel
            title="Campanhas UTM"
            description="Exemplo de link: ?utm_source=instagram&utm_medium=social&utm_campaign=prospeccao_salvador&utm_content=story"
          >
            <CampaignsTable campaigns={data.campaigns} />
          </Panel>
        </>
      )}
    </SectionShell>
  );
}
