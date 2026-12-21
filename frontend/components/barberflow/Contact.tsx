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
import { format } from "@/lib/i18n/messages";
import { getServerMessages } from "@/lib/i18n/server";

const requests = [
  {
    id: "demo",
    icon: CalendarCheck,
    primary: true,
    event: "barberflow_demo_click" as AnalyticsEventName,
  },
  {
    id: "quote",
    icon: FileText,
    primary: false,
    event: "barberflow_quote_click" as AnalyticsEventName,
  },
] as const;

export default async function Contact() {
  const t = (await getServerMessages()).barberflow.contact;
  const whatsappHref = commercialContact.whatsapp
    ? getContactHref(t.generalMessage)
    : null;
  const instagramHref = getInstagramHref();

  const channels: { icon: LucideIcon; label: string; href: string; event: AnalyticsEventName }[] = [];
  if (whatsappHref) {
    channels.push({ icon: MessageCircle, label: t.whatsappLabel, href: whatsappHref, event: "whatsapp_click" });
  }
  if (instagramHref) {
    channels.push({
      icon: AtSign,
      label: format(t.instagramLabel, { user: commercialContact.instagram ?? "" }),
      href: instagramHref,
      event: "instagram_click",
    });
  }

  return (
    <section id="contato" aria-labelledby="contact-title" className="scroll-mt-16">
      <div className={`${sectionContainer} py-16 sm:py-20 lg:py-24`}>
        <SectionHeading
          id="contact-title"
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />

        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {requests.map(({ id, icon: Icon, primary, event }) => {
            const { title, description, cta, message } = t.requests[id];
            return (
            <li
              key={id}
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
            );
          })}
        </ul>

        <div className="mt-8 flex flex-col gap-4 rounded-xl border border-(--bf-line) px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          {channels.length > 0 ? (
            <>
              <p className="text-sm text-(--bf-muted)">{t.channelsIntro}</p>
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
                {t.directContact}
              </p>
              <a
                href={commercialContact.fallbackHref}
                className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg text-sm font-semibold text-(--bf-gold) transition-colors hover:text-(--bf-gold-soft) ${focusRing}`}
              >
                {t.fallbackLabel}
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
