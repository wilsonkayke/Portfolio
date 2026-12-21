"use client";

import { useMessages } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n/messages";
import { useFormatters } from "../useFormatters";
import type { AcquisitionData } from "@/lib/analytics/types";
import BarList from "../BarList";
import DonutChart from "../DonutChart";
import Panel, { EmptyData } from "../Panel";
import SectionShell from "../SectionShell";

/** Principais origens agrupadas e canais padrão do GA4. */
function TrafficSources({ data }: { data: AcquisitionData }) {
  const messages = useMessages().metricas;
  const t = messages.acquisition;
  const f = useFormatters();
  return (
    <div className="grid gap-4 xl:grid-cols-3">
      <Panel title={t.sources} description={t.sourcesDescription}>
        <DonutChart items={data.buckets} centerLabel={messages.common.sessionsLower} />
      </Panel>
      <Panel title={t.channels} description={t.channelsDescription}>
        <BarList items={data.channels.map((channel) => ({ name: channel.name, value: channel.value, detail: format(messages.common.visitors, { count: f.number(channel.users) }) }))} showShare />
      </Panel>
      <Panel title={t.sourceMedium}>
        <BarList items={data.sources.map((source) => ({ name: `${source.source} / ${source.medium}`, value: source.sessions }))} />
      </Panel>
    </div>
  );
}

function CampaignsTable({ campaigns }: { campaigns: AcquisitionData["campaigns"] }) {
  const messages = useMessages().metricas;
  const t = messages.acquisition;
  const f = useFormatters();
  if (campaigns.length === 0) {
    return <EmptyData message={t.campaignsEmpty} />;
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
            <th scope="col" className="py-2 pr-4 text-right font-medium">{messages.common.sessions}</th>
            <th scope="col" className="py-2 pr-4 text-right font-medium">{t.visitors}</th>
            <th scope="col" className="py-2 text-right font-medium">{t.engagement}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-(--m-line) text-neutral-200">
          {campaigns.map((campaign, index) => (
            <tr key={`${campaign.campaign}-${campaign.source}-${campaign.medium}-${campaign.content}-${index}`}>
              <th scope="row" className="py-2.5 pr-4 font-mono text-xs font-normal text-white">{campaign.campaign}</th>
              <td className="py-2.5 pr-4">{campaign.source}</td>
              <td className="py-2.5 pr-4">{campaign.medium}</td>
              <td className="py-2.5 pr-4">{campaign.content}</td>
              <td className="py-2.5 pr-4 text-right tabular-nums">{f.number(campaign.sessions)}</td>
              <td className="py-2.5 pr-4 text-right tabular-nums">{f.number(campaign.users)}</td>
              <td className="py-2.5 text-right tabular-nums">
                {f.percent(campaign.sessions > 0 ? campaign.engagedSessions / campaign.sessions : null)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function AcquisitionSection() {
  const t = useMessages().metricas.acquisition;
  return (
    <SectionShell section="acquisition">
      {(data) => (
        <>
          <TrafficSources data={data} />
          <Panel
            title={t.campaigns}
            description={t.campaignsDescription}
          >
            <CampaignsTable campaigns={data.campaigns} />
          </Panel>
        </>
      )}
    </SectionShell>
  );
}
