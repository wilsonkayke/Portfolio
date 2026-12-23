import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { trackProps } from "@/lib/analytics/events";
import { getServerMessages } from "@/lib/i18n/server";
import type { Solution } from "@/lib/solutions/config";
import SolutionVisual from "./SolutionVisual";
import StatusBadge from "./StatusBadge";

/**
 * Card do catálogo. O link cobre o card inteiro (after:inset-0), então há um
 * único elemento clicável e um único evento por clique.
 */
export default async function SolutionCard({ solution }: { solution: Solution }) {
  const t = (await getServerMessages()).solutions.catalog;
  const text = t.items[solution.id];

  return (
    <li className="group relative flex flex-col overflow-hidden rounded-2xl border border-(--bf-line) bg-(--bf-graphite) transition-colors focus-within:border-(--bf-gold) hover:border-(--bf-gold)/60">
      <SolutionVisual solution={solution} sizes="(min-width: 1280px) 570px, (min-width: 768px) 46vw, 100vw" />

      <div className="flex flex-1 flex-col border-t border-(--bf-line) p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-(--bf-muted)">{text.segment}</p>
          <StatusBadge status={solution.status} />
        </div>
        <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white">{solution.name}</h3>
        <p className="mt-2 flex-1 text-base leading-7 text-pretty text-(--bf-muted)">{text.description}</p>
        <Link
          href={solution.path}
          aria-label={`${t.cta}: ${solution.name}`}
          {...trackProps("solution_details_click", {
            project_name: solution.projectSlug,
            contact_context: "commercial",
            button_location: "solution_card",
            destination_type: "internal_page",
          })}
          className="mt-6 inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-(--bf-gold) after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-(--bf-gold)"
        >
          {t.cta}
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
          />
        </Link>
      </div>
    </li>
  );
}
