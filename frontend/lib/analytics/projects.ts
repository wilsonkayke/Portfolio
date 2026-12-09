/**
 * Registro dos projetos monitorados.
 *
 * Para acompanhar um novo projeto, adicione uma entrada aqui e use o mesmo
 * `slug` no parâmetro `project_name` dos eventos do card. O dashboard lê
 * esta lista e passa a exibir o projeto automaticamente.
 */
import { pagePath as barberflowPagePath } from "@/lib/barberflow/config";

export type TrackedProject = {
  slug: string;
  name: string;
  /** Página interna do projeto no portfólio, quando existir. */
  pagePath: string | null;
};

export const trackedProjects = [
  { slug: "barberflow", name: "BarberFlow", pagePath: barberflowPagePath },
  { slug: "loja-roupas", name: "E-commerce Loja de Roupas", pagePath: null },
] as const satisfies readonly TrackedProject[];

export type ProjectSlug = (typeof trackedProjects)[number]["slug"];

export function getProjectBySlug(slug: string): TrackedProject | undefined {
  return trackedProjects.find((project) => project.slug === slug);
}
