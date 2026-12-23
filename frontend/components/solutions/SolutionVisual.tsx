import Image from "next/image";
import { getServerMessages } from "@/lib/i18n/server";
import type { Solution } from "@/lib/solutions/config";

type SolutionVisualProps = { solution: Solution; sizes: string };

/** Captura real do sistema ou, quando não houver, composição tipográfica. */
export default async function SolutionVisual({ solution, sizes }: SolutionVisualProps) {
  const text = (await getServerMessages()).solutions.catalog.items[solution.id];

  if (solution.image) {
    return (
      <div className="relative aspect-video overflow-hidden bg-(--bf-graphite-2)">
        <Image src={solution.image.src} alt={text.imageAlt} fill sizes={sizes} className="object-cover object-top-left" />
      </div>
    );
  }

  return (
    <div className="flex aspect-video flex-col justify-between overflow-hidden bg-(--bf-graphite-2) p-6 sm:p-8" aria-hidden="true">
      <p className="text-4xl font-semibold tracking-tighter text-white sm:text-5xl lg:text-6xl">{solution.name}</p>
      <p className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium text-(--bf-gold) sm:text-base">
        {text.highlights.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </p>
    </div>
  );
}
