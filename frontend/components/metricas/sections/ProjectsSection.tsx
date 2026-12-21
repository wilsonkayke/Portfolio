"use client";

import { Code2, ExternalLink, MousePointerClick } from "lucide-react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n/messages";
import { useFormatters } from "../useFormatters";
import type { ProjectMetrics } from "@/lib/analytics/types";
import BarList from "../BarList";
import DonutChart from "../DonutChart";
import MetricCard from "../MetricCard";
import Panel, { EmptyData } from "../Panel";
import SectionShell from "../SectionShell";

/** Ranking dos projetos com os indicadores individuais. */
function ProjectsRanking({ projects }: { projects: ProjectMetrics[] }) {
  const t = useMessages().metricas.projects;
  const f = useFormatters();
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead>
          <tr className="border-b border-(--m-line) text-xs text-(--m-muted)">
            <th scope="col" className="py-2 pr-4 font-medium">#</th>
            <th scope="col" className="py-2 pr-4 font-medium">{t.columns.project}</th>
            <th scope="col" className="py-2 pr-4 text-right font-medium">{t.columns.views}</th>
            <th scope="col" className="py-2 pr-4 text-right font-medium">{t.columns.engagement}</th>
            <th scope="col" className="py-2 pr-4 text-right font-medium">{t.columns.cardClicks}</th>
            <th scope="col" className="py-2 pr-4 text-right font-medium">{t.columns.demo}</th>
            <th scope="col" className="py-2 pr-4 text-right font-medium">{t.columns.repository}</th>
            <th scope="col" className="py-2 text-right font-medium">{t.columns.share}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-(--m-line) text-neutral-200">
          {projects.map((project, index) => (
            <tr key={project.slug}>
              <td className="py-3 pr-4 text-neutral-500 tabular-nums">{index + 1}</td>
              <th scope="row" className="py-3 pr-4 font-medium text-white">
                {project.name}
                {!project.pagePath && <span className="block text-xs font-normal text-neutral-500">{t.externalDemo}</span>}
              </th>
              <td className="py-3 pr-4 text-right tabular-nums">{project.views === null ? "—" : f.number(project.views)}</td>
              <td className="py-3 pr-4 text-right tabular-nums">{f.duration(project.avgEngagementTime)}</td>
              <td className="py-3 pr-4 text-right tabular-nums">{f.number(project.cardClicks)}</td>
              <td className="py-3 pr-4 text-right tabular-nums">{f.number(project.demoClicks)}</td>
              <td className="py-3 pr-4 text-right tabular-nums">{f.number(project.repositoryClicks)}</td>
              <td className="py-3 text-right tabular-nums">{f.percent(project.share)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ProjectsSection() {
  const messages = useMessages().metricas;
  const t = messages.projects;
  const f = useFormatters();
  return (
    <SectionShell section="projects">
      {(data, meta) => {
        const metric = (value: number) => ({ value, previous: null });
        return (
          <>
            <div className="grid gap-3 sm:grid-cols-3">
              <MetricCard label={t.cardClicks} metric={metric(data.totals.project_click)} format={f.number} icon={MousePointerClick} />
              <MetricCard label={t.demoAccess} metric={metric(data.totals.project_demo_click)} format={f.number} icon={ExternalLink} />
              <MetricCard label={t.repoAccess} metric={metric(data.totals.project_repository_click)} format={f.number} icon={Code2} />
            </div>

            <Panel
              title={t.ranking}
              description={t.rankingDescription}
            >
              <ProjectsRanking projects={data.projects} />
            </Panel>

            <div className="grid gap-4 lg:grid-cols-2">
              <Panel title={t.share} description={t.shareDescription}>
                {data.perProjectAvailable ? (
                  <DonutChart items={data.projects.map((project) => ({ name: project.name, value: project.interactions }))} centerLabel={messages.common.clicks} />
                ) : (
                  <EmptyData message={t.shareUnavailable} />
                )}
              </Panel>
              <Panel title={t.viewsPerProject} description={meta.range.start === meta.range.end ? t.viewsPerProjectDay : t.viewsPerProjectPeriod}>
                <BarList
                  items={data.projects
                    .filter((project) => project.views !== null)
                    .map((project) => ({ name: project.name, value: project.views ?? 0, detail: format(messages.common.visitors, { count: f.number(project.users) }) }))}
                />
              </Panel>
            </div>
          </>
        );
      }}
    </SectionShell>
  );
}
