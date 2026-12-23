/** Configuração do BarberFlow. Os canais de contato ficam em lib/commercial/contact. */
import { solutionPaths } from "@/lib/solutions/paths";

export {
  commercialContact,
  getContactDestinationType,
  getContactHref,
  getInstagramHref,
  isExternalHref,
} from "@/lib/commercial/contact";

export const siteUrl = "https://www.kaykewilson.com.br";

/** Rota original da landing page: referência das métricas históricas. */
export const pagePath = "/projetos/barberflow";

/** URL canônica da landing page, usada pelas duas rotas. */
export const canonicalPath = solutionPaths.barberflow;

/** Todas as rotas que exibem a landing page. As métricas agregam as duas. */
export const pagePaths = [pagePath, solutionPaths.barberflow] as const;
