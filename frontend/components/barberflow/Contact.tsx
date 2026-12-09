import type { LucideIcon } from "lucide-react";
import { ArrowRight, AtSign, CalendarCheck, FileText, MessageCircle } from "lucide-react";
import ContactLink from "./ContactLink";
import SectionHeading from "./SectionHeading";
import { focusRing, primaryButton, secondaryButton, sectionContainer } from "./theme";
import {
  commercialContact,
  getContactDestinationType,
  getContactHref,
  getInstagramHref,
} from "@/lib/barberflow/config";
import { trackProps, type AnalyticsEventName } from "@/lib/analytics/events";

const requests = [
  {
    icon: CalendarCheck,
    title: "Solicitar demonstração",
    description:
      "Veja o BarberFlow funcionando e entenda como ele se encaixa na rotina da sua barbearia.",
    cta: "Quero uma demonstração",
    message: "Olá! Gostaria de agendar uma demonstração do BarberFlow.",
    primary: true,
    event: "barberflow_demo_click" as AnalyticsEventName,
  },
  {
    icon: FileText,
    title: "Solicitar orçamento",
    description:
      "Conte um pouco sobre a sua barbearia e receba uma proposta de acordo com o módulo ideal.",
    cta: "Quero um orçamento",
    message: "Olá! Gostaria de solicitar um orçamento do BarberFlow para a minha barbearia.",
    primary: false,
    event: "barberflow_quote_click" as AnalyticsEventName,
  },
];

export default function Contact() {
  const whatsappHref = commercialContact.whatsapp
    ? getContactHref("Olá! Gostaria de saber mais sobre o BarberFlow.")
    : null;
  const instagramHref = getInstagramHref();

  const channels: { icon: LucideIcon; label: string; href: string; event: AnalyticsEventName }[] = [];
  if (whatsappHref) {
    channels.push({ icon: MessageCircle, label: "WhatsApp comercial", href: whatsappHref, event: "whatsapp_click" });
  }
  if (instagramHref) {
    channels.push({
      icon: AtSign,
      label: `Instagram @${commercialContact.instagram}`,
      href: instagramHref,
      event: "instagram_click",
    });
  }

  return (
    <section id="contato" aria-labelledby="contact-title" className="scroll-mt-16">
      <div className={`${sectionContainer} py-16 sm:py-20 lg:py-24`}>
        <SectionHeading
          id="contact-title"
          eyebrow="Contato comercial"
          title="Vamos organizar a sua barbearia?"
          description="Solicite uma demonstração ou um orçamento. Valores e condições são apresentados individualmente para cada barbearia."
        />

        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {requests.map(({ icon: Icon, title, description, cta, message, primary, event }) => (
            <li
              key={title}
              className="flex flex-col rounded-2xl border border-(--bf-line) bg-(--bf-graphite) p-7 sm:p-8"
            >
              <Icon aria-hidden="true" className="size-6 text-(--bf-gold)" strokeWidth={1.75} />
              <h3 className="mt-5 text-xl font-semibold text-white">{title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-(--bf-muted)">{description}</p>
              <ContactLink
                href={getContactHref(message)}
                tracking={trackProps(event, {
                  contact_context: "commercial",
                  button_location: "contact_section",
                  destination_type: getContactDestinationType(getContactHref(message)),
                })}
                className={`mt-7 self-start ${primary ? primaryButton : secondaryButton}`}
              >
                {cta}
                <ArrowRight aria-hidden="true" className="size-4" />
              </ContactLink>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-4 rounded-xl border border-(--bf-line) px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          {channels.length > 0 ? (
            <>
              <p className="text-sm text-(--bf-muted)">Fale também pelos nossos canais:</p>
              <ul className="flex flex-wrap gap-3">
                {channels.map(({ icon: Icon, label, href, event }) => (
                  <li key={href}>
                    <ContactLink
                      href={href}
                      tracking={trackProps(event, {
                        contact_context: "commercial",
                        button_location: "contact_section",
                        destination_type: event === "whatsapp_click" ? "whatsapp" : "instagram",
                      })}
                      className={`inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium text-white transition-colors hover:text-(--bf-gold-soft) ${focusRing}`}
                    >
                      <Icon aria-hidden="true" className="size-4 text-(--bf-gold)" />
                      {label}
                    </ContactLink>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <p className="text-sm leading-6 text-(--bf-muted)">
                O atendimento comercial é feito diretamente pelo desenvolvedor do
                BarberFlow, Kayke Wilson.
              </p>
              <a
                href={commercialContact.fallbackHref}
                className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg text-sm font-semibold text-(--bf-gold) transition-colors hover:text-(--bf-gold-soft) ${focusRing}`}
              >
                {commercialContact.fallbackLabel}
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
