import FeatureCard from "./FeatureCard";
import SectionHeading from "./SectionHeading";
import { sectionContainer } from "./theme";
import { features } from "@/lib/barberflow/content";
import { getServerMessages } from "@/lib/i18n/server";

export default async function Features() {
  const t = (await getServerMessages()).barberflow.features;

  return (
    <section
      id="funcionalidades"
      aria-labelledby="features-title"
      className="scroll-mt-16 border-b border-(--bf-line)"
    >
      <div className={`${sectionContainer} py-16 sm:py-20 lg:py-24`}>
        <SectionHeading
          id="features-title"
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ id, icon }) => (
            <FeatureCard key={id} icon={icon} {...t.items[id]} />
          ))}
        </ul>
      </div>
    </section>
  );
}
