import Link from "next/link";
import { focusRing, sectionContainer } from "@/components/barberflow/theme";
import { getServerMessages } from "@/lib/i18n/server";
import { solutions } from "@/lib/solutions/config";
import { solutionPaths } from "@/lib/solutions/paths";

export default async function SolutionsFooter() {
  const { nav, footer: t } = (await getServerMessages()).solutions;

  const links = [
    { href: solutionPaths.hub, label: nav.solutions },
    ...solutions.map(({ path, name }) => ({ href: path, label: name })),
    { href: "/", label: nav.portfolio },
    { href: "/privacidade", label: t.privacy },
  ];

  return (
    <footer className="border-t border-(--bf-line)">
      <div className={`${sectionContainer} flex flex-col gap-8 py-12 lg:flex-row lg:items-start lg:justify-between`}>
        <div>
          <p className="text-lg font-bold tracking-tight">
            Kayke <span className="text-(--bf-gold)">Wilson</span>
          </p>
          <p className="mt-2 text-sm leading-6 text-(--bf-muted)">
            {t.tagline}
            <br />
            {t.region}
          </p>
        </div>

        <nav aria-label={nav.footerAriaLabel}>
          <ul className="flex flex-wrap gap-x-6">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`inline-flex min-h-11 items-center rounded-md text-sm text-(--bf-muted) transition-colors hover:text-white ${focusRing}`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
