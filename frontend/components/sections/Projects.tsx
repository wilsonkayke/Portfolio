'use client';

import { trackProps } from "@/lib/analytics/events";
import type { ProjectSlug } from "@/lib/analytics/projects";
import { pagePath as barberflowPagePath } from "@/lib/barberflow/config";
import { useMessages } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n/messages";

type Project = {
  /** Identificador usado nas métricas (lib/analytics/projects.ts). */
  slug: ProjectSlug;
  technologies: string[];
  demo: string;
  github: string;
};

const projects: Project[] = [
  {
    slug: "barberflow",
    technologies: ["Next.js", "React", "Tailwind CSS", "Python", "FastAPI", "MongoDB"],
    demo: barberflowPagePath,
    github: "https://github.com/wilsonkayke/FrontBarber90-",
  },
  {
    slug: "loja-roupas",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "NestJS",
      "PostgreSQL",
    ],
    demo: "https://loja-roupa-rust.vercel.app/",
    github: "https://github.com/wilsonkayke/LojaRoupa",
  },
];

export default function Projects() {
  const t = useMessages().portfolio.projects;

  return (
    <section
      id="projetos"
      aria-labelledby="projects-title"
      className="border-t border-neutral-800 bg-neutral-900 text-white"
    >
      <div className="mx-auto w-full max-w-7xl px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <h2
          id="projects-title"
          className="text-4xl font-bold tracking-tight sm:text-5xl"
        >
          {t.title}
        </h2>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:mt-10 lg:gap-6">
          {projects.map(({ slug, technologies, demo, github }) => {
            const item = t.items[slug];
            const { title, description } = item;
            const inProgress = "inProgress" in item ? item.inProgress : undefined;
            return (
            <article
              key={slug}
              {...trackProps("project_click", { project_name: slug, button_location: "project_card" })}
              className="flex flex-col rounded-2xl border border-neutral-800 bg-neutral-950 p-5 sm:p-7"
            >
              <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>

              <p className="mt-3 leading-7 text-neutral-300">{description}</p>

              {inProgress && (
                <p className="mt-4 text-sm leading-6 text-neutral-300">
                  <span className="font-semibold text-green-400">
                    {t.inProgress}
                  </span>
                  {" · "}
                  {inProgress}
                </p>
              )}

              <ul
                aria-label={format(t.technologiesOf, { name: title })}
                className="mt-auto flex flex-wrap gap-2 pt-6"
              >
                {technologies.map((technology) => (
                  <li
                    key={technology}
                    className="rounded-md border border-neutral-700 bg-neutral-900 px-3 py-1.5 text-sm text-neutral-200"
                  >
                    {technology}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-neutral-800 pt-5">
                <a
                  href={demo}
                  aria-label={format(t.openAria, { name: title })}
                  {...trackProps("project_demo_click", {
                    project_name: slug,
                    button_location: "project_card",
                    destination_type: demo.startsWith("/") ? "internal_page" : "external_site",
                  })}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-green-400 px-4 text-sm font-semibold text-neutral-950 transition-colors hover:bg-green-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400"
                >
                  {t.open} <span aria-hidden="true">↗</span>
                </a>

                <a
                  href={github}
                  aria-label={format(t.codeAria, { name: title })}
                  {...trackProps("project_repository_click", {
                    project_name: slug,
                    button_location: "project_card",
                    destination_type: "github",
                  })}
                  className="inline-flex min-h-11 items-center rounded-lg border border-neutral-700 px-4 text-sm font-semibold text-white transition-colors hover:border-green-400 hover:text-green-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400"
                >
                  {t.code}
                </a>
              </div>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}