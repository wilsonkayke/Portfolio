"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { focusRing } from "@/components/barberflow/theme";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import { useMessages } from "@/components/i18n/I18nProvider";
import { trackProps } from "@/lib/analytics/events";
import { solutionPaths } from "@/lib/solutions/paths";

const links = [
  { href: solutionPaths.hub, key: "solutions" },
  { href: "#contato", key: "contact" },
  { href: "/", key: "portfolio" },
] as const;

const solutionsTracking = trackProps("solutions_nav_click", {
  contact_context: "commercial",
  button_location: "commercial_topbar",
  destination_type: "internal_page",
});

/** Navegação comercial. Todas as páginas da central têm uma seção #contato. */
export default function SolutionsTopbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const t = useMessages().solutions.nav;
  const close = () => setIsOpen(false);

  const renderLinks = (className: string) =>
    links.map(({ href, key }) => (
      <li key={key}>
        <Link
          href={href}
          onClick={close}
          aria-current={pathname === href ? "page" : undefined}
          {...(key === "solutions" ? solutionsTracking : {})}
          className={`${className} transition-colors hover:text-white aria-[current=page]:text-white ${focusRing}`}
        >
          {t[key]}
        </Link>
      </li>
    ));

  return (
    <header className="sticky top-0 z-40 border-b border-(--bf-line) bg-(--bf-black)/90 backdrop-blur-md">
      <nav
        aria-label={t.ariaLabel}
        onKeyDown={(event) => {
          if (event.key === "Escape" && isOpen) {
            close();
            menuButton.current?.focus();
          }
        }}
      >
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-6 sm:px-10 lg:px-16">
          <Link
            href={solutionPaths.hub}
            onClick={close}
            aria-label={t.home}
            className={`rounded-md text-lg font-bold tracking-tight whitespace-nowrap text-white ${focusRing}`}
          >
            Kayke <span className="text-(--bf-gold)">Wilson</span>
          </Link>

          <div className="flex items-center gap-2 md:gap-4">
            <ul className="hidden items-center gap-1 md:flex">
              {renderLinks("rounded-md px-3 py-2 text-sm font-medium text-(--bf-muted)")}
            </ul>

            <LanguageSwitcher tone="barberflow" />

            <button
              ref={menuButton}
              type="button"
              aria-label={isOpen ? t.closeMenu : t.openMenu}
              aria-expanded={isOpen}
              aria-controls="solutions-mobile-menu"
              onClick={() => setIsOpen((open) => !open)}
              className={`grid size-11 place-items-center rounded-lg text-white transition-colors hover:bg-(--bf-graphite-2) md:hidden ${focusRing}`}
            >
              {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        <ul
          id="solutions-mobile-menu"
          hidden={!isOpen}
          className="space-y-1 border-t border-(--bf-line) bg-(--bf-black) px-3 py-4 sm:px-7 md:hidden"
        >
          {renderLinks("block rounded-lg px-3 py-3 text-base font-medium text-neutral-200 hover:bg-(--bf-graphite-2)")}
        </ul>
      </nav>
    </header>
  );
}
