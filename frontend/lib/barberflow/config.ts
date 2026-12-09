/**
 * Configuração comercial do BarberFlow.
 *
 * Preencha os canais abaixo quando estiverem definidos. Enquanto um canal
 * estiver como `null`, ele não é exibido na página e os botões de contato
 * usam o `fallbackHref` (seção de contato do portfólio).
 */
export const commercialContact = {
  /** Número do WhatsApp comercial no formato internacional, só dígitos. Ex.: "5511999999999". */
  whatsapp: null as string | null,
  /** Usuário do Instagram comercial, sem "@". Ex.: "barberflow". */
  instagram: null as string | null,
  /** Destino usado enquanto nenhum canal comercial estiver configurado. */
  fallbackHref: "/#contato",
  fallbackLabel: "Falar pelo portfólio",
};

export const siteUrl = "https://www.kaykewilson.com.br";
export const pagePath = "/projetos/barberflow";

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
