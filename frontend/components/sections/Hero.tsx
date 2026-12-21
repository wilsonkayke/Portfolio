import Image from "next/image";
import fotoFormal from "../../public/assets/images/foto_formal_nueva.png";
import { getServerMessages } from "@/lib/i18n/server";

export default async function Hero() {
  const t = (await getServerMessages()).portfolio.hero;

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="bg-neutral-950 text-white"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 py-16 sm:px-10 sm:py-20 lg:min-h-[calc(100svh-80px)] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16 lg:px-16">
        <div>
          <p className="text-sm font-semibold tracking-wide text-green-400">
          {t.role}
          </p>

          <h1
            id="hero-title"
            className="mt-4 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl"
          >
            Kayke Wilson
          </h1>

          <p className="mt-6 max-w-md text-base leading-7 text-neutral-300 sm:text-lg sm:leading-8">
            {t.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projetos"
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-green-400 px-5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-green-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-400"
            >
              {t.viewProjects}
            </a>

            <a
              href="#contato"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-neutral-600 px-5 text-sm font-semibold text-white transition-colors hover:border-green-400 hover:text-green-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-400"
            >
              {t.contactMe}
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[380px] lg:ml-auto lg:mr-0 lg:max-w-[480px]">
          <Image
            src={fotoFormal}
            alt={t.photoAlt}
            sizes="(min-width: 1024px) 480px, 380px"
            className="h-auto w-full object-contain"
            priority
          />
        </div>
      </div>
    </section>
  );
}
