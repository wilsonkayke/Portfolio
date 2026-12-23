/**
 * Registro dos projetos monitorados.
 *
 * Para acompanhar um novo projeto, adicione uma entrada aqui e use o mesmo
 * `slug` no parâmetro `project_name` dos eventos do card. O dashboard lê
 * esta lista e passa a exibir o projeto automaticamente.
 */
import { pagePath as barberflowPagePath, pagePaths as barberflowPagePaths } from "@/lib/barberflow/config";
import { solutionPaths } from "@/lib/solutions/paths";

export type TrackedProject = {
  slug: string;
  name: string;
  /** Página interna de referência do projeto, quando existir. */
  pagePath: string | null;
  /** Todas as páginas internas do projeto, agregadas nos relatórios. */
  pagePaths: readonly string[];
};

export const trackedProjects = [
  { slug: "barberflow", name: "BarberFlow", pagePath: barberflowPagePath, pagePaths: barberflowPagePaths },
  {
    slug: "loja-roupas",
    name: "E-commerce Loja de Roupas",
    pagePath: solutionPaths.lojaroupa,
    pagePaths: [solutionPaths.lojaroupa],
  },
] as const satisfies readonly TrackedProject[];

export type ProjectSlug = (typeof trackedProjects)[number]["slug"];

export function getProjectBySlug(slug: string): TrackedProject | undefined {
  return trackedProjects.find((project) => project.slug === slug);
}
