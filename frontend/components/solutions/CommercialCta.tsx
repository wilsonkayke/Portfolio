import type { ReactNode } from "react";
import ContactLink from "@/components/barberflow/ContactLink";
import { primaryButton, secondaryButton } from "@/components/barberflow/theme";
import { trackProps } from "@/lib/analytics/events";
import type { ProjectSlug } from "@/lib/analytics/projects";
import { getContactDestinationType, getContactHref } from "@/lib/commercial/contact";

type CommercialCtaProps = {
  event: "solution_demo_click" | "solution_quote_click" | "whatsapp_click";
  /** Mensagem pré-preenchida do WhatsApp. Não é enviada às métricas. */
  message: string;
  /** Localização do botão nas métricas. */
  location: string;
  /** Ausente quando o pedido não é sobre uma solução específica. */
  projectSlug?: ProjectSlug;
  variant?: "primary" | "secondary";
  children: ReactNode;
};

/** Botão de contato comercial: resolve o canal disponível e registra um único evento por clique. */
export default function CommercialCta({
  event,
  message,
  location,
  projectSlug,
  variant = "primary",
  children,
}: CommercialCtaProps) {
  const href = getContactHref(message);
  return (
    <ContactLink
      href={href}
      tracking={trackProps(event, {
        project_name: projectSlug,
        contact_context: "commercial",
        button_location: location,
        destination_type: getContactDestinationType(href),
      })}
      className={variant === "primary" ? primaryButton : secondaryButton}
    >
      {children}
    </ContactLink>
  );
}
