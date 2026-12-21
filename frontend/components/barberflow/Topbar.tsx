"use client";

import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import Brand from "./Brand";
import { focusRing, primaryButton } from "./theme";
import { cn } from "@/lib/utils";
import { navLinks } from "@/lib/barberflow/content";
import { trackProps } from "@/lib/analytics/events";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import { useMessages } from "@/components/i18n/I18nProvider";

const demoTracking = (location: string) =>
  trackProps("barberflow_demo_click", {
    contact_context: "commercial",
    button_location: location,
    destination_type: "internal_page",
  });

export default function Topbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const close = () => setIsOpen(false);
  const t = useMessages().barberflow.nav;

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
        className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-6 px-6 sm:px-10 lg:px-16"
      >
        <a href="#inicio" onClick={close} className={`rounded-md ${focusRing}`}>
          <Brand />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map(({ href, key }) => (
            <li key={href}>
              <a
                href={href}
                className={`rounded-md px-3 py-2 lg:px-2 xl:px-3 text-sm font-medium text-(--bf-muted) transition-colors hover:text-white ${focusRing}`}
              >
                {t.links[key]}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LanguageSwitcher tone="barberflow" />

          <a
            href="#contato"
            {...demoTracking("topbar")}
            className={cn(primaryButton, "hidden min-h-10 sm:inline-flex")}
          >
            {t.requestDemo}
          </a>

          <button
            ref={menuButton}
            type="button"
            aria-label={isOpen ? t.closeMenu : t.openMenu}
            aria-expanded={isOpen}
            aria-controls="barberflow-mobile-menu"
            onClick={() => setIsOpen((open) => !open)}
            className={`grid size-11 place-items-center rounded-lg text-white transition-colors hover:bg-(--bf-graphite-2) lg:hidden ${focusRing}`}
          >
            {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <div
        id="barberflow-mobile-menu"
        hidden={!isOpen}
        className="border-t border-(--bf-line) bg-(--bf-black) lg:hidden"
      >
        <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4 sm:px-10">
          {navLinks.map(({ href, key }) => (
            <li key={href}>
              <a
                href={href}
                onClick={close}
                className={`block rounded-lg px-3 py-3 text-base font-medium text-neutral-200 transition-colors hover:bg-(--bf-graphite-2) hover:text-white ${focusRing}`}
              >
                {t.links[key]}
              </a>
            </li>
          ))}
          <li className="mt-2 sm:hidden">
            <a
              href="#contato"
              onClick={close}
              {...demoTracking("mobile_menu")}
              className={cn(primaryButton, "w-full")}
            >
              {t.requestDemo}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
