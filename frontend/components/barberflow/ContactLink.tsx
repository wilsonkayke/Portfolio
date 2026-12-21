import type { ReactNode } from "react";
import { isExternalHref } from "@/lib/barberflow/config";
import { getServerMessages } from "@/lib/i18n/server";

type ContactLinkProps = {
  href: string;
  className: string;
  children: ReactNode;
  /** Atributos de rastreamento gerados por trackProps(). */
  tracking?: Record<string, string>;
};

/** Link que abre canais externos (WhatsApp, Instagram) em nova aba e mantém links internos na mesma aba. */
export default async function ContactLink({ href, className, children, tracking }: ContactLinkProps) {
  if (!isExternalHref(href)) {
    return (
      <a href={href} className={className} {...tracking}>
        {children}
      </a>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...tracking}>
      {children}
      <span className="sr-only">{(await getServerMessages()).common.opensInNewTab}</span>
    </a>
  );
}
