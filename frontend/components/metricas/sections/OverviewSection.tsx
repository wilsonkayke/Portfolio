"use client";

import { Activity, Clock, Eye, MousePointerClick, Percent, Repeat, UserPlus, Users } from "lucide-react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n/messages";
import { useFormatters } from "../useFormatters";
import BarList from "../BarList";
import HourlyChart from "../HourlyChart";
import MetricCard from "../MetricCard";
import Panel from "../Panel";
import SectionShell from "../SectionShell";
import TrafficChart from "../TrafficChart";
import { chartColors } from "../theme";

export default function OverviewSection() {
  const messages = useMessages().metricas;
  const t = messages.overview;
  const f = useFormatters();
  return (
    <SectionShell section="overview">
      {(data) => {
        const { kpis } = data;
        return (
          <>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <MetricCard label={t.totalUsers} metric={kpis.totalUsers} format={f.number} icon={Users} />
              <MetricCard label={t.sessions} metric={kpis.sessions} format={f.number} icon={Activity} />
              <MetricCard label={t.pageViews} metric={kpis.pageViews} format={f.number} icon={Eye} />
              <MetricCard label={t.avgEngagement} metric={kpis.avgEngagementTime} format={f.duration} icon={Clock} hint={t.avgEngagementHint} />
              <MetricCard label={t.newUsers} metric={kpis.newUsers} format={f.number} icon={UserPlus} />
              <MetricCard label={t.returningUsers} metric={kpis.returningUsers} format={f.number} icon={Repeat} />
              <MetricCard label={t.engagementRate} metric={kpis.engagementRate} format={(value) => f.percent(value)} icon={Percent} />
              <MetricCard label={t.eventCount} metric={kpis.eventCount} format={f.number} icon={MousePointerClick} />
            </div>

            <div className="grid gap-4 xl:grid-cols-2">
              <Panel title={t.dailyVisitors}>
                <TrafficChart data={data.daily} series={[{ key: "users", label: t.visitorsSeries, color: chartColors.blue }]} />
              </Panel>
              <Panel title={t.dailyViews}>
                <TrafficChart data={data.daily} series={[{ key: "views", label: t.viewsSeries, color: chartColors.blueStrong }]} />
              </Panel>
            </div>

            <div className="grid gap-4 xl:grid-cols-3">
              <Panel title={t.hourly} description={t.hourlyDescription} className="xl:col-span-1">
                <HourlyChart data={data.hourly} />
              </Panel>
              <Panel title={t.topPages} className="xl:col-span-1">
                <BarList items={data.topPages.map((page) => ({ name: page.path, value: page.views, detail: format(messages.common.visitors, { count: f.number(page.users) }) }))} />
              </Panel>
              <Panel title={t.interactions} description={t.interactionsDescription} className="xl:col-span-1">
                <BarList items={data.interactions.map((item) => ({ name: item.label, value: item.count }))} showShare />
              </Panel>
            </div>
          </>
        );
      }}
    </SectionShell>
  );
}
