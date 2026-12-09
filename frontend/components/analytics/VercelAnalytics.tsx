"use client";

import { Analytics } from "@vercel/analytics/next";
import { isExcludedPath } from "@/lib/analytics/config";

/** Vercel Analytics existente, agora ignorando as rotas administrativas. */
export default function VercelAnalytics() {
  return (
    <Analytics
      beforeSend={(event) => (isExcludedPath(new URL(event.url).pathname) ? null : event)}
    />
  );
}
