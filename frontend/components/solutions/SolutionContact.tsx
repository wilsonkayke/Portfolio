import { sectionContainer } from "@/components/barberflow/theme";
import type { ProjectSlug } from "@/lib/analytics/projects";
import { commercialContact } from "@/lib/commercial/contact";
import { getServerMessages } from "@/lib/i18n/server";
import CommercialCta from "./CommercialCta";

type SolutionContactProps = {
  title: string;
  description: string;
  demoMessage: string;
  /** Sem mensagem de proposta, só a demonstração é oferecida. */
  quoteMessage?: string;
  generalMessage: string;
  projectSlug?: ProjectSlug;
};

/** Encerramento das páginas comerciais (âncora #contato do menu). */
export default async function SolutionContact({
  title,
  description,
  demoMessage,
  quoteMessage,
  generalMessage,
  projectSlug,
}: SolutionContactProps) {
  const t = (await getServerMessages()).solutions.contact;
  const cta = { projectSlug, location: "contact_section" };

  return (
    <section id="contato" aria-labelledby="contact-title" className="scroll-mt-16 bg-(--bf-graphite)">
      <div className={`${sectionContainer} py-16 sm:py-24`}>
        <h2 id="contact-title" className="max-w-3xl text-4xl font-semibold tracking-tight text-balance text-white sm:text-5xl">
          {title}
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-pretty text-(--bf-muted)">{description}</p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <CommercialCta {...cta} event="solution_demo_click" message={demoMessage}>
            {t.demoCta}
          </CommercialCta>
          {quoteMessage && (
            <CommercialCta {...cta} event="solution_quote_click" message={quoteMessage} variant="secondary">
              {t.quoteCta}
            </CommercialCta>
          )}
          {commercialContact.whatsapp && (
            <CommercialCta {...cta} event="whatsapp_click" message={generalMessage} variant="secondary">
              {t.whatsappLabel}
            </CommercialCta>
          )}
        </div>

        {!commercialContact.whatsapp && (
          <p className="mt-6 max-w-2xl text-sm leading-6 text-(--bf-muted)">{t.fallbackNote}</p>
        )}
      </div>
    </section>
  );
}
