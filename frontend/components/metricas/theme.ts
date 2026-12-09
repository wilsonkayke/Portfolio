/** Paleta do dashboard, restrita à área /metricas. */
export const chartColors = {
  blue: "#60a5fa",
  blueStrong: "#3b82f6",
  blueSoft: "#1e3a5f",
  gold: "#d4a853",
  goldSoft: "#5c4a24",
  green: "#4ade80",
  red: "#f87171",
  grid: "#26262a",
  axis: "#71717a",
  surface: "#141416",
  text: "#e4e4e7",
} as const;

/** Sequência para gráficos de categorias (do mais forte ao mais suave). */
export const categoricalBlues = ["#3b82f6", "#60a5fa", "#93c5fd", "#1d4ed8", "#bfdbfe", "#64748b"];

export const metricsTheme =
  "[--m-bg:#0b0b0c] [--m-surface:#141416] [--m-surface-2:#1b1b1e] [--m-line:#26262a] [--m-muted:#a1a1aa] [--m-blue:#60a5fa] [--m-gold:#d4a853] [--m-green:#4ade80] [--m-red:#f87171] font-(family-name:--font-geist-sans)";

export const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--m-blue)";

export const tooltipStyle = {
  contentStyle: {
    background: "#1b1b1e",
    border: "1px solid #26262a",
    borderRadius: 8,
    color: "#e4e4e7",
    fontSize: 12,
  },
  labelStyle: { color: "#a1a1aa", marginBottom: 4 },
  itemStyle: { color: "#e4e4e7", padding: 0 },
  cursor: { fill: "rgba(96,165,250,0.08)", stroke: "#3f3f46" },
} as const;
