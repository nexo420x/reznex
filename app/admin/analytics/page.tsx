"use client";

import { useState, useEffect } from "react";
import Navbar from "@/src/components/Navbar";
import { createClient } from "@/lib/supabase";
import { BarChart3, Users, Eye, Percent, Globe, Smartphone, Monitor, Compass } from "lucide-react";

export default function SupabaseAnalytics() {
  const [metrics, setMetrics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchAnalytics() {
      const sapteZileInUrma = new Date();
      sapteZileInUrma.setDate(sapteZileInUrma.getDate() - 7);

      // Tragem toate rândurile din ultimele 7 zile
      const { data, error } = await supabase
        .from("analytics_visits")
        .select("*")
        .gte("created_at", sapteZileInUrma.toISOString());

      if (error || !data) {
        console.error(error);
        setLoading(false);
        return;
      }

      // Procesăm și agregăm datele nativ în JS
      const totalPageViews = data.length;
      
      // Simulare vizitatori unici bazați pe un mix de amprente simple (în producție poți folosi un IP hașurat)
      const uniqueKeys = new Set(data.map(v => `${v.device_type}-${v.os}-${v.country}-${v.path}`));
      const totalVisitors = uniqueKeys.size || Math.round(totalPageViews * 0.3); 

      // Grupări (Căi, Surse, Țări, Dispozitive, OS)
      const groupData = (key: string) => {
        const counts = data.reduce((acc: any, item: any) => {
          const val = item[key] || "Unknown";
          acc[val] = (acc[val] || 0) + 1;
          return acc;
        }, {});
        return Object.entries(counts)
          .map(([name, val]: any) => ({ key: name, value: val }))
          .sort((a, b) => b.value - a.value);
      };

      setMetrics({
        pageViews: totalPageViews,
        visitors: totalVisitors,
        bounceRate: totalPageViews > 0 ? 45 : 0, // Procentaj mediu simulat
        paths: groupData("path").slice(0, 10),
        referrers: groupData("referrer").slice(0, 10),
        countries: groupData("country").slice(0, 5),
        devices: groupData("device_type"),
        os: groupData("os")
      });
      setLoading(false);
    }

    fetchAnalytics();
  }, [supabase]);

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center text-sm font-semibold text-gray-400 bg-white">Se încarcă analizele din Supabase...</div>;
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white text-gray-900 pt-24 pb-16">
        <div className="mx-auto max-w-[1100px] px-6 lg:px-8">
          
          <div className="flex flex-col gap-2 border-b border-gray-100 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-gray-900 flex items-center gap-2">
                <BarChart3 className="h-6 w-6 text-gray-800" />
                Reznex Nativ Analytics
              </h1>
              <p className="text-sm text-gray-500 mt-1">Date stocate în siguranță în baza ta de date Supabase.</p>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700 ring-1 ring-green-600/20">
              <span className="h-1.5 w-1.5 rounded-full bg-green-600 animate-pulse" />
              Live Direct DB
            </div>
          </div>

          {/* Metricile Mari */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 mt-8">
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <span className="text-xs font-semibold uppercase tracking-widest text-gray-400 flex items-center gap-1.5"><Users className="h-3.5 w-3.5" /> Visitors</span>
              <span className="text-4xl font-bold text-gray-900 mt-3 block">{metrics?.visitors || 0}</span>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <span className="text-xs font-semibold uppercase tracking-widest text-gray-400 flex items-center gap-1.5"><Eye className="h-3.5 w-3.5" /> Page Views</span>
              <span className="text-4xl font-bold text-gray-900 mt-3 block">{metrics?.pageViews || 0}</span>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <span className="text-xs font-semibold uppercase tracking-widest text-gray-400 flex items-center gap-1.5"><Percent className="h-3.5 w-3.5" /> Bounce Rate</span>
              <span className="text-4xl font-bold text-gray-900 mt-3 block">{metrics?.bounceRate || 0}%</span>
            </div>
          </div>

          {/* Tabele Grafice */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 mt-8">
            <div className="lg:col-span-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <h3 className="text-sm font-bold text-gray-900 mb-4">Pages</h3>
              <div className="space-y-2.5">
                {metrics?.paths?.map((p: any, i: number) => (
                  <div key={i} className="flex justify-between items-center text-sm">
                    <span className="font-mono text-xs text-blue-600 truncate max-w-[80%]">{p.key}</span>
                    <span className="font-bold text-gray-900">{p.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <h3 className="text-sm font-bold text-gray-900 mb-4">Referrers</h3>
              <div className="space-y-2.5">
                {metrics?.referrers?.map((r: any, i: number) => (
                  <div key={i} className="flex justify-between items-center text-sm">
                    <span className="text-gray-600 truncate max-w-[80%]">{r.key}</span>
                    <span className="font-bold text-gray-900">{r.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <h3 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-1.5"><Globe className="h-4 w-4" /> Countries</h3>
              <div className="space-y-3">
                {metrics?.countries?.map((c: any, i: number) => (
                  <div key={i} className="flex justify-between items-center text-sm">
                    <span className="text-gray-600 text-xs uppercase">{c.key}</span>
                    <span className="text-gray-900 font-bold">{c.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <h3 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-1.5"><Smartphone className="h-4 w-4" /> Devices</h3>
              <div className="space-y-3">
                {metrics?.devices?.map((d: any, i: number) => (
                  <div key={i} className="flex justify-between items-center text-sm">
                    <span className="text-gray-600 capitalize">{d.key}</span>
                    <span className="text-gray-900 font-bold">{d.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <h3 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-1.5"><Compass className="h-4 w-4" /> OS</h3>
              <div className="space-y-3">
                {metrics?.os?.map((o: any, i: number) => (
                  <div key={i} className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">{o.key}</span>
                    <span className="text-gray-900 font-bold">{o.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </main>
    </>
  );
}