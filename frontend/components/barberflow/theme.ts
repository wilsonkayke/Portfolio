/**
 * Paleta da landing page do BarberFlow, aplicada como variáveis CSS locais.
 * Fica restrita aos elementos que recebem esta classe e não altera o tema global.
 */
export const barberflowTheme =
  "[--bf-black:#0a0a0a] [--bf-graphite:#141414] [--bf-graphite-2:#1c1c1c] [--bf-line:#2a2a2a] [--bf-gold:#d4a853] [--bf-gold-soft:#e6c27e] [--bf-muted:#a3a3a3] font-(family-name:--font-geist-sans)";

export const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--bf-gold)";

export const primaryButton = `inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-(--bf-gold) px-5 text-sm font-semibold text-(--bf-black) transition-colors hover:bg-(--bf-gold-soft) ${focusRing}`;

export const secondaryButton = `inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-(--bf-line) px-5 text-sm font-semibold text-white transition-colors hover:border-(--bf-gold) hover:text-(--bf-gold-soft) ${focusRing}`;

export const sectionContainer = "mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-16";
