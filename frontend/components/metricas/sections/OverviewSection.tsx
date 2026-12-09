"use client";

import { Activity, Clock, Eye, MousePointerClick, Percent, Repeat, UserPlus, Users } from "lucide-react";
import { formatDuration, formatNumber, formatPercent } from "@/lib/analytics/format";
import BarList from "../BarList";
import HourlyChart from "../HourlyChart";
import MetricCard from "../MetricCard";
import Panel from "../Panel";
import SectionShell from "../SectionShell";
import TrafficChart from "../TrafficChart";
import { chartColors } from "../theme";

export default function OverviewSection() {
  return (
    <SectionShell section="overview">
      {(data) => {
        const { kpis } = data;
        return (
          <>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <MetricCard label="Visitantes únicos (estimado)" metric={kpis.totalUsers} format={formatNumber} icon={Users} />
              <MetricCard label="Sessões" metric={kpis.sessions} format={formatNumber} icon={Activity} />
              <MetricCard label="Visualizações de páginas" metric={kpis.pageViews} format={formatNumber} icon={Eye} />
              <MetricCard label="Tempo médio de engajamento" metric={kpis.avgEngagementTime} format={formatDuration} icon={Clock} hint="Por usuário ativo." />
              <MetricCard label="Visitantes novos" metric={kpis.newUsers} format={formatNumber} icon={UserPlus} />
              <MetricCard label="Visitantes recorrentes" metric={kpis.returningUsers} format={formatNumber} icon={Repeat} />
              <MetricCard label="Taxa de engajamento" metric={kpis.engagementRate} format={(value) => formatPercent(value)} icon={Percent} />
              <MetricCard label="Eventos registrados" metric={kpis.eventCount} format={formatNumber} icon={MousePointerClick} />
            </div>

            <div className="grid gap-4 xl:grid-cols-2">
              <Panel title="Evolução diária de visitantes">
                <TrafficChart data={data.daily} series={[{ key: "users", label: "Visitantes", color: chartColors.blue }]} />
              </Panel>
              <Panel title="Evolução das visualizações">
                <TrafficChart data={data.daily} series={[{ key: "views", label: "Visualizações", color: chartColors.blueStrong }]} />
              </Panel>
            </div>

            <div className="grid gap-4 xl:grid-cols-3">
              <Panel title="Acessos por horário" description="Sessões iniciadas em cada hora (America/Bahia)." className="xl:col-span-1">
                <HourlyChart data={data.hourly} />
              </Panel>
              <Panel title="Páginas mais visitadas" className="xl:col-span-1">
                <BarList items={data.topPages.map((page) => ({ name: page.path, value: page.views, detail: `${formatNumber(page.users)} visitantes` }))} />
              </Panel>
              <Panel title="Principais interações" description="Eventos personalizados mais frequentes." className="xl:col-span-1">
                <BarList items={data.interactions.map((item) => ({ name: item.label, value: item.count }))} showShare />
              </Panel>
            </div>
          </>
        );
      }}
    </SectionShell>
  );
}
