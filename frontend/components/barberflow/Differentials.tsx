import FeatureCard from "./FeatureCard";
import SectionHeading from "./SectionHeading";
import { sectionContainer } from "./theme";
import { differentials } from "@/lib/barberflow/content";
import { getServerMessages } from "@/lib/i18n/server";

export default async function Differentials() {
  const t = (await getServerMessages()).barberflow.differentials;

  return (
    <section aria-labelledby="differentials-title" className="border-b border-(--bf-line)">
      <div className={`${sectionContainer} py-16 sm:py-20 lg:py-24`}>
        <SectionHeading
          id="differentials-title"
          eyebrow={t.eyebrow}
          title={t.title}
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {differentials.map(({ id, icon }) => (
            <FeatureCard key={id} icon={icon} {...t.items[id]} />
          ))}
        </ul>
      </div>
    </section>
  );
}
