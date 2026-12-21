"use client";

import { Clock, Eye, LayoutGrid, MessageSquareMore, Users } from "lucide-react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { format, plural } from "@/lib/i18n/messages";
import { useFormatters } from "../useFormatters";
import type { BarberFlowData } from "@/lib/analytics/types";
import BarList from "../BarList";
import ConversionFunnel from "../ConversionFunnel";
import DonutChart from "../DonutChart";
import MetricCard, { DeltaBadge } from "../MetricCard";
import Panel, { EmptyData } from "../Panel";
import SectionShell from "../SectionShell";
import TrafficChart from "../TrafficChart";
import { chartColors } from "../theme";

const goldScale = [chartColors.gold, "#8a6d33", "#e6c27e", "#5c4a24"];

/** Comparativo entre BarberFlow Plus e Premium. */
function ModulesComparison({ modules }: { modules: BarberFlowData["modules"] }) {
  const t = useMessages().metricas.barberflow;
  const f = useFormatters();
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {modules.map((module) => (
        <div key={module.name} className="rounded-lg border border-(--m-line) bg-(--m-surface-2) p-4">
          <p className="text-sm font-semibold text-white">{module.label}</p>
          <dl className="mt-3 grid grid-cols-3 gap-2 text-xs">
            <div>
              <dt className="text-(--m-muted)">{t.clicks}</dt>
              <dd className="mt-1 text-lg font-semibold text-white tabular-nums">{f.number(module.clicks)}</dd>
            </div>
            <div>
              <dt className="text-(--m-muted)">{t.interested}</dt>
              <dd className="mt-1 text-lg font-semibold text-white tabular-nums">{f.number(module.users)}</dd>
            </div>
            <div>
              <dt className="text-(--m-muted)">{t.share}</dt>
              <dd className="mt-1 text-lg font-semibold text-(--m-gold) tabular-nums">{f.percent(module.share)}</dd>
            </div>
          </dl>
          <div className="mt-2">
            <DeltaBadge value={module.clicks} previous={module.previous} />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Indicadores comerciais da landing page do BarberFlow. */
function BarberFlowMetrics({ data }: { data: BarberFlowData }) {
  const messages = useMessages().metricas;
  const t = messages.barberflow;
  const f = useFormatters();
  const modulesView = data.events.find((event) => event.event === "barberflow_modules_view");
  const eventCount = (name: string) => data.events.find((event) => event.event === name)?.count ?? 0;

  const actions = [
    { name: t.actions.plus, value: eventCount("barberflow_plus_click") },
    { name: t.actions.premium, value: eventCount("barberflow_premium_click") },
    { name: t.actions.demo, value: eventCount("barberflow_demo_click") },
    { name: t.actions.quote, value: eventCount("barberflow_quote_click") },
    { name: t.actions.screenshots, value: eventCount("screenshot_view") },
    ...(data.commercialChannels ?? []).map((channel) => ({ name: channel.label, value: channel.count })),
  ];

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <MetricCard label={t.landingVisitors} metric={data.page.users} format={f.number} icon={Users} tone="gold" />
        <MetricCard label={t.pageViews} metric={data.page.views} format={f.number} icon={Eye} tone="gold" />
        <MetricCard label={t.avgEngagement} metric={data.page.avgEngagementTime} format={f.duration} icon={Clock} tone="gold" />
        <MetricCard
          label={t.modulesViews}
          metric={{ value: modulesView?.count ?? 0, previous: modulesView?.previous ?? null }}
          format={f.number}
          icon={LayoutGrid}
          tone="gold"
          hint={plural(t.modulesViewsHint, modulesView?.users ?? 0, { count: f.number(modulesView?.users ?? 0) })}
        />
        <MetricCard
          label={t.contactRate}
          metric={{ value: data.contactRate ?? 0, previous: null }}
          format={(value) => (data.contactRate === null ? "—" : f.percent(value))}
          icon={MessageSquareMore}
          tone="gold"
          hint={
            data.contactRate === null
              ? data.contactRateNote
              : format(t.contactRateHint, {
                  users: f.number(data.contactUsers),
                  total: f.number(data.page.users.value),
                  note: data.contactRateNote,
                })
          }
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Panel
          title={t.comparison}
          description={plural(t.interestDescription, data.interestUsers, { count: f.number(data.interestUsers) })}
          className="xl:col-span-2"
        >
          <ModulesComparison modules={data.modules} />
        </Panel>
        <Panel title={t.clickShare}>
          <DonutChart
            items={data.modules.map((module) => ({ name: module.name === "plus" ? "Plus" : "Premium", value: module.clicks }))}
            colors={goldScale}
            centerLabel={messages.common.clicks}
          />
        </Panel>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Panel title={t.trend} className="xl:col-span-2">
          <TrafficChart
            data={data.trend}
            series={[
              { key: "plus", label: "Plus", color: chartColors.gold },
              { key: "premium", label: "Premium", color: "#e6c27e" },
              { key: "demo", label: t.series.demo, color: chartColors.blue },
              { key: "quote", label: t.series.quote, color: "#93c5fd" },
            ]}
          />
        </Panel>
        <Panel title={t.commercialClicks} description={t.commercialClicksDescription}>
          <BarList items={actions} tone="gold" />
        </Panel>
      </div>

      <Panel
        title={t.funnel}
        description={t.funnelDescription}
      >
        {data.funnel ? <ConversionFunnel steps={data.funnel} /> : <EmptyData message={data.funnelError ?? t.funnelUnavailable} />}
      </Panel>
    </>
  );
}

export default function BarberFlowSection() {
  return <SectionShell section="barberflow">{(data) => <BarberFlowMetrics data={data} />}</SectionShell>;
}
