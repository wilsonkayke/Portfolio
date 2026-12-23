import type { ReactNode } from "react";
import { sectionContainer } from "@/components/barberflow/theme";
import { cn } from "@/lib/utils";

type SolutionHeroProps = {
  eyebrow: string;
  titleStart: string;
  titleHighlight: string;
  description: string;
  /** Selo de estágio exibido junto ao texto de introdução. */
  badge?: ReactNode;
  /** Botões de ação. */
  children: ReactNode;
  /** Conteúdo visual ao lado do texto. */
  aside?: ReactNode;
};

export default function SolutionHero({
  eyebrow,
  titleStart,
  titleHighlight,
  description,
  badge,
  children,
  aside,
}: SolutionHeroProps) {
  return (
    <section aria-labelledby="hero-title" className="border-b border-(--bf-line)">
      <div
        className={cn(
          sectionContainer,
          "py-16 sm:py-24 lg:py-28",
          aside && "grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16",
        )}
      >
        <div className="animate-in fade-in slide-in-from-bottom-3 duration-700 motion-reduce:animate-none">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <p className="text-xs font-semibold tracking-[0.2em] text-(--bf-gold) uppercase">{eyebrow}</p>
            {badge}
          </div>
          <h1
            id="hero-title"
            className={cn(
              "mt-6 max-w-4xl text-4xl font-semibold tracking-tight text-balance text-white sm:text-5xl",
              aside ? "lg:text-[3.4rem] lg:leading-[1.08]" : "lg:text-7xl lg:leading-[1.05]",
            )}
          >
            {titleStart} <span className="text-(--bf-gold)">{titleHighlight}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-pretty text-(--bf-muted)">{description}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>
        </div>
        {aside}
      </div>
    </section>
  );
}
