"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, LogOut, Menu, X } from "lucide-react";
import { logout } from "@/app/metricas/login/actions";
import { dashboardNav } from "./navigation";
import { focusRing } from "./theme";
import { useDashboardFilters } from "./useDashboardFilters";

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { query } = useDashboardFilters();

  return (
    <ul className="space-y-1">
      {dashboardNav.map(({ href, label, icon: Icon }) => {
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
              {label}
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
  return (
    <form action={logout}>
      <button
        type="submit"
        className={`flex min-h-10 w-full items-center gap-3 rounded-lg px-3 text-sm text-(--m-muted) transition-colors hover:bg-(--m-surface-2)/60 hover:text-white ${focusRing}`}
      >
        <LogOut aria-hidden="true" className="size-4" />
        Sair
      </button>
    </form>
  );
}

/** Navegação da área autenticada: fixa no desktop e em gaveta no celular. */
export default function AnalyticsSidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-(--m-line) bg-(--m-bg) px-4 py-5 lg:flex">
        <Brand />
        <nav aria-label="Seções do dashboard" className="mt-8 flex-1">
          <NavLinks />
        </nav>
        <LogoutButton />
      </aside>

      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-(--m-line) bg-(--m-bg)/95 px-4 backdrop-blur lg:hidden">
        <Brand />
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Abrir navegação"
          aria-expanded={open}
          aria-controls="metricas-drawer"
          className={`grid size-10 place-items-center rounded-lg text-white hover:bg-(--m-surface-2) ${focusRing}`}
        >
          <Menu className="size-5" />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="Fechar navegação"
            className="absolute inset-0 bg-black/60"
            onClick={() => setOpen(false)}
          />
          <div
            id="metricas-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Navegação do dashboard"
            onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
            className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col border-r border-(--m-line) bg-(--m-bg) px-4 py-5"
          >
            <div className="flex items-center justify-between">
              <Brand />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar navegação"
                autoFocus
                className={`grid size-10 place-items-center rounded-lg text-white hover:bg-(--m-surface-2) ${focusRing}`}
              >
                <X className="size-5" />
              </button>
            </div>
            <nav aria-label="Seções do dashboard" className="mt-8 flex-1">
              <NavLinks onNavigate={() => setOpen(false)} />
            </nav>
            <LogoutButton />
          </div>
        </div>
      )}
    </>
  );
}
