import type { Feature } from "@/lib/barberflow/content";

export default function FeatureCard({ icon: Icon, title, description }: Feature) {
  return (
    <li className="group rounded-xl border border-(--bf-line) bg-(--bf-graphite) p-6 transition-colors hover:border-(--bf-gold)/50">
      <span
        aria-hidden="true"
        className="grid size-10 place-items-center rounded-lg bg-(--bf-graphite-2) text-(--bf-gold)"
      >
        <Icon className="size-5" strokeWidth={1.75} />
      </span>
      <h3 className="mt-5 text-base font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-(--bf-muted)">{description}</p>
    </li>
  );
}
