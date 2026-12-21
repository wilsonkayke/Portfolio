import type { Metadata } from "next";
import Link from "next/link";
import ConsentPreferencesButton from "@/components/analytics/ConsentPreferencesButton";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import { intlLocales } from "@/lib/i18n/config";
import { format, getMessages } from "@/lib/i18n/messages";
import { getLocale, getServerMessages } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getServerMessages();
  return {
    title: meta.privacy.title,
    description: meta.privacy.description,
    alternates: { canonical: "/privacidade" },
  };
}

/** Data da última atualização da política (YYYY-MM-DD). */
const UPDATED_AT = "2026-12-09";

export default async function PrivacyPage() {
  const locale = await getLocale();
  const t = getMessages(locale).privacy;
  const updatedAt = new Intl.DateTimeFormat(intlLocales[locale], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${UPDATED_AT}T00:00:00Z`));

  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      <div className="mx-auto max-w-3xl px-6 py-16 sm:px-10 lg:py-24">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-neutral-300 transition-colors hover:text-green-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-400"
          >
            <span aria-hidden="true">←</span>
            {t.back}
          </Link>
          <LanguageSwitcher tone="portfolioDark" />
        </div>

        <h1 className="mt-8 text-4xl font-bold tracking-tight sm:text-5xl">{t.title}</h1>
        <p className="mt-4 text-sm text-neutral-400">{format(t.updatedAt, { date: updatedAt })}</p>

        <div className="mt-10 space-y-10">
          {t.sections.map(({ title, paragraphs }) => (
            <section key={title}>
              <h2 className="text-xl font-semibold">{title}</h2>
              <div className="mt-3 space-y-4 leading-7 text-neutral-300">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}

          <section>
            <h2 className="text-xl font-semibold">{t.changeTitle}</h2>
            <p className="mt-3 leading-7 text-neutral-300">
              {t.changeDescription}
            </p>
            <ConsentPreferencesButton className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-green-400 px-4 text-sm font-semibold text-neutral-950 transition-colors hover:bg-green-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400" />
          </section>
        </div>
      </div>
    </main>
  );
}
