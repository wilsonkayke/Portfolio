import { getServerMessages } from "@/lib/i18n/server";

const experiencias = ["barberflow", "ecommerce"] as const;

export default async function About() {
  const t = (await getServerMessages()).portfolio.about;

  return (
    <section
      id="sobre"
      aria-labelledby="about-title"
      className="border-t border-neutral-800 bg-neutral-900 text-white"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-16 lg:py-24">
        <div>
          <h2
            id="about-title"
            className="text-4xl font-bold tracking-tight sm:text-5xl"
          >
            {t.title}
          </h2>

          <div className="mt-6 max-w-lg space-y-4 text-base leading-7 text-neutral-300 sm:text-lg sm:leading-8">
            {t.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold tracking-wide text-green-400">
            {t.practiceTitle}
          </h3>

          <ul className="mt-4 divide-y divide-neutral-800 rounded-2xl border border-neutral-800 bg-neutral-950">
            {experiencias.map((id) => {
              const { title, description } = t.experiences[id];
              return (
                <li key={id} className="px-5 py-5 sm:px-6">
                  <h4 className="text-lg font-semibold tracking-tight">
                    {title}
                  </h4>

                  <p className="mt-2 text-sm leading-6 text-neutral-300 sm:text-base sm:leading-7">
                    {description}
                  </p>
                </li>
              );
            })}
          </ul>

          <a
            href="#projetos"
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-green-400 transition-colors hover:text-green-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-400"
          >
            {t.exploreProjects} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
