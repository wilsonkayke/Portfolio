import { getServerMessages } from "@/lib/i18n/server";
import type { DevelopmentStatus } from "@/lib/solutions/config";
import { cn } from "@/lib/utils";

const styles: Record<DevelopmentStatus, string> = {
  demoReady: "border-(--bf-gold)/40 text-(--bf-gold-soft)",
  inDevelopment: "border-amber-400/40 text-amber-200",
  prototype: "border-sky-400/40 text-sky-200",
  planned: "border-neutral-600 text-neutral-300",
};

/** Estágio de desenvolvimento de uma solução ou funcionalidade. */
export default async function StatusBadge({ status, className }: { status: DevelopmentStatus; className?: string }) {
  const labels = (await getServerMessages()).solutions.status;
  return (
    <span
      className={cn(
        "inline-flex w-fit shrink-0 items-center rounded-md border px-2 py-1 text-xs leading-none font-medium",
        styles[status],
        className,
      )}
    >
      {labels[status]}
    </span>
  );
}
