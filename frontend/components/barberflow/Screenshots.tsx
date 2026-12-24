"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import SectionHeading from "./SectionHeading";
import { barberflowTheme, focusRing, sectionContainer } from "./theme";
import {
  screenshotBasePath,
  screenshots,
  type ScreenshotGroup,
} from "@/lib/barberflow/content";
import { trackProps } from "@/lib/analytics/events";
import { useMessages } from "@/components/i18n/I18nProvider";
import { format, plural } from "@/lib/i18n/messages";

const groups: ScreenshotGroup[] = ["Cliente", "Barbeiro", "Administrador"];

const imageSrc = (file: string) => `${screenshotBasePath}/${file}`;

const iconButton = `grid size-11 place-items-center rounded-full border border-(--bf-line) bg-(--bf-graphite) text-white transition-colors hover:border-(--bf-gold) hover:text-(--bf-gold) disabled:pointer-events-none disabled:opacity-30 ${focusRing}`;

type ScreenshotsProps = {
  /** Paleta da galeria ampliada, que é renderizada fora da página (portal). */
  theme?: string;
};

export default function Screenshots({ theme = barberflowTheme }: ScreenshotsProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const t = useMessages().barberflow.screenshots;
  const total = screenshots.length;
  const activeShot = activeIndex === null ? null : screenshots[activeIndex];
  const active = activeShot && { ...activeShot, ...t.items[activeShot.file], group: t.groups[activeShot.group].name };

  const go = (step: number) =>
    setActiveIndex((current) =>
      current === null ? current : (current + step + total) % total,
    );

  return (
    <section aria-labelledby="screenshots-title" className="border-b border-(--bf-line)">
      <div className={`${sectionContainer} py-16 sm:py-20 lg:py-24`}>
        <SectionHeading
          id="screenshots-title"
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />

        <div className="mt-12 space-y-14">
          {groups.map((name) => {
            const label = t.groups[name].label;
            const items = screenshots
              .map((shot, index) => ({ shot: { ...shot, ...t.items[shot.file] }, index }))
              .filter(({ shot }) => shot.group === name);

            return (
              <div key={name}>
                <div className="flex items-baseline justify-between gap-4 border-b border-(--bf-line) pb-3">
                  <h3 className="text-lg font-semibold text-white">{label}</h3>
                  <span className="text-sm text-neutral-500">
                    {plural(t.screenCount, items.length)}
                  </span>
                </div>

                <ul
                  className={`mt-6 grid gap-5 ${
                    items.length === 1
                      ? "lg:max-w-2xl"
                      : items.length > 2
                        ? "sm:grid-cols-2 xl:grid-cols-4"
                        : "sm:grid-cols-2"
                  }`}
                >
                  {items.map(({ shot, index }) => (
                    <li key={shot.file}>
                      <button
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        {...trackProps("screenshot_view", {
                          screenshot_name: shot.file.replace(/\.png$/, ""),
                          button_location: "gallery",
                        })}
                        aria-label={format(t.enlarge, { title: shot.title })}
                        className={`group block w-full overflow-hidden rounded-xl border border-(--bf-line) bg-(--bf-graphite) text-left transition-colors hover:border-(--bf-gold)/50 ${focusRing}`}
                      >
                        <span className="relative block aspect-[1919/910] overflow-hidden bg-(--bf-black)">
                          <Image
                            src={imageSrc(shot.file)}
                            alt={shot.alt}
                            fill
                            sizes="(min-width: 1280px) 300px, (min-width: 640px) 50vw, 100vw"
                            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute right-3 bottom-3 grid size-8 place-items-center rounded-md bg-black/70 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                          >
                            <Maximize2 className="size-4" />
                          </span>
                        </span>
                        <span className="block border-t border-(--bf-line) px-4 py-4">
                          <span className="block text-sm font-semibold text-white">
                            {shot.title}
                          </span>
                          <span className="mt-1 block text-sm leading-6 text-(--bf-muted)">
                            {shot.description}
                          </span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      <Dialog
        open={active !== null}
        onOpenChange={(open) => {
          if (!open) setActiveIndex(null);
        }}
      >
        <DialogContent
          showCloseButton={false}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") go(1);
            if (event.key === "ArrowLeft") go(-1);
          }}
          className={`${theme} inset-0 top-0 left-0 flex h-dvh w-full max-w-none translate-x-0 translate-y-0 flex-col gap-0 rounded-none bg-black/95 p-0 text-white ring-0 sm:max-w-none`}
        >
          {active && activeIndex !== null && (
            <>
              <div className="flex items-start justify-between gap-4 px-4 py-4 sm:px-8">
                <div className="min-w-0">
                  <p className="text-xs font-semibold tracking-[0.2em] text-(--bf-gold) uppercase">
                    {active.group} · {format(t.position, { current: activeIndex + 1, total })}
                  </p>
                  <DialogTitle className="mt-2 text-lg font-semibold text-white">
                    {active.title}
                  </DialogTitle>
                  <DialogDescription className="mt-1 text-sm text-(--bf-muted)">
                    {active.description}
                  </DialogDescription>
                </div>
                <DialogClose aria-label={t.close} className={iconButton}>
                  <X className="size-5" />
                </DialogClose>
              </div>

              <div className="relative min-h-0 flex-1 px-4 sm:px-20">
                <div className="relative h-full w-full">
                  <Image
                    key={active.file}
                    src={imageSrc(active.file)}
                    alt={active.alt}
                    fill
                    sizes="100vw"
                    className="animate-in object-contain fade-in duration-300 motion-reduce:animate-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-center gap-4 px-4 py-5">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label={t.previous}
                  className={iconButton}
                >
                  <ChevronLeft className="size-5" />
                </button>
                <span className="min-w-16 text-center text-sm text-(--bf-muted)" aria-live="polite">
                  {activeIndex + 1} / {total}
                </span>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label={t.next}
                  className={iconButton}
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
