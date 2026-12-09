"use client";

import { Code2, ExternalLink, MousePointerClick } from "lucide-react";
import { formatDuration, formatNumber, formatPercent } from "@/lib/analytics/format";
import type { ProjectMetrics } from "@/lib/analytics/types";
import BarList from "../BarList";
import DonutChart from "../DonutChart";
import MetricCard from "../MetricCard";
import Panel, { EmptyData } from "../Panel";
import SectionShell from "../SectionShell";

/** Ranking dos projetos com os indicadores individuais. */
function ProjectsRanking({ projects }: { projects: ProjectMetrics[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead>
          <tr className="border-b border-(--m-line) text-xs text-(--m-muted)">
            <th scope="col" className="py-2 pr-4 font-medium">#</th>
            <th scope="col" className="py-2 pr-4 font-medium">Projeto</th>
            <th scope="col" className="py-2 pr-4 text-right font-medium">Visualizações</th>
            <th scope="col" className="py-2 pr-4 text-right font-medium">Engajamento médio</th>
            <th scope="col" className="py-2 pr-4 text-right font-medium">Cliques no card</th>
            <th scope="col" className="py-2 pr-4 text-right font-medium">Demonstração</th>
            <th scope="col" className="py-2 pr-4 text-right font-medium">Repositório</th>
            <th scope="col" className="py-2 text-right font-medium">Participação</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-(--m-line) text-neutral-200">
          {projects.map((project, index) => (
            <tr key={project.slug}>
              <td className="py-3 pr-4 text-neutral-500 tabular-nums">{index + 1}</td>
              <th scope="row" className="py-3 pr-4 font-medium text-white">
                {project.name}
                {!project.pagePath && <span className="block text-xs font-normal text-neutral-500">Demonstração em site externo</span>}
              </th>
              <td className="py-3 pr-4 text-right tabular-nums">{project.views === null ? "—" : formatNumber(project.views)}</td>
              <td className="py-3 pr-4 text-right tabular-nums">{formatDuration(project.avgEngagementTime)}</td>
              <td className="py-3 pr-4 text-right tabular-nums">{formatNumber(project.cardClicks)}</td>
              <td className="py-3 pr-4 text-right tabular-nums">{formatNumber(project.demoClicks)}</td>
              <td className="py-3 pr-4 text-right tabular-nums">{formatNumber(project.repositoryClicks)}</td>
              <td className="py-3 text-right tabular-nums">{formatPercent(project.share)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <SectionShell section="projects">
      {(data, meta) => {
        const metric = (value: number) => ({ value, previous: null });
        return (
          <>
            <div className="grid gap-3 sm:grid-cols-3">
              <MetricCard label="Cliques nos cards" metric={metric(data.totals.project_click)} format={formatNumber} icon={MousePointerClick} />
              <MetricCard label="Acessos às demonstrações" metric={metric(data.totals.project_demo_click)} format={formatNumber} icon={ExternalLink} />
              <MetricCard label="Acessos aos repositórios" metric={metric(data.totals.project_repository_click)} format={formatNumber} icon={Code2} />
            </div>

            <Panel
              title="Ranking dos projetos"
              description="Ordenado por acessos à demonstração. Visualizações e engajamento existem apenas para projetos com página no portfólio."
            >
              <ProjectsRanking projects={data.projects} />
            </Panel>

            <div className="grid gap-4 lg:grid-cols-2">
              <Panel title="Participação nas interações" description="Percentual dos cliques nos cards de cada projeto.">
                {data.perProjectAvailable ? (
                  <DonutChart items={data.projects.map((project) => ({ name: project.name, value: project.interactions }))} centerLabel="cliques" />
                ) : (
                  <EmptyData message="Disponível após cadastrar a dimensão project_name." />
                )}
              </Panel>
              <Panel title="Visualizações por projeto" description={`Página interna de cada projeto, ${meta.range.start === meta.range.end ? "no dia" : "no período"}.`}>
                <BarList
                  items={data.projects
                    .filter((project) => project.views !== null)
                    .map((project) => ({ name: project.name, value: project.views ?? 0, detail: `${formatNumber(project.users)} visitantes` }))}
                />
              </Panel>
            </div>
          </>
        );
      }}
    </SectionShell>
  );
}
