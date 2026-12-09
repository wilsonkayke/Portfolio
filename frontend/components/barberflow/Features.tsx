import FeatureCard from "./FeatureCard";
import SectionHeading from "./SectionHeading";
import { sectionContainer } from "./theme";
import { features } from "@/lib/barberflow/content";

export default function Features() {
  return (
    <section
      id="funcionalidades"
      aria-labelledby="features-title"
      className="scroll-mt-16 border-b border-(--bf-line)"
    >
      <div className={`${sectionContainer} py-16 sm:py-20 lg:py-24`}>
        <SectionHeading
          id="features-title"
          eyebrow="Funcionalidades"
          title="Tudo o que a operação precisa, em um só sistema"
          description="Do agendamento feito pelo cliente à gestão do dia pelo administrador."
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </ul>
      </div>
    </section>
  );
}
