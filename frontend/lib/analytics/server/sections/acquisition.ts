import "server-only";
import type { AcquisitionData } from "../../types";
import { inListFilter, notFilter, runReports } from "../ga-client";
import { currentRange, dims, mets, orderByMetric, type SectionContext } from "../report-utils";

/** Agrupamento das origens nos canais acompanhados pelo dashboard. */
const SOURCE_BUCKETS: { name: string; pattern: RegExp }[] = [
  { name: "Instagram", pattern: /instagram|^ig$/i },
  { name: "WhatsApp", pattern: /whatsapp|wa\.me|l\.wl\.co/i },
  { name: "LinkedIn", pattern: /linkedin|lnkd\.in/i },
  { name: "GitHub", pattern: /github/i },
  { name: "Google", pattern: /google/i },
];

const IGNORED_CAMPAIGNS = ["(not set)", "(direct)", "(organic)", "(referral)", ""];

function bucketFor(source: string, ctx: SectionContext): string {
  if (source === "(direct)") return ctx.m.directAccess;
  return SOURCE_BUCKETS.find((bucket) => bucket.pattern.test(source))?.name ?? ctx.m.otherChannels;
}

export async function getAcquisition(ctx: SectionContext): Promise<AcquisitionData> {
  const [channels, sources, campaigns] = await runReports([
    {
      dateRanges: currentRange(ctx),
      dimensions: dims("sessionDefaultChannelGroup"),
      metrics: mets("sessions", "totalUsers"),
      orderBys: orderByMetric("sessions"),
    },
    {
      dateRanges: currentRange(ctx),
      dimensions: dims("sessionSource", "sessionMedium"),
      metrics: mets("sessions", "totalUsers"),
      orderBys: orderByMetric("sessions"),
      limit: 250,
    },
    {
      dateRanges: currentRange(ctx),
      dimensions: dims(
        "sessionManualSource",
        "sessionManualMedium",
        "sessionManualCampaignName",
        "sessionManualAdContent",
      ),
      metrics: mets("sessions", "totalUsers", "engagedSessions"),
      dimensionFilter: notFilter(inListFilter("sessionManualCampaignName", IGNORED_CAMPAIGNS)),
      orderBys: orderByMetric("sessions"),
      limit: 100,
    },
  ]);

  const buckets = new Map<string, number>();
  for (const row of sources) {
    const name = bucketFor(row.dimensions.sessionSource, ctx);
    buckets.set(name, (buckets.get(name) ?? 0) + row.metrics.sessions);
  }

  const notSet = (value: string) => (value === "(not set)" ? "—" : value);

  return {
    buckets: [...buckets.entries()]
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value),
    channels: channels.map((row) => ({
      name: row.dimensions.sessionDefaultChannelGroup,
      value: row.metrics.sessions,
      users: row.metrics.totalUsers,
    })),
    sources: sources.slice(0, 20).map((row) => ({
      source: row.dimensions.sessionSource,
      medium: row.dimensions.sessionMedium,
      sessions: row.metrics.sessions,
      users: row.metrics.totalUsers,
    })),
    campaigns: campaigns.map((row) => ({
      source: notSet(row.dimensions.sessionManualSource),
      medium: notSet(row.dimensions.sessionManualMedium),
      campaign: row.dimensions.sessionManualCampaignName,
      content: notSet(row.dimensions.sessionManualAdContent),
      sessions: row.metrics.sessions,
      users: row.metrics.totalUsers,
      engagedSessions: row.metrics.engagedSessions,
    })),
  };
}
