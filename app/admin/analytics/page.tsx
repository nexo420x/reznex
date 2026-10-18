'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { BarChart3, Eye, Globe, MousePointerClick, Radio, RefreshCw, Users, UserPlus, FolderKanban } from 'lucide-react';
import { createClient } from '@/lib/supabase';
import { useLocale } from '@/context/LocaleContext';

type Row = { key: string; value: number };
type Analytics = {
  period: number;
  pageViews: number;
  visitors: number;
  returningVisitors: number;
  signups: number;
  projects: number;
  visitorsWithId: number;
  visitsWithoutId: number;
  daily: { date: string; visits: number; signups: number; projects: number }[];
  paths: Row[];
  referrers: Row[];
  countries: Row[];
  devices: Row[];
  updatedAt: string;
  truncated: boolean;
};
type SearchConsoleData = {
  configured: boolean;
  property?: string;
  startDate?: string;
  endDate?: string;
  clicks?: number;
  impressions?: number;
  ctr?: number;
  position?: number;
  queries?: { keys: string[]; clicks: number; impressions: number; ctr: number; position: number }[];
  pages?: { keys: string[]; clicks: number; impressions: number; ctr: number; position: number }[];
};

export default function SupabaseAnalytics() {
  const { locale } = useLocale();
  const en = locale === 'en';
  const supabase = useMemo(() => createClient(), []);
  const [period, setPeriod] = useState(7);
  const [metrics, setMetrics] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [searchConsole, setSearchConsole] = useState<SearchConsoleData | null>(null);
  const [searchConsoleError, setSearchConsoleError] = useState(false);
  const [realtimeConnected, setRealtimeConnected] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const [response, searchResponse] = await Promise.all([
        fetch(`/api/admin/analytics?days=${period}`, { cache: 'no-store' }),
        fetch('/api/admin/analytics/search-console', { cache: 'no-store' }).catch(() => null),
      ]);
      if (!response.ok) throw new Error('Analytics request failed');
      const data = (await response.json()) as Analytics;
      setMetrics(data);
      setLastUpdated(new Date(data.updatedAt));
      setError(false);
      if (searchResponse?.ok) {
        setSearchConsole(await searchResponse.json() as SearchConsoleData);
        setSearchConsoleError(false);
      } else {
        setSearchConsoleError(true);
      }
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [period]);

  useEffect(() => {
    void refresh();
    const interval = window.setInterval(() => void refresh(), 30_000);
    let timeout: number | undefined;
    const scheduleRefresh = () => {
      window.clearTimeout(timeout);
      timeout = window.setTimeout(() => void refresh(), 900);
    };
    const channel = supabase
      .channel('admin-analytics-live')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'analytics_visits' }, scheduleRefresh)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'profiles' }, scheduleRefresh)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'projects' }, scheduleRefresh)
      .subscribe((status) => setRealtimeConnected(status === 'SUBSCRIBED'));

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
      setRealtimeConnected(false);
      void supabase.removeChannel(channel);
    };
  }, [refresh, supabase]);

  const tr = (ro: string, english: string) => en ? english : ro;
  const number = (value: number) => new Intl.NumberFormat(en ? 'en-GB' : 'ro-RO').format(value);
  const dateLabel = (value: string) => new Intl.DateTimeFormat(en ? 'en-GB' : 'ro-RO', { day: 'numeric', month: 'short' }).format(new Date(`${value}T12:00:00`));
  const statCards = [
    { label: tr('Vizualizări pagină', 'Page views'), value: metrics?.pageViews, icon: Eye },
    { label: tr('Browsere distincte măsurate', 'Measured unique browsers'), value: metrics?.visitors, icon: Users },
    { label: tr('Conturi noi', 'New accounts'), value: metrics?.signups, icon: UserPlus },
    { label: tr('Proiecte publicate', 'Projects published'), value: metrics?.projects, icon: FolderKanban },
  ];
  const maxVisits = Math.max(1, ...(metrics?.daily.map((day) => day.visits) ?? [1]));

  return (
    <div className="min-h-screen space-y-6 rounded-3xl bg-slate-50 dark:bg-[#18181b]/50 p-4 text-slate-900 dark:text-white sm:p-6 md:p-8">
      <header className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 dark:border-white/[0.08] bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8 dark:bg-zinc-900">
        <div>
          <div className="flex items-center gap-3"><span className="rounded-xl bg-[#facc15] p-2"><BarChart3 size={21} /></span><h1 className="text-2xl font-semibold">{tr('Statistici Reznex', 'Reznex analytics')}</h1></div>
          <p className="mt-2 text-sm text-slate-500 dark:text-zinc-400">{tr('Vizitele sunt înregistrate numai după acceptarea analizelor; valorile sunt cele măsurate, fără estimări.', 'Visits are recorded only after analytics consent; displayed values are measured, not estimated.')}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label className="sr-only" htmlFor="analytics-period">{tr('Perioadă', 'Period')}</label>
          <select id="analytics-period" value={period} onChange={(event) => { setLoading(true); setPeriod(Number(event.target.value)); }} className="rounded-xl border border-slate-200 dark:border-white/[0.08] bg-white px-3 py-2 text-sm font-semibold dark:bg-zinc-900">
            <option value={7}>{tr('Ultimele 7 zile', 'Last 7 days')}</option><option value={30}>{tr('Ultimele 30 de zile', 'Last 30 days')}</option>
          </select>
          <button type="button" onClick={() => { setLoading(true); void refresh(); }} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-white/[0.08] px-3 py-2 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-white/[0.04] dark:bg-[#18181b]"><RefreshCw size={15} className={loading ? 'animate-spin' : ''} />{tr('Actualizează', 'Refresh')}</button>
        </div>
      </header>

      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 dark:text-zinc-400">
        <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 ${realtimeConnected ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-400/25 dark:bg-emerald-950/30 dark:text-emerald-300 ' : 'border-slate-200 dark:border-white/[0.08] bg-white text-slate-600 dark:text-zinc-400 dark:bg-zinc-900 '}`}><Radio size={13} className={realtimeConnected ? 'motion-reduce:animate-none' : ''} />{realtimeConnected ? tr('Live + reîmprospătare automată', 'Live + automatic refresh') : tr('Reîmprospătare automată la 30 sec', 'Auto-refresh every 30 sec')}</span>
        {lastUpdated && <span>{tr('Actualizat la', 'Updated')} {lastUpdated.toLocaleTimeString(en ? 'en-GB' : 'ro-RO')}</span>}
        {error && <span role="alert" className="text-red-700 dark:text-red-300 ">{tr('Nu am putut încărca datele. Verifică autentificarea și conexiunea.', 'Could not load analytics. Check your sign-in and connection.')}</span>}
      </div>

      <section aria-label={tr('Indicatori principali', 'Key metrics')} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map(({ label, value, icon: Icon }) => <article key={label} className="rounded-3xl border border-slate-200 dark:border-white/[0.08] bg-white p-6 shadow-sm dark:bg-zinc-900"><div className="flex items-center justify-between text-xs font-semibold tracking-tight text-slate-500 dark:text-zinc-400"><span>{label}</span><Icon size={17} className="text-slate-800 dark:text-zinc-100" /></div><p className="mt-4 font-mono text-3xl font-semibold">{loading && !metrics ? '…' : number(value ?? 0)}</p></article>)}
      </section>

      <section className="grid gap-5 xl:grid-cols-3">
        <article className="rounded-3xl border border-slate-200 dark:border-white/[0.08] bg-white p-6 shadow-sm xl:col-span-2 dark:bg-zinc-900">
          <h2 className="mb-5 text-sm font-semibold tracking-tight">{tr('Trafic pe zile', 'Daily traffic')}</h2>
          <div className="flex h-56 items-end gap-2 border-b border-slate-100 dark:border-white/[0.06] dark:border-white/[0.06] pb-2 sm:gap-3">
            {metrics?.daily.map((day) => <div key={day.date} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2" title={`${dateLabel(day.date)}: ${number(day.visits)} ${tr('vizite', 'visits')}`}><span className="text-[10px] font-bold text-slate-500 dark:text-zinc-400">{number(day.visits)}</span><div className="w-full max-w-10 rounded-t-md bg-[#facc15]" style={{ height: `${Math.max(3, day.visits / maxVisits * 75)}%` }} /><span className="truncate text-[10px] text-slate-500 dark:text-zinc-400">{dateLabel(day.date)}</span></div>)}
          </div>
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-500 dark:text-zinc-400"><span>{tr('Conturi noi:', 'New accounts:')} <b className="text-slate-900 dark:text-white">{number(metrics?.signups ?? 0)}</b></span><span>{tr('Proiecte noi:', 'New projects:')} <b className="text-slate-900 dark:text-white">{number(metrics?.projects ?? 0)}</b></span></div>
        </article>
        <article className={`rounded-3xl border p-6 shadow-sm ${searchConsole?.configured ? 'border-slate-200 dark:border-white/[0.08] bg-white dark:bg-zinc-900 ' : 'border-amber-200 bg-amber-50/70 dark:border-amber-400/25 dark:bg-amber-950/30 '}`}>
          <h2 className="flex items-center gap-2 text-sm font-semibold tracking-tight"><MousePointerClick size={16} />{tr('Performanță în Google Search', 'Google Search performance')}</h2>
          {searchConsole?.configured ? <>
            <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">{searchConsole.property} · {searchConsole.startDate} — {searchConsole.endDate}</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <SearchMetric label={tr('Clickuri', 'Clicks')} value={searchConsole.clicks ?? 0} />
              <SearchMetric label={tr('Afișări', 'Impressions')} value={searchConsole.impressions ?? 0} />
              <SearchMetric label="CTR" value={`${((searchConsole.ctr ?? 0) * 100).toFixed(1)}%`} />
              <SearchMetric label={tr('Poziție medie', 'Average position')} value={(searchConsole.position ?? 0).toFixed(1)} />
            </div>
            <p className="mt-3 text-xs text-slate-500 dark:text-zinc-400">{tr('Date Search Console, actualizate de Google cu întârziere.', 'Search Console data, subject to Google reporting delays.')}</p>
          </> : <>
            <p className="mt-3 text-sm leading-6 text-slate-700 dark:text-zinc-300">{tr('Conectează proprietatea Reznex din Search Console pentru a vedea clickuri, afișări, CTR, poziția medie, interogări și pagini de intrare.', 'Connect the Reznex Search Console property to see clicks, impressions, CTR, average position, queries, and landing pages.')}</p>
            <p className="mt-3 text-xs leading-5 text-slate-600 dark:text-zinc-400">{searchConsoleError ? tr('Nu am putut citi raportul Search Console. Verifică accesul contului de serviciu și setările serverului.', 'Could not read the Search Console report. Check service account access and server configuration.') : tr('Lipsește configurarea serverului; pașii sunt listați mai jos.', 'Server configuration is missing; setup steps are listed below.')}</p>
          </>}
        </article>
      </section>

      {searchConsole?.configured && <section className="grid gap-5 lg:grid-cols-2">
        <SearchBreakdown title={tr('Căutări populare', 'Top search queries')} rows={searchConsole.queries ?? []} />
        <SearchBreakdown title={tr('Pagini din Google', 'Top pages from Google')} rows={searchConsole.pages ?? []} />
      </section>}

      {!searchConsole?.configured && <details className="rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white p-5 text-sm text-slate-600 dark:text-zinc-400 dark:bg-zinc-900">
        <summary className="cursor-pointer font-bold text-slate-900 dark:text-white">{tr('Pași pentru conectarea Search Console', 'Connect Search Console')}</summary>
        <ol className="mt-3 list-decimal space-y-2 pl-5 leading-6">
          <li>{tr('În Google Cloud, activează Search Console API și creează un cont de serviciu cu o cheie JSON.', 'In Google Cloud, enable the Search Console API and create a service account with a JSON key.')}</li>
          <li>{tr('Adaugă e-mailul contului de serviciu ca utilizator cu acces restricționat la proprietatea reznex.ro în Search Console.', 'Add the service account email as a restricted user on the reznex.ro Search Console property.')}</li>
          <li>{tr('Adaugă pe server variabilele GOOGLE_SEARCH_CONSOLE_SERVICE_ACCOUNT (JSON-ul complet) și GOOGLE_SEARCH_CONSOLE_SITE_URL (de exemplu sc-domain:reznex.ro). Nu pune cheia în variabile NEXT_PUBLIC_.', 'Set server-side environment variables GOOGLE_SEARCH_CONSOLE_SERVICE_ACCOUNT (the full JSON) and GOOGLE_SEARCH_CONSOLE_SITE_URL (for example sc-domain:reznex.ro). Never use NEXT_PUBLIC_ for the key.')}</li>
        </ol>
      </details>}

      <section className="grid gap-5 lg:grid-cols-2">
        <Breakdown title={tr('Pagini populare', 'Popular pages')} rows={metrics?.paths ?? []} />
        <Breakdown title={tr('Surse de trafic', 'Traffic sources')} rows={metrics?.referrers ?? []} />
        <Breakdown title={tr('Zone bazate pe fusul orar', 'Timezone-based regions')} rows={metrics?.countries ?? []} icon={<Globe size={15} />} />
        <Breakdown title={tr('Dispozitive', 'Devices')} rows={metrics?.devices ?? []} />
      </section>

      {!!metrics?.visitsWithoutId && <p className="rounded-xl border border-slate-200 dark:border-white/[0.08] bg-white px-4 py-3 text-xs leading-5 text-slate-500 dark:text-zinc-400 dark:bg-zinc-900">{tr(`Browserele distincte sunt numărate după identificator pentru ${number(metrics.visitorsWithId)} vizite. ${number(metrics.visitsWithoutId)} vizite istorice nu conțin identificator, deci nu intră în acest număr. Rata de ieșire nu este raportată: nu există încă măsurare de sesiune.`, `Unique browsers are counted by identifier across ${number(metrics.visitorsWithId)} visits. ${number(metrics.visitsWithoutId)} historical visits have no identifier, so they are excluded from this number. Bounce rate is omitted because session measurement is not available yet.`)}</p>}
      {metrics?.truncated && <p className="text-xs text-amber-800 dark:text-amber-300 ">{tr('Volumul de date a depășit limita de citire pentru această perioadă; agregările afișate pot fi incomplete.', 'Data volume exceeded the read limit for this period; displayed aggregates may be incomplete.')}</p>}
    </div>
  );
}

function Breakdown({ title, rows, icon }: { title: string; rows: Row[]; icon?: React.ReactNode }) {
  return <article className="rounded-3xl border border-slate-200 dark:border-white/[0.08] bg-white p-6 shadow-sm dark:bg-zinc-900"><h2 className="mb-4 flex items-center gap-2 text-sm font-semibold tracking-tight">{icon}{title}</h2>{rows.length ? <div className="space-y-3">{rows.map((row) => <div key={row.key} className="flex items-center justify-between gap-4 text-sm"><span className="truncate text-slate-600 dark:text-zinc-400">{row.key}</span><span className="font-mono font-bold text-slate-900 dark:text-white">{new Intl.NumberFormat().format(row.value)}</span></div>)}</div> : <p className="text-sm text-slate-400">—</p>}</article>;
}

function SearchMetric({ label, value }: { label: string; value: number | string }) {
  return <div className="rounded-xl bg-slate-50 dark:bg-[#18181b] p-3"><p className="text-[10px] font-bold uppercase text-slate-500 dark:text-zinc-400">{label}</p><p className="mt-1 font-mono text-xl font-semibold">{typeof value === 'number' ? new Intl.NumberFormat().format(value) : value}</p></div>;
}

function SearchBreakdown({ title, rows }: { title: string; rows: NonNullable<SearchConsoleData['queries']> }) {
  return <article className="rounded-3xl border border-slate-200 dark:border-white/[0.08] bg-white p-6 shadow-sm dark:bg-zinc-900"><h2 className="mb-4 text-sm font-semibold tracking-tight">{title}</h2>{rows.length ? <div className="space-y-3">{rows.map((row) => <div key={row.keys[0]} className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 text-xs"><span className="truncate text-slate-600 dark:text-zinc-400" title={row.keys[0]}>{row.keys[0]}</span><span title="Clicks">{new Intl.NumberFormat().format(row.clicks)} {`↗`}</span><span className="text-slate-400">{new Intl.NumberFormat().format(row.impressions)} {`👁`}</span></div>)}</div> : <p className="text-sm text-slate-400">—</p>}</article>;
}
