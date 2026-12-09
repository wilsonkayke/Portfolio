import SectionHeading from "./SectionHeading";
import { sectionContainer } from "./theme";
import { flowSteps } from "@/lib/barberflow/content";

export default function HowItWorks() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="how-title"
      className="scroll-mt-16 border-b border-(--bf-line) bg-(--bf-graphite)/40"
    >
      <div className={`${sectionContainer} py-16 sm:py-20 lg:py-24`}>
        <SectionHeading
          id="how-title"
          eyebrow="Como funciona"
          title="Um fluxo simples, do agendamento à gestão"
          description="Cada perfil tem sua própria área, conectada às demais no mesmo sistema."
        />

        <ol className="mt-12 grid gap-4 lg:grid-cols-3">
          {flowSteps.map(({ icon: Icon, role, summary, steps }, index) => (
            <li
              key={role}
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
                <span className="sr-only">Etapa {index + 1}: </span>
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
          ))}
        </ol>
      </div>
    </section>
  );
}
