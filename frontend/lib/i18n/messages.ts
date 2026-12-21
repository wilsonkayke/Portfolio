import ptBR from "@/messages/pt-BR.json";
import esMessages from "@/messages/es.json";
import { defaultLocale, type Locale } from "./config";

/** A estrutura do português é a referência: os demais idiomas precisam ter as mesmas chaves. */
export type Messages = typeof ptBR;

const es: Messages = esMessages;

const dictionaries: Record<Locale, Messages> = {
  "pt-BR": ptBR,
  es,
};

export function getMessages(locale: Locale): Messages {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

type Values = Record<string, string | number>;

/** Substitui marcadores `{nome}` pelos valores informados. */
export function format(template: string, values: Values = {}): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

export type PluralMessage = { one: string; other: string };

/** Escolhe a forma singular ou plural e substitui `{count}` (já formatado, se informado). */
export function plural(
  message: PluralMessage,
  count: number,
  values: Values = {},
): string {
  return format(count === 1 ? message.one : message.other, { count, ...values });
}
