import { ChevronDown } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { sectionContainer } from "./theme";
import { faq } from "@/lib/barberflow/content";

export default function FAQ() {
  return (
    <section aria-labelledby="faq-title" className="border-b border-(--bf-line)">
      <div
        className={`${sectionContainer} grid gap-10 py-16 sm:py-20 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:py-24`}
      >
        <SectionHeading
          id="faq-title"
          eyebrow="Perguntas frequentes"
          title="Dúvidas sobre o BarberFlow"
          description="Não encontrou o que procurava? Fale com a gente na seção de contato."
        />

        <div className="divide-y divide-(--bf-line) border-y border-(--bf-line)">
          {faq.map(({ question, answer }) => (
            <details key={question} className="group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-base font-medium text-white transition-colors hover:text-(--bf-gold-soft) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--bf-gold) [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown
                  aria-hidden="true"
                  className="size-5 shrink-0 text-(--bf-gold) transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                />
              </summary>
              <p className="pr-9 pb-5 text-sm leading-7 text-(--bf-muted)">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
