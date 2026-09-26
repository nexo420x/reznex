"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { createClient } from "@/lib/supabase"; // Asigură-te că ruta spre clientul tău Supabase e corectă

export default function AnalyticsTracker() {
  const pathname = usePathname();
  const supabase = createClient();

  useEffect(() => {
    async function trackVisit() {
      // Nu contorizăm vizitele pe paginile de admin ca să nu îți strici singur statisticile
      if (pathname.startsWith("/admin") || pathname.startsWith("/api")) return;

      // Detectare Dispozitiv elementar
      const ua = navigator.userAgent;
      let device = "Desktop";
      if (/tablet|ipad|playbook|silk/i.test(ua.toLowerCase())) device = "Tablet";
      else if (/Mobile|Android|iP(hone|od)/i.test(ua)) device = "Mobile";

      // Detectare OS
      let os = "Other";
      if (ua.indexOf("Win") !== -1) os = "Windows";
      if (ua.indexOf("Mac") !== -1) os = "Mac";
      if (ua.indexOf("X11") !== -1) os = "Linux";
      if (ua.indexOf("Linux") !== -1) os = "Android";
      if (/iPhone|iPad|iPod/.test(ua)) os = "iOS";

      // Încercăm să aflăm țara nativ prin timezone sau fallback
      let country = "Romania"; // Fallback implicit bazat pe publicul tău principal
      try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        if (!tz.includes("Europe/Bucharest")) {
          // Dacă vrei precizie 100%, poți apela un API gratuit de geo-ip mai târziu
          country = tz.split("/")[0] || "Other";
        }
      } catch (e) {}

      // Trimitem vizita în Supabase
      await fetch("/api/analytics", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
        path: pathname,
        referrer: document.referrer ? new URL(document.referrer).hostname : "Direct / Bookmark",
        device_type: device,
        os: os,
        country: country
      }) });
    }

    void trackVisit().catch(() => {});
  }, [pathname, supabase]);

  return null;
}