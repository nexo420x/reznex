'use client';

import { useMemo, useState } from 'react';
import { Search, UserCheck, UserX, ShieldCheck } from 'lucide-react';
import { useLocale } from '@/context/LocaleContext';

type Profile = {
  id: string;
  username: string | null;
  role: string | null;
  created_at: string | null;
};

export default function UsersExplorer({ users }: { users: Profile[] }) {
  const { locale } = useLocale();
  const en = locale === 'en';
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (!query.trim()) return users;
    const q = query.toLowerCase();
    return users.filter((u) =>
      (u.username || (en ? 'anonymous user' : 'utilizator anonim')).toLowerCase().includes(q) ||
      (u.role || 'user').toLowerCase().includes(q)
    );
  }, [users, query, en]);

  return (
    <div className="rz-card rz-rise overflow-hidden rounded-2xl">
      <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 dark:border-white/10">
        <div>
          <h2 className="rz-font-display text-base font-semibold text-slate-900 sm:text-lg dark:text-zinc-100">{en ? 'All users' : 'Toți utilizatorii'}</h2>
          <p className="rz-font-body mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
            {en ? `${filtered.length} of ${users.length} accounts shown` : `${filtered.length} din ${users.length} conturi afișate`}
          </p>
        </div>
        <div className="relative sm:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={en ? 'Search by name or role...' : 'Caută după nume sau rol...'}
            className="rz-font-body w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-slate-800 placeholder:text-slate-400 transition-all focus:border-indigo-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200 dark:placeholder:text-zinc-400 dark:focus:bg-zinc-900 dark:focus:border-indigo-400/25 "
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rz-font-body p-10 text-center text-sm font-medium text-slate-400 sm:p-12">
          {en ? 'No users match your search.' : 'Niciun utilizator nu corespunde căutării.'}
        </div>
      ) : (
        <>
          {/* Mobil: carduri */}
          <div className="divide-y divide-slate-100 sm:hidden dark:divide-white/10">
            {filtered.map((u) => (
              <div key={u.id} className="flex items-center justify-between gap-3 p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-100 to-violet-50 rz-font-display text-xs font-bold text-indigo-600 dark:text-indigo-300 ">
                    {u.username?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-800 dark:text-zinc-200">{u.username || (en ? 'Anonymous user' : 'Utilizator anonim')}</p>
                    <p className="rz-font-mono text-[11px] text-slate-400">
                      {u.created_at ? new Date(u.created_at).toLocaleDateString(en ? 'en-GB' : 'ro-RO', { day: 'numeric', month: 'short', year: 'numeric' }) : 'N/A'}
                    </p>
                  </div>
                </div>
                <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                  u.role === 'admin' ? 'bg-violet-50 text-violet-700 dark:bg-violet-950/30 dark:text-violet-300 ' : 'bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-400 '
                }`}>
                  {u.role || 'user'}
                </span>
              </div>
            ))}
          </div>

          {/* Desktop: tabel */}
          <div className="hidden overflow-x-auto sm:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="rz-font-body border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:border-white/10 dark:bg-zinc-900/70">
                  <th className="py-3 px-6">Username</th>
                  <th className="py-3 px-6">{en ? 'Role' : 'Rol'}</th>
                  <th className="py-3 px-6">{en ? 'Joined' : 'Dată înscriere'}</th>
                  <th className="py-3 px-6 text-right">{en ? 'Actions' : 'Acțiuni'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 rz-font-body text-sm text-slate-700 dark:divide-white/10 dark:text-zinc-200">
                {filtered.map((u) => (
                  <tr key={u.id} className="group transition-colors hover:bg-slate-50/60 dark:hover:bg-zinc-900/60">
                    <td className="flex items-center gap-3 py-4 px-6 font-medium text-slate-900 dark:text-zinc-100">
                      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-100 to-violet-50 rz-font-display text-xs font-bold text-indigo-600 dark:text-indigo-300 ">
                        {u.username?.[0]?.toUpperCase() || 'U'}
                      </div>
                      {u.username || (en ? 'Anonymous user' : 'Utilizator anonim')}
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        u.role === 'admin' ? 'bg-violet-50 text-violet-700 dark:bg-violet-950/30 dark:text-violet-300 ' : 'bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-400 '
                      }`}>
                        {u.role === 'admin' && <ShieldCheck size={11} />}
                        {u.role || 'user'}
                      </span>
                    </td>
                    <td className="rz-font-mono py-4 px-6 text-xs text-slate-400">
                      {u.created_at ? new Date(u.created_at).toLocaleDateString(en ? 'en-GB' : 'ro-RO', { day: 'numeric', month: 'short', year: 'numeric' }) : 'N/A'}
                    </td>
                    <td className="space-x-1 py-4 px-6 text-right opacity-0 transition-opacity group-hover:opacity-100">
                      <button title={en ? 'Change role' : 'Schimbă rol'} className="rounded-lg p-1.5 text-slate-400 transition-all hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-indigo-950/30 dark:hover:text-indigo-300 ">
                        <UserCheck size={16} />
                      </button>
                      <button title={en ? 'Restrict account' : 'Restricționează'} className="rounded-lg p-1.5 text-slate-400 transition-all hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/30 dark:hover:text-rose-300 ">
                        <UserX size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
