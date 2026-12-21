"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, LogOut, Menu, X } from "lucide-react";
import { logout } from "@/app/metricas/login/actions";
import { dashboardNav } from "./navigation";
import { focusRing } from "./theme";
import { useDashboardFilters } from "./useDashboardFilters";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import { useMessages } from "@/components/i18n/I18nProvider";

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { query } = useDashboardFilters();
  const t = useMessages().metricas.nav;

  return (
    <ul className="space-y-1">
      {dashboardNav.map(({ href, key, icon: Icon }) => {
        const active = pathname === href;
        return (
          <li key={href}>
            <Link
              href={`${href}?${query}`}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm transition-colors ${focusRing} ${
                active
                  ? "bg-(--m-surface-2) font-medium text-white"
                  : "text-(--m-muted) hover:bg-(--m-surface-2)/60 hover:text-white"
              }`}
            >
              <Icon
                aria-hidden="true"
                className={`size-4 shrink-0 ${active ? (href.endsWith("barberflow") ? "text-(--m-gold)" : "text-(--m-blue)") : ""}`}
              />
              {t[key].label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function Brand() {
  return (
    <span className="flex items-center gap-2.5 text-sm font-semibold text-white">
      <span aria-hidden="true" className="grid size-8 place-items-center rounded-lg bg-(--m-blue)/15 text-(--m-blue)">
        <BarChart3 className="size-4" />
      </span>
      Portfolio Analytics
    </span>
  );
}

function LogoutButton() {
  const t = useMessages().metricas.sidebar;
  return (
    <form action={logout}>
      <button
        type="submit"
        className={`flex min-h-10 w-full items-center gap-3 rounded-lg px-3 text-sm text-(--m-muted) transition-colors hover:bg-(--m-surface-2)/60 hover:text-white ${focusRing}`}
      >
        <LogOut aria-hidden="true" className="size-4" />
        {t.logout}
      </button>
    </form>
  );
}

/** Navegação da área autenticada: fixa no desktop e em gaveta no celular. */
export default function AnalyticsSidebar() {
  const [open, setOpen] = useState(false);
  const t = useMessages().metricas.sidebar;

  return (
    <>
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-(--m-line) bg-(--m-bg) px-4 py-5 lg:flex">
        <Brand />
        <nav aria-label={t.sectionsLabel} className="mt-8 flex-1">
          <NavLinks />
        </nav>
        <LanguageSwitcher tone="metricas" className="mb-3 self-start" />
        <LogoutButton />
      </aside>

      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-(--m-line) bg-(--m-bg)/95 px-4 backdrop-blur lg:hidden">
        <Brand />
        <div className="flex items-center gap-2">
        <LanguageSwitcher tone="metricas" />
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={t.openNav}
          aria-expanded={open}
          aria-controls="metricas-drawer"
          className={`grid size-10 place-items-center rounded-lg text-white hover:bg-(--m-surface-2) ${focusRing}`}
        >
          <Menu className="size-5" />
        </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label={t.closeNav}
            className="absolute inset-0 bg-black/60"
            onClick={() => setOpen(false)}
          />
          <div
            id="metricas-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={t.drawerLabel}
            onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
            className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col border-r border-(--m-line) bg-(--m-bg) px-4 py-5"
          >
            <div className="flex items-center justify-between">
              <Brand />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.closeNav}
                autoFocus
                className={`grid size-10 place-items-center rounded-lg text-white hover:bg-(--m-surface-2) ${focusRing}`}
              >
                <X className="size-5" />
              </button>
            </div>
            <nav aria-label={t.sectionsLabel} className="mt-8 flex-1">
              <NavLinks onNavigate={() => setOpen(false)} />
            </nav>
            <LogoutButton />
          </div>
        </div>
      )}
    </>
  );
}
