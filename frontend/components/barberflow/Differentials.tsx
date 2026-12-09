import FeatureCard from "./FeatureCard";
import SectionHeading from "./SectionHeading";
import { sectionContainer } from "./theme";
import { differentials } from "@/lib/barberflow/content";

export default function Differentials() {
  return (
    <section aria-labelledby="differentials-title" className="border-b border-(--bf-line)">
      <div className={`${sectionContainer} py-16 sm:py-20 lg:py-24`}>
        <SectionHeading
          id="differentials-title"
          eyebrow="Diferenciais"
          title="Feito para acompanhar a sua barbearia"
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {differentials.map((item) => (
            <FeatureCard key={item.title} {...item} />
          ))}
        </ul>
      </div>
    </section>
  );
}
