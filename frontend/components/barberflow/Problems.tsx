import { ArrowDownRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { sectionContainer } from "./theme";
import { problems } from "@/lib/barberflow/content";
import { getServerMessages } from "@/lib/i18n/server";

export default async function Problems() {
  const t = (await getServerMessages()).barberflow.problems;

  return (
    <section aria-labelledby="problems-title" className="border-b border-(--bf-line)">
      <div className={`${sectionContainer} py-16 sm:py-20 lg:py-24`}>
        <SectionHeading
          id="problems-title"
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />

        <ul className="mt-12 divide-y divide-(--bf-line) border-y border-(--bf-line)">
          {problems.map(({ id, icon: Icon }) => {
            const { problem, description, solution } = t.items[id];
            return (
            <li
              key={id}
              className="grid gap-4 py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] md:gap-12"
            >
              <div className="flex gap-4">
                <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-neutral-500" strokeWidth={1.75} />
                <div>
                  <h3 className="text-base font-semibold text-white">{problem}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-(--bf-muted)">{description}</p>
                </div>
              </div>

              <div className="flex gap-4 md:pt-0">
                <ArrowDownRight aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-(--bf-gold)" />
                <p className="text-sm leading-6 text-neutral-200">
                  <span className="sr-only">{t.solutionLabel}</span>
                  {solution}
                </p>
              </div>
            </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
