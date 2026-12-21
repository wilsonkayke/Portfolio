import { Check, Clock } from "lucide-react";
import ContactLink from "./ContactLink";
import SectionHeading from "./SectionHeading";
import { primaryButton, secondaryButton, sectionContainer } from "./theme";
import { getContactDestinationType, getContactHref } from "@/lib/barberflow/config";
import { trackProps } from "@/lib/analytics/events";
import SectionViewTracker from "@/components/analytics/SectionViewTracker";
import { cn } from "@/lib/utils";
import { commercialModules } from "@/lib/barberflow/modules";
import { getServerMessages } from "@/lib/i18n/server";

export default async function Plans() {
  const t = (await getServerMessages()).barberflow.plans;

  return (
    <section
      id="modulos"
      aria-labelledby="plans-title"
      className="scroll-mt-16 border-b border-(--bf-line) bg-(--bf-graphite)/40"
    >
      <SectionViewTracker
        targetId="modulos"
        event="barberflow_modules_view"
        params={{ contact_context: "commercial", button_location: "modules_section" }}
      />
      <div className={`${sectionContainer} py-16 sm:py-20 lg:py-24`}>
        <SectionHeading
          id="plans-title"
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
          align="center"
        />

        <ul className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-2">
          {commercialModules.map((module) => {
            const text = t.modules[module.id];
            const featureLabels: Record<string, string> = text.features;
            const includesLabel = "includesLabel" in text ? text.includesLabel : undefined;
            const href = getContactHref(text.contactMessage);
            return (
            <li
              key={module.id}
              className={`relative flex flex-col rounded-2xl border p-7 sm:p-8 ${
                module.highlighted
                  ? "border-(--bf-gold)/60 bg-(--bf-graphite-2)"
                  : "border-(--bf-line) bg-(--bf-black)"
              }`}
            >
              {module.highlighted && (
                <span className="absolute -top-3 left-7 rounded-full bg-(--bf-gold) px-3 py-1 text-xs font-semibold text-(--bf-black)">
                  {t.highlightBadge}
                </span>
              )}

              <h3 className="text-2xl font-semibold tracking-tight text-white">{module.name}</h3>
              <p className="mt-2 text-sm font-medium text-(--bf-gold)">{text.audience}</p>
              <p className="mt-4 text-sm leading-6 text-(--bf-muted)">{text.description}</p>

              <div className="mt-7 flex-1 border-t border-(--bf-line) pt-7">
                {includesLabel && (
                  <p className="mb-4 text-sm font-semibold text-white">{includesLabel}</p>
                )}
                <ul className="space-y-3">
                  {module.features.map(({ id, status }) => (
                    <li key={id} className="flex items-start gap-3 text-sm leading-6">
                      {status === "available" ? (
                        <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-(--bf-gold)" />
                      ) : (
                        <Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-neutral-500" />
                      )}
                      <span className={status === "available" ? "text-neutral-200" : "text-(--bf-muted)"}>
                        {featureLabels[id]}
                        {status === "planned" && (
                          <span className="ml-2 inline-block rounded border border-(--bf-line) px-1.5 py-px text-[11px] font-medium tracking-wide text-neutral-400 uppercase">
                            {t.planned}
                          </span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <ContactLink
                href={href}
                tracking={trackProps(
                  module.id === "plus" ? "barberflow_plus_click" : "barberflow_premium_click",
                  {
                    module_name: module.id,
                    contact_context: "commercial",
                    button_location: "modules_section",
                    destination_type: getContactDestinationType(href),
                  },
                )}
                className={cn(module.highlighted ? primaryButton : secondaryButton, "mt-8 w-full")}
              >
                {text.ctaLabel}
              </ContactLink>
            </li>
            );
          })}
        </ul>

        <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-neutral-500">
          {t.plannedNote}
        </p>
      </div>
    </section>
  );
}
