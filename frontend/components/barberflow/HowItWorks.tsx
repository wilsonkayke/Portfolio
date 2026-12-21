import SectionHeading from "./SectionHeading";
import { sectionContainer } from "./theme";
import { flowSteps } from "@/lib/barberflow/content";
import { format } from "@/lib/i18n/messages";
import { getServerMessages } from "@/lib/i18n/server";

export default async function HowItWorks() {
  const t = (await getServerMessages()).barberflow.howItWorks;

  return (
    <section
      id="como-funciona"
      aria-labelledby="how-title"
      className="scroll-mt-16 border-b border-(--bf-line) bg-(--bf-graphite)/40"
    >
      <div className={`${sectionContainer} py-16 sm:py-20 lg:py-24`}>
        <SectionHeading
          id="how-title"
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />

        <ol className="mt-12 grid gap-4 lg:grid-cols-3">
          {flowSteps.map(({ id, icon: Icon }, index) => {
            const { role, summary, steps } = t.roles[id];
            return (
            <li
              key={id}
              className="flex flex-col rounded-xl border border-(--bf-line) bg-(--bf-black) p-6 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span
                  aria-hidden="true"
                  className="grid size-10 place-items-center rounded-lg bg-(--bf-graphite-2) text-(--bf-gold)"
                >
                  <Icon className="size-5" strokeWidth={1.75} />
                </span>
                <span className="font-mono text-sm text-neutral-500" aria-hidden="true">
                  0{index + 1}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-semibold text-white">
                <span className="sr-only">{format(t.stepLabel, { number: index + 1 })}</span>
                {role}
              </h3>
              <p className="mt-2 text-sm leading-6 text-(--bf-muted)">{summary}</p>

              <ul className="mt-6 space-y-3 border-t border-(--bf-line) pt-6">
                {steps.map((step) => (
                  <li key={step} className="flex gap-3 text-sm leading-6 text-neutral-200">
                    <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-(--bf-gold)" />
                    {step}
                  </li>
                ))}
              </ul>
            </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
