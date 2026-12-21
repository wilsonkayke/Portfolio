import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { primaryButton, secondaryButton, sectionContainer } from "./theme";
import { trackProps } from "@/lib/analytics/events";
import { getServerMessages } from "@/lib/i18n/server";

export default async function Hero() {
  const t = (await getServerMessages()).barberflow.hero;

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="scroll-mt-16 border-b border-(--bf-line)"
    >
      <div
        className={`${sectionContainer} grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:py-24`}
      >
        <div className="animate-in fade-in slide-in-from-bottom-3 duration-700 motion-reduce:animate-none">
          <p className="inline-flex items-center gap-2 rounded-full border border-(--bf-line) bg-(--bf-graphite) px-3 py-1 text-xs font-medium text-(--bf-muted)">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-(--bf-gold)" />
            {t.eyebrow}
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-4xl font-semibold tracking-tight text-balance text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]"
          >
            {t.titleStart}{" "}
            <span className="text-(--bf-gold)">{t.titleHighlight}</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-pretty text-(--bf-muted)">
            {t.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#modulos" className={primaryButton}>
              {t.modulesCta}
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
            <a
              href="#contato"
              className={secondaryButton}
              {...trackProps("barberflow_demo_click", {
                contact_context: "commercial",
                button_location: "hero",
                destination_type: "internal_page",
              })}
            >
              {t.demoCta}
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2" aria-label={t.highlightsLabel}>
            {t.highlights.map((item) => (
              <li key={item} className="inline-flex items-center gap-2 text-sm text-neutral-300">
                <Check aria-hidden="true" className="size-4 text-(--bf-gold)" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-4 delay-150 duration-700 fill-mode-backwards motion-reduce:animate-none">
          <div className="overflow-hidden rounded-xl border border-(--bf-line) bg-(--bf-graphite) shadow-2xl shadow-black/60">
            <div className="flex items-center gap-1.5 border-b border-(--bf-line) px-4 py-3" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-neutral-700" />
              <span className="size-2.5 rounded-full bg-neutral-700" />
              <span className="size-2.5 rounded-full bg-neutral-700" />
            </div>
            <div className="relative aspect-[1917/908]">
              <Image
                src="/assets/images/barberflow/BarberFlowAdmin.png"
                alt={t.imageAlt}
                fill
                preload
                sizes="(min-width: 1280px) 620px, (min-width: 1024px) 52vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
