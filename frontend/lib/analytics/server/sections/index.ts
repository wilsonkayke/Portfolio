import "server-only";
import type { DashboardSection, SectionDataMap } from "../../types";
import type { SectionContext } from "../report-utils";
import { getAcquisition } from "./acquisition";
import { getAudience } from "./audience";
import { getBarberFlow } from "./barberflow";
import { getEvents } from "./events";
import { getOverview } from "./overview";
import { getProfessional } from "./professional";
import { getProjects } from "./projects";

export const sectionLoaders: {
  [S in DashboardSection]: (ctx: SectionContext) => Promise<SectionDataMap[S]>;
} = {
  overview: getOverview,
  projects: getProjects,
  professional: getProfessional,
  barberflow: getBarberFlow,
  audience: getAudience,
  acquisition: getAcquisition,
  events: getEvents,
};
