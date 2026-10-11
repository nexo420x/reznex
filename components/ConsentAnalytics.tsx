"use client";

import { useEffect, useRef, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import AnalyticsTracker from "@/src/components/AnalyticsTracker";
import { clearAnalyticsStorage, readConsent } from "@/lib/cookie-consent";

export default function ConsentAnalytics({ nonce }: { nonce?: string }) {
  const [allowed, setAllowed] = useState(false);
  const started = useRef(false);
  useEffect(() => {
    const sync = () => {
      const accepted = readConsent() === "acceptat";
      setAllowed(accepted);
      if (!accepted) {
        clearAnalyticsStorage();
        // Unmounting does not unload third-party scripts or their listeners.
        if (started.current) window.location.reload();
      }
      started.current = accepted;
    };
    sync();
    window.addEventListener("reznex:analytics-consent", sync);
    window.addEventListener("reznex:analytics-consent-withdrawn", sync);
    window.addEventListener("storage", sync);
    window.addEventListener("focus", sync);
    const timer = window.setInterval(sync, 1000);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("reznex:analytics-consent", sync);
      window.removeEventListener("reznex:analytics-consent-withdrawn", sync);
      window.removeEventListener("storage", sync);
      window.removeEventListener("focus", sync);
    };
  }, []);
  if (!allowed) return null;
  return <>
    <AnalyticsTracker />
    <Analytics beforeSend={(event) => readConsent() === "acceptat" ? event : null} />
    <SpeedInsights beforeSend={(event) => readConsent() === "acceptat" ? event : null} />
    <GoogleAnalytics gaId="G-LJSVHQP016" nonce={nonce} />
  </>;
}
