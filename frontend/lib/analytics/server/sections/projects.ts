import "server-only";
import { PROJECT_EVENTS } from "../../events";
import { trackedProjects } from "../../projects";
import type { ProjectsData } from "../../types";
import { inListFilter, runReports } from "../ga-client";
import {
  currentRange,
  dims,
  mets,
  sumMetric,
  withCustomDimension,
  type SectionContext,
} from "../report-utils";

export async function getProjects(ctx: SectionContext): Promise<ProjectsData> {
  const [totals, ...pages] = await runReports([
    {
      dateRanges: currentRange(ctx),
      dimensions: dims("eventName"),
      metrics: mets("eventCount"),
      dimensionFilter: inListFilter("eventName", PROJECT_EVENTS),
    },
    // Um relatório por projeto, sem a dimensão pagePath: usuários distintos do
    // conjunto de rotas, e não a soma dos usuários de cada uma.
    ...trackedProjects.map((project) => ({
      dateRanges: currentRange(ctx),
      metrics: mets("screenPageViews", "totalUsers", "userEngagementDuration", "activeUsers"),
      dimensionFilter: inListFilter("pagePath", project.pagePaths),
    })),
  ]);

  const perProject = await withCustomDimension(ctx, "project_name", async () => {
    const [rows] = await runReports([
      {
        dateRanges: currentRange(ctx),
        dimensions: dims("customEvent:project_name", "eventName"),
        metrics: mets("eventCount"),
        dimensionFilter: inListFilter("eventName", PROJECT_EVENTS),
        limit: 500,
      },
    ]);
    return rows;
  });

  const countFor = (slug: string, event: string) =>
    sumMetric(
      (perProject ?? []).filter(
        (row) =>
          row.dimensions["customEvent:project_name"] === slug && row.dimensions.eventName === event,
      ),
      "eventCount",
    );

  const projects = trackedProjects.map((project, index) => {
    const page = pages[index]?.[0];
    const activeUsers = page?.metrics.activeUsers ?? 0;
    return {
      slug: project.slug,
      name: ctx.m.projects[project.slug],
      pagePath: project.pagePath,
      views: project.pagePath ? (page?.metrics.screenPageViews ?? 0) : null,
      users: project.pagePath ? (page?.metrics.totalUsers ?? 0) : null,
      avgEngagementTime: project.pagePath
        ? activeUsers > 0
          ? (page?.metrics.userEngagementDuration ?? 0) / activeUsers
          : 0
        : null,
      cardClicks: countFor(project.slug, "project_click"),
      demoClicks: countFor(project.slug, "project_demo_click"),
      repositoryClicks: countFor(project.slug, "project_repository_click"),
      interactions: 0,
      share: null as number | null,
    };
  });

  for (const project of projects) project.interactions = project.cardClicks;
  const totalInteractions = projects.reduce((total, project) => total + project.interactions, 0);
  for (const project of projects) {
    project.share = totalInteractions > 0 ? project.interactions / totalInteractions : null;
  }

  projects.sort(
    (a, b) => b.demoClicks - a.demoClicks || (b.views ?? 0) - (a.views ?? 0) || b.interactions - a.interactions,
  );

  const eventTotal = (event: string) =>
    sumMetric(totals.filter((row) => row.dimensions.eventName === event), "eventCount");

  return {
    projects,
    perProjectAvailable: perProject !== null,
    totals: {
      project_click: eventTotal("project_click"),
      project_demo_click: eventTotal("project_demo_click"),
      project_repository_click: eventTotal("project_repository_click"),
    },
  };
}
