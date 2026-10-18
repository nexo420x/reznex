'use client';

import { useMemo, useState } from 'react';
import { Search, FolderKanban, Calendar } from 'lucide-react';
import { useLocale } from '@/context/LocaleContext';

type ProjectRecord = Record<string, any>;

function pickTitle(p: ProjectRecord) {
  return p.title || p.name || p.nume || `Proiect #${String(p.id).slice(0, 8)}`;
}

function pickDescription(p: ProjectRecord) {
  return p.description || p.descriere || null;
}

function pickStatus(p: ProjectRecord) {
  return p.status || p.stare || null;
}

function pickDate(p: ProjectRecord) {
  return p.created_at || p.updated_at || null;
}

export default function ProjectsExplorer({ projects }: { projects: ProjectRecord[] }) {
  const { locale } = useLocale();
  const en = locale === 'en';
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (!query.trim()) return projects;
    const q = query.toLowerCase();
    return projects.filter((p) => {
      const title = pickTitle(p).toLowerCase();
      const status = (pickStatus(p) || '').toLowerCase();
      return title.includes(q) || status.includes(q);
    });
  }, [projects, query]);

  return (
    <div className="rz-card rz-rise overflow-hidden rounded-2xl">
      <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 dark:border-white/10">
        <div>
          <h2 className="rz-font-display text-base font-semibold text-slate-900 sm:text-lg dark:text-zinc-100">{en ? 'All projects' : 'Toate proiectele'}</h2>
          <p className="rz-font-body mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
            {en ? `${filtered.length} of ${projects.length} projects shown` : `${filtered.length} din ${projects.length} proiecte afișate`}
          </p>
        </div>
        <div className="relative sm:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={en ? 'Search projects or status...' : 'Caută proiecte sau status...'}
            className="rz-font-body w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-slate-800 placeholder:text-slate-400 transition-all focus:border-indigo-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200 dark:placeholder:text-zinc-400 dark:focus:bg-zinc-900 dark:focus:border-indigo-400/25 "
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rz-font-body p-10 text-center text-sm font-medium text-slate-400 sm:p-12">
          {en ? 'No projects match your search.' : 'Niciun proiect nu corespunde căutării.'}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 sm:p-6 xl:grid-cols-3">
          {filtered.map((p, idx) => {
            const title = pickTitle(p);
            const description = pickDescription(p);
            const status = pickStatus(p);
            const date = pickDate(p);
            return (
              <div
                key={p.id ?? idx}
                className="group flex flex-col gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-4 transition-all hover:border-indigo-100 hover:bg-white hover:shadow-sm dark:border-white/10 dark:bg-zinc-900/60 dark:hover:bg-zinc-900 dark:hover:border-indigo-400/25 "
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600 dark:bg-indigo-950/30 dark:text-indigo-300 ">
                      <FolderKanban size={16} />
                    </div>
                    <p className="rz-font-body text-sm font-semibold text-slate-800 line-clamp-1 dark:text-zinc-200">{title}</p>
                  </div>
                  {status && (
                    <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-300 ">
                      {status}
                    </span>
                  )}
                </div>

                {description && (
                  <p className="rz-font-body line-clamp-2 text-xs text-slate-500 dark:text-zinc-400">{description}</p>
                )}

                {date && (
                  <div className="mt-auto flex items-center gap-1.5 rz-font-mono text-[11px] text-slate-400">
                    <Calendar size={12} />
                    {new Date(date).toLocaleDateString(en ? 'en-GB' : 'ro-RO', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
