import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import FeatureCard from "@/components/barberflow/FeatureCard";
import SectionHeading from "@/components/barberflow/SectionHeading";
import { secondaryButton, sectionContainer } from "@/components/barberflow/theme";
import CommercialCta from "@/components/solutions/CommercialCta";
import SolutionContact from "@/components/solutions/SolutionContact";
import SolutionHero from "@/components/solutions/SolutionHero";
import SolutionsShell from "@/components/solutions/SolutionsShell";
import SolutionVisual from "@/components/solutions/SolutionVisual";
import StatusBadge from "@/components/solutions/StatusBadge";
import { trackProps } from "@/lib/analytics/events";
import { getServerMessages } from "@/lib/i18n/server";
import { lojaRoupaBenefits, lojaRoupaFeatures, lojaRoupaPrototypeUrl, solutions } from "@/lib/solutions/config";
import { getSolutionMetadata } from "@/lib/solutions/metadata";

const solution = solutions[1];

const featureGroups = [
  { id: "current", items: lojaRoupaFeatures.filter(({ status }) => status !== "planned") },
  { id: "planned", items: lojaRoupaFeatures.filter(({ status }) => status === "planned") },
] as const;

export function generateMetadata(): Promise<Metadata> {
  return getSolutionMetadata("lojaroupa");
}

export default async function LojaRoupaPage() {
  const messages = await getServerMessages();
  const { lojaroupa: t, contact } = messages.solutions;
  const groupTitles = { current: t.features.currentTitle, planned: t.features.plannedTitle };

  return (
    <SolutionsShell>
      <SolutionHero
        {...t.hero}
        badge={<StatusBadge status={solution.status} />}
        aside={
          <div className="overflow-hidden rounded-2xl border border-(--bf-line)">
            <SolutionVisual solution={solution} sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
        }
      >
        <CommercialCta
          event="solution_demo_click"
          message={contact.lojaroupa.demoMessage}
          projectSlug={solution.projectSlug}
          location="hero"
        >
          {contact.demoCta}
        </CommercialCta>
        <CommercialCta
          event="solution_quote_click"
          message={contact.lojaroupa.quoteMessage}
          projectSlug={solution.projectSlug}
          location="hero"
          variant="secondary"
        >
          {contact.quoteCta}
        </CommercialCta>
      </SolutionHero>

      <section aria-labelledby="problems-title" className="border-b border-(--bf-line)">
        <div className={`${sectionContainer} py-16 sm:py-20 lg:py-24`}>
          <SectionHeading id="problems-title" eyebrow={t.problems.eyebrow} title={t.problems.title} />
          <ul className="mt-12 grid gap-x-12 border-t border-(--bf-line) md:grid-cols-2">
            {t.problems.items.map(({ title, description }) => (
              <li key={title} className="border-b border-(--bf-line) py-7">
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-base leading-7 text-(--bf-muted)">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="benefits-title" className="border-b border-(--bf-line) bg-(--bf-graphite)/60">
        <div className={`${sectionContainer} py-16 sm:py-20 lg:py-24`}>
          <SectionHeading id="benefits-title" eyebrow={t.benefits.eyebrow} title={t.benefits.title} />
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {lojaRoupaBenefits.map(({ id, icon }) => (
              <FeatureCard key={id} icon={icon} {...t.benefits.items[id]} />
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="features-title" className="border-b border-(--bf-line)">
        <div className={`${sectionContainer} py-16 sm:py-20 lg:py-24`}>
          <SectionHeading
            id="features-title"
            eyebrow={t.features.eyebrow}
            title={t.features.title}
            description={t.features.description}
          />
          <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
            {featureGroups.map(({ id, items }) => (
              <div key={id}>
                <h3 className="border-b border-(--bf-line) pb-4 text-xl font-semibold text-white">{groupTitles[id]}</h3>
                <ul className="divide-y divide-(--bf-line)">
                  {items.map(({ id: feature, icon: Icon, status }) => (
                    <li key={feature} className="flex gap-4 py-5">
                      <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-neutral-400" strokeWidth={1.75} />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                          <h4 className="text-base font-semibold text-white">{t.features.items[feature].title}</h4>
                          <StatusBadge status={status} />
                        </div>
                        <p className="mt-1.5 text-sm leading-6 text-(--bf-muted)">
                          {t.features.items[feature].description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="stage-title" className="border-b border-(--bf-line)">
        <div className={`${sectionContainer} grid gap-8 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24`}>
          <SectionHeading id="stage-title" eyebrow={t.stage.eyebrow} title={t.stage.title} />
          <div className="space-y-5 text-base leading-7 text-pretty text-neutral-300">
            {t.stage.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <a
              href={lojaRoupaPrototypeUrl}
              target="_blank"
              rel="noopener noreferrer"
              {...trackProps("solution_prototype_click", {
                project_name: solution.projectSlug,
                contact_context: "commercial",
                button_location: "stage_section",
                destination_type: "external_site",
              })}
              className={secondaryButton}
            >
              {t.stage.prototypeCta}
              <ArrowUpRight aria-hidden="true" className="size-4" />
              <span className="sr-only">{messages.common.opensInNewTab}</span>
            </a>
          </div>
        </div>
      </section>

      <SolutionContact {...contact.lojaroupa} projectSlug={solution.projectSlug} />
    </SolutionsShell>
  );
}
