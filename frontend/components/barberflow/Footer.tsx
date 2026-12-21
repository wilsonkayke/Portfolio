import Link from "next/link";
import Brand from "./Brand";
import { focusRing, sectionContainer } from "./theme";
import { navLinks } from "@/lib/barberflow/content";
import { getServerMessages } from "@/lib/i18n/server";

export default async function Footer() {
  const { nav, footer: t } = (await getServerMessages()).barberflow;

  return (
    <footer className="border-t border-(--bf-line) bg-(--bf-graphite)/40">
      <div className={`${sectionContainer} py-12`}>
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Brand />
            <p className="mt-4 text-sm leading-6 text-(--bf-muted)">
              {t.tagline}
            </p>
          </div>

          <nav aria-label={nav.footerAriaLabel}>
            <ul className="grid grid-cols-2 gap-x-10 gap-y-1 sm:flex sm:flex-wrap sm:gap-x-2">
              {navLinks.map(({ href, key }) => (
                <li key={href}>
                  <a
                    href={href}
                    className={`inline-flex min-h-11 items-center rounded-md px-1 text-sm text-(--bf-muted) transition-colors hover:text-white sm:px-2 ${focusRing}`}
                  >
                    {nav.links[key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-(--bf-line) pt-6 text-sm text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {t.developedBy}{" "}
            <Link
              href="/"
              className={`rounded-sm font-medium text-neutral-300 transition-colors hover:text-(--bf-gold) ${focusRing}`}
            >
              Kayke Wilson
            </Link>
          </p>
          <div className="flex flex-wrap items-center gap-x-6">
            <Link
              href="/privacidade"
              className={`inline-flex min-h-11 items-center rounded-md text-neutral-500 transition-colors hover:text-(--bf-gold) ${focusRing}`}
            >
              {t.privacy}
            </Link>
            <Link
              href="/"
              className={`inline-flex min-h-11 items-center rounded-md font-medium text-neutral-300 transition-colors hover:text-(--bf-gold) ${focusRing}`}
            >
              {t.portfolio}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
