"use client";

import { Clock, Eye, LayoutGrid, MessageSquareMore, Users } from "lucide-react";
import { formatDuration, formatNumber, formatPercent, plural } from "@/lib/analytics/format";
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
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {modules.map((module) => (
        <div key={module.name} className="rounded-lg border border-(--m-line) bg-(--m-surface-2) p-4">
          <p className="text-sm font-semibold text-white">{module.label}</p>
          <dl className="mt-3 grid grid-cols-3 gap-2 text-xs">
            <div>
              <dt className="text-(--m-muted)">Cliques</dt>
              <dd className="mt-1 text-lg font-semibold text-white tabular-nums">{formatNumber(module.clicks)}</dd>
            </div>
            <div>
              <dt className="text-(--m-muted)">Interessados</dt>
              <dd className="mt-1 text-lg font-semibold text-white tabular-nums">{formatNumber(module.users)}</dd>
            </div>
            <div>
              <dt className="text-(--m-muted)">Participação</dt>
              <dd className="mt-1 text-lg font-semibold text-(--m-gold) tabular-nums">{formatPercent(module.share)}</dd>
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
  const modulesView = data.events.find((event) => event.event === "barberflow_modules_view");
  const eventCount = (name: string) => data.events.find((event) => event.event === name)?.count ?? 0;

  const actions = [
    { name: "Quero saber sobre o Plus", value: eventCount("barberflow_plus_click") },
    { name: "Quero saber sobre o Premium", value: eventCount("barberflow_premium_click") },
    { name: "Solicitar demonstração", value: eventCount("barberflow_demo_click") },
    { name: "Solicitar orçamento", value: eventCount("barberflow_quote_click") },
    { name: "Imagens do sistema ampliadas", value: eventCount("screenshot_view") },
    ...(data.commercialChannels ?? []).map((channel) => ({ name: channel.label, value: channel.count })),
  ];

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <MetricCard label="Visitantes da landing page" metric={data.page.users} format={formatNumber} icon={Users} tone="gold" />
        <MetricCard label="Visualizações da página" metric={data.page.views} format={formatNumber} icon={Eye} tone="gold" />
        <MetricCard label="Tempo médio de engajamento" metric={data.page.avgEngagementTime} format={formatDuration} icon={Clock} tone="gold" />
        <MetricCard
          label="Visualizações dos módulos"
          metric={{ value: modulesView?.count ?? 0, previous: modulesView?.previous ?? null }}
          format={formatNumber}
          icon={LayoutGrid}
          tone="gold"
          hint={`${plural(modulesView?.users ?? 0, "visitante")} viram a seção.`}
        />
        <MetricCard
          label="Taxa de cliques para contato"
          metric={{ value: data.contactRate ?? 0, previous: null }}
          format={(value) => (data.contactRate === null ? "—" : formatPercent(value))}
          icon={MessageSquareMore}
          tone="gold"
          hint={
            data.contactRate === null
              ? data.contactRateNote
              : `${formatNumber(data.contactUsers)} de ${formatNumber(data.page.users.value)}. ${data.contactRateNote}`
          }
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Panel
          title="Plus x Premium"
          description={`${plural(data.interestUsers, "visitante")} demonstraram interesse em algum módulo.`}
          className="xl:col-span-2"
        >
          <ModulesComparison modules={data.modules} />
        </Panel>
        <Panel title="Participação no total de cliques">
          <DonutChart
            items={data.modules.map((module) => ({ name: module.name === "plus" ? "Plus" : "Premium", value: module.clicks }))}
            colors={goldScale}
            centerLabel="cliques"
          />
        </Panel>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Panel title="Evolução do interesse comercial" className="xl:col-span-2">
          <TrafficChart
            data={data.trend}
            series={[
              { key: "plus", label: "Plus", color: chartColors.gold },
              { key: "premium", label: "Premium", color: "#e6c27e" },
              { key: "demo", label: "Demonstração", color: chartColors.blue },
              { key: "quote", label: "Orçamento", color: "#93c5fd" },
            ]}
          />
        </Panel>
        <Panel title="Cliques comerciais" description="Cliques não representam mensagens enviadas nem vendas.">
          <BarList items={actions} tone="gold" />
        </Panel>
      </div>

      <Panel
        title="Funil comercial"
        description="Funil aberto calculado pelo GA4: visitantes que chegam direto à landing page entram na etapa 2. Mede cliques, não vendas concluídas."
      >
        {data.funnel ? <ConversionFunnel steps={data.funnel} /> : <EmptyData message={data.funnelError ?? "Funil indisponível."} />}
      </Panel>
    </>
  );
}

export default function BarberFlowSection() {
  return <SectionShell section="barberflow">{(data) => <BarberFlowMetrics data={data} />}</SectionShell>;
}
