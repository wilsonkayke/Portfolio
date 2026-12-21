import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { LOCALE_COOKIE, resolveLocale, type Locale } from "./config";
import { getMessages, type Messages } from "./messages";

/** Idioma da requisição atual, lido do cookie de preferência (padrão: pt-BR). */
export const getLocale = cache(async (): Promise<Locale> => {
  const store = await cookies();
  return resolveLocale(store.get(LOCALE_COOKIE)?.value);
});

/** Dicionário do idioma da requisição atual, para Server Components, actions e rotas. */
export async function getServerMessages(): Promise<Messages> {
  return getMessages(await getLocale());
}
