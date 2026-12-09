import "server-only";
import { importPKCS8, SignJWT } from "jose";

/**
 * Cliente mínimo da Google Analytics Data API (REST), autenticado por conta
 * de serviço. As credenciais existem apenas no servidor.
 */

const TOKEN_URL = "https://oauth2.googleapis.com/token";
const API_BASE = "https://analyticsdata.googleapis.com";
const SCOPE = "https://www.googleapis.com/auth/analytics.readonly";
const MAX_BATCH = 5;

type GaCredentials = { propertyId: string; clientEmail: string; privateKey: string };

export function getGaCredentials(): GaCredentials | null {
  const propertyId = process.env.GA_PROPERTY_ID?.trim();
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL?.trim();
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n").trim();
  if (!propertyId || !clientEmail || !privateKey) return null;
  return { propertyId, clientEmail, privateKey };
}

export function isGaConfigured(): boolean {
  return getGaCredentials() !== null;
}

export type GaErrorKind = "not_configured" | "quota" | "permission" | "custom_dimension" | "error";

export class GaError extends Error {
  constructor(
    public kind: GaErrorKind,
    message: string,
  ) {
    super(message);
    this.name = "GaError";
  }
}

let cachedToken: { value: string; expiresAt: number } | null = null;

async function getAccessToken(credentials: GaCredentials): Promise<string> {
  if (cachedToken && cachedToken.expiresAt > Date.now() + 60_000) return cachedToken.value;

  let key: CryptoKey;
  try {
    key = await importPKCS8(credentials.privateKey, "RS256");
  } catch {
    throw new GaError("not_configured", "GOOGLE_PRIVATE_KEY inválida.");
  }

  const now = Math.floor(Date.now() / 1000);
  const assertion = await new SignJWT({ scope: SCOPE })
    .setProtectedHeader({ alg: "RS256", typ: "JWT" })
    .setIssuer(credentials.clientEmail)
    .setAudience(TOKEN_URL)
    .setIssuedAt(now)
    .setExpirationTime(now + 3600)
    .sign(key);

  const response = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new GaError("permission", "Não foi possível autenticar a conta de serviço no Google.");
  }

  const body = (await response.json()) as { access_token: string; expires_in: number };
  cachedToken = { value: body.access_token, expiresAt: Date.now() + body.expires_in * 1000 };
  return body.access_token;
}

async function callApi<T>(path: string, body: unknown): Promise<T> {
  const credentials = getGaCredentials();
  if (!credentials) throw new GaError("not_configured", "Integração com o GA4 não configurada.");

  const token = await getAccessToken(credentials);
  const response = await fetch(`${API_BASE}/${path.replace("{property}", `properties/${credentials.propertyId}`)}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  if (response.ok) return (await response.json()) as T;

  const error = (await response.json().catch(() => null)) as
    | { error?: { status?: string; message?: string } }
    | null;
  const status = error?.error?.status ?? "";
  const message = error?.error?.message ?? `HTTP ${response.status}`;

  if (response.status === 429 || status === "RESOURCE_EXHAUSTED") {
    throw new GaError("quota", "Limite de consultas da Google Analytics Data API atingido.");
  }
  if (response.status === 403 || status === "PERMISSION_DENIED") {
    throw new GaError("permission", "A conta de serviço não tem acesso à propriedade GA4.");
  }
  if (message.includes("customEvent:")) {
    throw new GaError("custom_dimension", message);
  }
  throw new GaError("error", message);
}

// Tipos do formato REST da Data API (somente o que é utilizado).

export type GaFilterExpression = Record<string, unknown>;

export type GaReportRequest = {
  dateRanges: { startDate: string; endDate: string; name?: string }[];
  dimensions?: { name: string }[];
  metrics: { name: string }[];
  dimensionFilter?: GaFilterExpression;
  orderBys?: Record<string, unknown>[];
  limit?: number;
};

type GaRawReport = {
  dimensionHeaders?: { name: string }[];
  metricHeaders?: { name: string }[];
  rows?: { dimensionValues?: { value: string }[]; metricValues?: { value: string }[] }[];
};

export type GaRow = { dimensions: Record<string, string>; metrics: Record<string, number> };

function parseReport(report: GaRawReport): GaRow[] {
  const dimensionNames = (report.dimensionHeaders ?? []).map((header) => header.name);
  const metricNames = (report.metricHeaders ?? []).map((header) => header.name);

  return (report.rows ?? []).map((row) => ({
    dimensions: Object.fromEntries(
      dimensionNames.map((name, index) => [name, row.dimensionValues?.[index]?.value ?? ""]),
    ),
    metrics: Object.fromEntries(
      metricNames.map((name, index) => [name, Number(row.metricValues?.[index]?.value ?? 0)]),
    ),
  }));
}

/** Executa vários relatórios em lotes de até 5 (limite da API), economizando cota. */
export async function runReports(requests: GaReportRequest[]): Promise<GaRow[][]> {
  const results: GaRow[][] = [];
  for (let index = 0; index < requests.length; index += MAX_BATCH) {
    const chunk = requests.slice(index, index + MAX_BATCH);
    const body = await callApi<{ reports?: GaRawReport[] }>("v1beta/{property}:batchRunReports", {
      requests: chunk,
    });
    for (const report of body.reports ?? []) results.push(parseReport(report));
  }
  return results;
}

export type FunnelReportResult = {
  steps: { name: string; metrics: Record<string, number> }[];
};

/** Relatório de funil (v1alpha da Data API). */
export async function runFunnelReport(body: unknown): Promise<FunnelReportResult> {
  const response = await callApi<{
    funnelTable?: GaRawReport;
  }>("v1alpha/{property}:runFunnelReport", body);

  const rows = parseReport(response.funnelTable ?? {});
  return {
    steps: rows.map((row) => ({
      name: Object.values(row.dimensions)[0] ?? "",
      metrics: row.metrics,
    })),
  };
}

// Ajudantes para montar filtros.

export const inListFilter = (fieldName: string, values: readonly string[]): GaFilterExpression => ({
  filter: { fieldName, inListFilter: { values: [...values] } },
});

export const exactFilter = (fieldName: string, value: string): GaFilterExpression => ({
  filter: { fieldName, stringFilter: { matchType: "EXACT", value } },
});

export const beginsWithFilter = (fieldName: string, value: string): GaFilterExpression => ({
  filter: { fieldName, stringFilter: { matchType: "BEGINS_WITH", value } },
});

export const andFilter = (...expressions: GaFilterExpression[]): GaFilterExpression => ({
  andGroup: { expressions },
});

export const notFilter = (expression: GaFilterExpression): GaFilterExpression => ({
  notExpression: expression,
});
