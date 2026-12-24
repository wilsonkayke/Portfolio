"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import { useMessages } from "@/components/i18n/I18nProvider";
import { trackProps } from "@/lib/analytics/events";
import { solutionPaths } from "@/lib/solutions/paths";

const links = [
  { href: "#sobre", key: "about" },
  { href: "#skills", key: "skills" },
  { href: "#projetos", key: "projects" },
  { href: "#formacao", key: "education" },
  { href: solutionPaths.hub, key: "solutions" },
  { href: "#contato", key: "contact" },
] as const;

const solutionsTracking = trackProps("solutions_nav_click", {
  contact_context: "commercial",
  button_location: "portfolio_topbar",
  destination_type: "internal_page",
});

export default function Topbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const t = useMessages().portfolio.nav;

  return (
    <header className="sticky top-0 z-50 h-20 px-4 py-3 sm:px-6">
      <nav
        aria-label={t.ariaLabel}
        onKeyDown={(event) => {
          if (event.key === "Escape" && isOpen) {
            setIsOpen(false);
            menuButton.current?.focus();
          }
        }}
        className="relative mx-auto flex h-full max-w-7xl items-center justify-between rounded-2xl border border-neutral-200 bg-white/90 px-4 text-neutral-900 shadow-sm backdrop-blur-md sm:px-6 dark:border-neutral-800 dark:bg-neutral-950/90 dark:text-white"
      >
        <a
          href="#home"
          onClick={() => setIsOpen(false)}
          className="rounded-md text-lg font-bold whitespace-nowrap tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-500"
        >
        Kayke <span className="text-green-700 dark:text-green-400">Wilson</span>
        </a>

        <div className="flex items-center gap-2 md:order-last md:ml-3">
          <LanguageSwitcher tone="portfolio" />

          <button
            ref={menuButton}
            type="button"
            aria-label={isOpen ? t.closeMenu : t.openMenu}
            aria-expanded={isOpen}
            aria-controls="topbar-links"
            onClick={() => setIsOpen((open) => !open)}
            className="grid size-11 place-items-center rounded-lg transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-green-500 md:hidden dark:hover:bg-neutral-800"
          >
            <svg
              aria-hidden="true"
              className="size-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              <path
                d={isOpen ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"}
              />
            </svg>
          </button>
        </div>

        <ul
          id="topbar-links"
          className={`${isOpen ? "flex" : "hidden"} absolute inset-x-0 top-full mt-2 flex-col gap-1 rounded-2xl border border-neutral-200 bg-white p-2 shadow-lg md:static md:mt-0 md:ml-auto md:flex md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0 md:shadow-none dark:border-neutral-800 dark:bg-neutral-950 md:dark:bg-transparent`}
        >
          {links.map(({ href, key }) => {
            // Âncoras da própria página continuam como <a>; só rotas usam o Link.
            const Anchor = href.startsWith("/") ? Link : "a";
            return (
            <li key={href}>
              <Anchor
                href={href}
                onClick={() => setIsOpen(false)}
                {...(key === "solutions" ? solutionsTracking : {})}
                className={
                  href === "#contato"
                    ? "block rounded-lg bg-green-400 px-4 py-2.5 text-center text-sm font-semibold text-neutral-950 transition-colors hover:bg-green-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 md:ml-1 md:px-3 lg:ml-2 lg:px-4"
                    : "block rounded-lg px-3 py-2.5 whitespace-nowrap md:px-1.5 md:text-[13px] lg:px-3 lg:text-sm text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-green-500 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white"
                }
              >
                {t.links[key]}
              </Anchor>
            </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
