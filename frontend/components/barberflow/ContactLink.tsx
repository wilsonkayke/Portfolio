import type { ReactNode } from "react";
import { isExternalHref } from "@/lib/barberflow/config";

type ContactLinkProps = {
  href: string;
  className: string;
  children: ReactNode;
};

/** Link que abre canais externos (WhatsApp, Instagram) em nova aba e mantém links internos na mesma aba. */
export default function ContactLink({ href, className, children }: ContactLinkProps) {
  if (!isExternalHref(href)) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only">(abre em nova aba)</span>
    </a>
  );
}
