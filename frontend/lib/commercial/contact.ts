/**
 * Canais comerciais, compartilhados pelas landing pages das soluções.
 *
 * O WhatsApp vem de NEXT_PUBLIC_COMMERCIAL_WHATSAPP. Enquanto um canal estiver
 * como `null`, ele não é exibido e os botões de contato usam o `fallbackHref`
 * (seção de contato do portfólio).
 */

/**
 * Aceita o número no formato internacional, com ou sem pontuação
 * ("+00 (00) 00000-0000"). Valores inválidos são tratados como não configurados
 * para nunca gerar um link quebrado.
 */
export function parseWhatsappNumber(value: string | null | undefined): string | null {
  const digits = (value ?? "").trim().replace(/[\s()+.-]/g, "");
  return /^[1-9]\d{9,14}$/.test(digits) ? digits : null;
}

export const commercialContact = {
  /** Número do WhatsApp comercial no formato internacional, só dígitos. */
  whatsapp: parseWhatsappNumber(process.env.NEXT_PUBLIC_COMMERCIAL_WHATSAPP),
  /** Usuário do Instagram comercial, sem "@". Ex.: "barberflow". */
  instagram: null as string | null,
  /** Destino usado enquanto nenhum canal comercial estiver configurado. */
  fallbackHref: "/#contato",
};

/** Monta o link de contato para uma mensagem. Usa o WhatsApp quando configurado. */
export function getContactHref(message: string): string {
  const { whatsapp, fallbackHref } = commercialContact;

  if (!whatsapp) return fallbackHref;

  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;
}

export function getInstagramHref(): string | null {
  const { instagram } = commercialContact;
  return instagram ? `https://www.instagram.com/${instagram}/` : null;
}

export function isExternalHref(href: string): boolean {
  return href.startsWith("http");
}

/** Destino de um link de contato, usado no parâmetro destination_type das métricas. */
export function getContactDestinationType(href: string): "whatsapp" | "internal_page" {
  return href.startsWith("https://wa.me/") ? "whatsapp" : "internal_page";
}
