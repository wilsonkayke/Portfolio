"use client";

import type { LucideIcon } from "lucide-react";
import { AtSign, Code2, FileDown, Link2, Mail, MessageCircle } from "lucide-react";
import type { AnalyticsEventName } from "@/lib/analytics/events";
import { formatNumber } from "@/lib/analytics/format";
import BarList from "../BarList";
import MetricCard from "../MetricCard";
import Panel from "../Panel";
import SectionShell from "../SectionShell";
import TrafficChart from "../TrafficChart";
import { categoricalBlues } from "../theme";

const ICONS: Partial<Record<AnalyticsEventName, LucideIcon>> = {
  resume_download_click: FileDown,
  linkedin_click: Link2,
  github_click: Code2,
  whatsapp_click: MessageCircle,
  email_click: Mail,
  instagram_click: AtSign,
};

const LABELS: Partial<Record<AnalyticsEventName, string>> = {
  resume_download_click: "Solicitações de download do currículo",
  whatsapp_click: "WhatsApp profissional",
  instagram_click: "Instagram profissional",
};

/** Indicadores individuais, evolução e ranking dos contatos profissionais. */
export default function ProfessionalSection() {
  return (
    <SectionShell section="professional">
      {(data) => (
        <>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {data.items.map((item) => (
              <MetricCard
                key={item.event}
                label={LABELS[item.event] ?? item.label}
                metric={{ value: item.count, previous: item.previous }}
                format={item.contextAvailable ? formatNumber : () => "—"}
                icon={ICONS[item.event]}
                hint={
                  !item.contextAvailable
                    ? "Requer a dimensão contact_context."
                    : item.event === "resume_download_click"
                      ? "Cliques no botão. A conclusão do download não pode ser verificada."
                      : item.event === "linkedin_click" && item.count === 0
                        ? "O site ainda não possui link para o LinkedIn."
                        : `${formatNumber(item.users)} visitantes únicos`
                }
              />
            ))}
          </div>

          <div className="grid gap-4 xl:grid-cols-3">
            <Panel title="Evolução das interações" className="xl:col-span-2">
              <TrafficChart
                data={data.daily}
                series={data.items
                  .filter((item) => item.count > 0)
                  .map((item, index) => ({
                    key: item.event,
                    label: LABELS[item.event] ?? item.label,
                    color: categoricalBlues[index % categoricalBlues.length],
                  }))}
              />
            </Panel>
            <Panel title="Ranking das interações">
              <BarList
                items={data.items
                  .filter((item) => item.contextAvailable)
                  .map((item) => ({ name: LABELS[item.event] ?? item.label, value: item.count }))}
                showShare
              />
            </Panel>
          </div>
        </>
      )}
    </SectionShell>
  );
}
