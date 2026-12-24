import type { Metadata } from "next";
import { sectionContainer, primaryButton } from "@/components/barberflow/theme";
import CommercialCta from "@/components/solutions/CommercialCta";
import SolutionCard from "@/components/solutions/SolutionCard";
import SolutionContact from "@/components/solutions/SolutionContact";
import SolutionHero from "@/components/solutions/SolutionHero";
import SolutionsShell from "@/components/solutions/SolutionsShell";
import { getServerMessages } from "@/lib/i18n/server";
import { solutions } from "@/lib/solutions/config";
import { getSolutionMetadata } from "@/lib/solutions/metadata";

export function generateMetadata(): Promise<Metadata> {
  return getSolutionMetadata("hub");
}

export default async function SolutionsPage() {
  const { hub, catalog, contact } = (await getServerMessages()).solutions;

  return (
    <SolutionsShell>
      <SolutionHero
        eyebrow={hub.eyebrow}
        titleStart={hub.titleStart}
        titleHighlight={hub.titleHighlight}
        description={hub.description}
      >
        <a href="#catalogo" className={primaryButton}>
          {hub.viewSolutions}
        </a>
        <CommercialCta
          event="solution_demo_click"
          message={contact.hub.demoMessage}
          location="hero"
          variant="secondary"
        >
          {contact.demoCta}
        </CommercialCta>
      </SolutionHero>

      <section id="catalogo" aria-labelledby="catalog-title" className="scroll-mt-16">
        <div className={`${sectionContainer} py-16 sm:py-24`}>
          <h2 id="catalog-title" className="text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">
            {catalog.title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-(--bf-muted)">{catalog.description}</p>
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {solutions.map((solution) => (
              <SolutionCard key={solution.id} solution={solution} />
            ))}
          </ul>
        </div>
      </section>

      <SolutionContact {...contact.hub} />
    </SolutionsShell>
  );
}
