'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { readConsent } from '@/lib/cookie-consent';

const VISITOR_KEY = 'reznex_analytics_visitor';
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export default function AnalyticsTracker() {
  const pathname = usePathname();
  const firstPageView = useRef(true);

  useEffect(() => {
    const trackVisit = () => {
      if (pathname.startsWith('/admin') || pathname.startsWith('/api')) return;
      try {
        if (readConsent() !== 'acceptat') return;
      let visitorId = localStorage.getItem(VISITOR_KEY);
      if (!visitorId || !UUID_PATTERN.test(visitorId)) {
        visitorId = crypto.randomUUID();
        localStorage.setItem(VISITOR_KEY, visitorId);
      }

      const ua = navigator.userAgent;
      let device = 'Desktop';
      if (/tablet|ipad|playbook|silk/i.test(ua.toLowerCase())) device = 'Tablet';
      else if (/Mobile|Android|iP(hone|od)/i.test(ua)) device = 'Mobile';

      let os = 'Other';
      if (ua.includes('Win')) os = 'Windows';
      else if (ua.includes('Mac')) os = 'Mac';
      else if (ua.includes('X11')) os = 'Linux';
      else if (ua.includes('Linux')) os = 'Android';
      if (/iPhone|iPad|iPod/.test(ua)) os = 'iOS';

      let country = 'Romania';
      try {
        const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
          if (!timezone.includes('Europe/Bucharest')) country = `Timezone: ${timezone.split('/')[0] || 'Unknown'}`;
      } catch { /* Keep the default label when timezone detection is unavailable. */ }

        const referrer = firstPageView.current
          ? (document.referrer ? new URL(document.referrer).hostname : 'Direct / Bookmark')
          : 'Internal navigation';
        firstPageView.current = false;
      void fetch('/api/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        keepalive: true,
        body: JSON.stringify({ path: pathname, referrer, device_type: device, os, country, visitor_id: visitorId }),
      });
      } catch {
        // Tracking must never interrupt navigation when browser storage is unavailable.
      }
    };
    trackVisit();
    window.addEventListener('reznex:analytics-consent', trackVisit);
    return () => window.removeEventListener('reznex:analytics-consent', trackVisit);
  }, [pathname]);

  return null;
}
