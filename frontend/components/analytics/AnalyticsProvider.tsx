import { Suspense } from "react";
import ClickTracker from "./ClickTracker";
import ConsentBanner from "./ConsentBanner";
import GoogleAnalytics from "./GoogleAnalytics";
import VercelAnalytics from "./VercelAnalytics";

/** Ponto único de montagem da coleta de métricas, usado no layout raiz. */
export default function AnalyticsProvider() {
  return (
    <>
      <Suspense fallback={null}>
        <GoogleAnalytics />
      </Suspense>
      <ClickTracker />
      <ConsentBanner />
      <VercelAnalytics />
    </>
  );
}
