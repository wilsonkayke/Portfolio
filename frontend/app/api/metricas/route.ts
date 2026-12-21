import { NextResponse, type NextRequest } from "next/server";
import { getSession } from "@/lib/auth/session";
import {
  DEFAULT_PRESET,
  isPeriodPreset,
  MAX_RANGE_DAYS,
  previousRange,
  resolveRange,
  todayInTimezone,
} from "@/lib/analytics/dates";
import { cached } from "@/lib/analytics/server/cache";
import { GaError, isGaConfigured } from "@/lib/analytics/server/ga-client";
import type { SectionContext } from "@/lib/analytics/server/report-utils";
import { sectionLoaders } from "@/lib/analytics/server/sections";
import { isDashboardSection, type ApiErrorStatus } from "@/lib/analytics/types";
import { format, getMessages } from "@/lib/i18n/messages";
import { getLocale } from "@/lib/i18n/server";

const PRIVATE_HEADERS = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Robots-Tag": "noindex, nofollow",
};

const CURRENT_TTL_MS = 5 * 60 * 1000;
const CLOSED_TTL_MS = 30 * 60 * 1000;

function fail(status: ApiErrorStatus, message: string, httpStatus: number) {
  return NextResponse.json({ status, message }, { status: httpStatus, headers: PRIVATE_HEADERS });
}

export async function GET(request: NextRequest) {
  const locale = await getLocale();
  const messages = getMessages(locale).metricas;
  const t = messages.api;

  if (!(await getSession())) return fail("unauthorized", t.unauthorized, 401);

  const params = request.nextUrl.searchParams;
  const section = params.get("section");
  if (!isDashboardSection(section)) return fail("invalid", t.invalidSection, 400);

  const presetParam = params.get("periodo");
  const preset = isPeriodPreset(presetParam) ? presetParam : DEFAULT_PRESET;
  const today = todayInTimezone();
  const resolved = resolveRange(preset, params.get("inicio"), params.get("fim"), today);
  if (!resolved.ok) {
    return fail("invalid", format(messages.filters.errors[resolved.error], { max: MAX_RANGE_DAYS }), 400);
  }

  if (!isGaConfigured()) {
    return fail("not_configured", t.notConfigured, 503);
  }

  const range = resolved.range;
  const previous = params.get("comparar") === "0" ? null : previousRange(range);
  // Os textos gerados pelo servidor dependem do idioma, então ele faz parte da chave.
  const key = `${section}:${range.start}:${range.end}:${previous ? "cmp" : "nocmp"}:${locale}`;
  // Períodos que incluem hoje mudam com frequência; períodos fechados ficam mais tempo em cache.
  const ttl = range.end >= today ? CURRENT_TTL_MS : CLOSED_TTL_MS;

  try {
    const { value, cached: fromCache } = await cached(key, ttl, async () => {
      const ctx: SectionContext = { range, previous, warnings: [], m: messages.data };
      const data = await sectionLoaders[section](ctx);
      return { data, warnings: ctx.warnings };
    });

    return NextResponse.json(
      {
        status: "ok",
        data: value.data,
        meta: {
          range,
          previous,
          generatedAt: new Date().toISOString(),
          cached: fromCache,
          warnings: value.warnings,
        },
      },
      { headers: PRIVATE_HEADERS },
    );
  } catch (error) {
    if (error instanceof GaError) {
      if (error.kind === "quota") return fail("quota", t.quota, 429);
      if (error.kind === "permission") return fail("permission", t.permission, 502);
      if (error.kind === "not_configured") return fail("not_configured", t.notConfigured, 503);
    }
    console.error("[api/metricas]", section, error);
    return fail("error", t.error, 502);
  }
}
