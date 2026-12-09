import { Scissors } from "lucide-react";

export default function Brand() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className="grid size-8 place-items-center rounded-md border border-(--bf-gold)/40 bg-(--bf-graphite-2) text-(--bf-gold)"
      >
        <Scissors className="size-4" strokeWidth={1.75} />
      </span>
      <span className="text-lg font-semibold tracking-tight text-white">
        Barber<span className="text-(--bf-gold)">Flow</span>
      </span>
    </span>
  );
}
