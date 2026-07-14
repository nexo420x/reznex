import { createClient } from '@/lib/supabase/server';
import Image from 'next/image';
import {
  Users,
  FolderKanban,
  ShieldCheck,
  Bell,
  Sparkles,
  UserX,
  UserCheck,
  ArrowUpRight,
  Radio,
  Power,
  Droplets,
} from 'lucide-react';

export default async function AdminDashboard() {
  const supabase = await createClient();

  // --- Inițializări sigure (Fallbacks) ---
  let displayName = 'Petru';
  let userCount = 0;
  let projectCount = 0;
  let adminCount = 0;
  let recentUsers: any[] = [];

  // 1. Obținem profilul administratorului curent în siguranță
  try {
    const { data: authData } = await supabase.auth.getUser();
    if (authData?.user) {
      const { data: profile } = await supabase
        .from('profiles')
        .select('username')
        .eq('id', authData.user.id)
        .single();

      if (profile?.username) {
        displayName = profile.username;
      }
    }
  } catch (err) {
    console.error('Eroare la preluarea profilului admin:', err);
  }

  // 2. Extragere statistici reale în paralel, protejate împotriva crash-urilor
  try {
    const [resUsers, resProjects, resAdmins, resRecent] = await Promise.all([
      supabase.from('profiles').select('*', { count: 'exact', head: true }),
      supabase.from('projects').select('*', { count: 'exact', head: true }),
      supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'admin'),
      supabase.from('profiles').select('id, username, role, created_at').order('created_at', { ascending: false }).limit(5)
    ]);

    if (!resUsers.error) userCount = resUsers.count || 0;
    if (!resProjects.error) projectCount = resProjects.count || 0;
    if (!resAdmins.error) adminCount = resAdmins.count || 0;
    if (!resRecent.error) recentUsers = resRecent.data || [];

    if (resUsers.error) console.error("Eroare tabela profiles (count):", resUsers.error);
    if (resProjects.error) console.error("Eroare tabela projects (count):", resProjects.error);
    if (resAdmins.error) console.error("Eroare tabela profiles (admin count):", resAdmins.error);
    if (resRecent.error) console.error("Eroare tabela profiles (recent):", resRecent.error);

  } catch (err) {
    console.error('Eroare critică la încărcarea statisticilor în paralel:', err);
  }

  const stats = [
    { name: 'Utilizatori înscriși', value: userCount, icon: Users, tint: 'text-blue-600', bg: 'bg-blue-50' },
    { name: 'Proiecte active', value: projectCount, icon: FolderKanban, tint: 'text-indigo-600', bg: 'bg-indigo-50' },
    { name: 'Echipa Admin', value: adminCount, icon: ShieldCheck, tint: 'text-emerald-600', bg: 'bg-emerald-50' },
  ];

  const today = new Date().toLocaleDateString('ro-RO', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <div className="space-y-6 md:space-y-8">

      {/* ─── HERO ─── */}
      <div className="rz-card rz-rise relative overflow-hidden rounded-[28px] p-5 sm:p-7 md:rounded-[32px] md:p-10">
        {/* aurora suave în fundal */}
        <div className="pointer-events-none absolute -left-16 -top-24 h-64 w-64 rounded-full bg-indigo-100 blur-[80px] sm:h-72 sm:w-72" />
        <div className="pointer-events-none absolute -bottom-24 -right-10 h-64 w-64 rounded-full bg-violet-100 blur-[90px] sm:h-80 sm:w-80" />

        <div className="relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="relative shrink-0">
              <div className="h-14 w-14 overflow-hidden rounded-2xl ring-4 ring-indigo-50 sm:h-16 sm:w-16 md:h-[4.5rem] md:w-[4.5rem]">
                <Image
                  src="/petru.png"
                  alt={displayName}
                  fill
                  sizes="80px"
                  className="object-cover"
                  priority
                />
              </div>
              <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-emerald-400">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-800" />
              </span>
            </div>

            <div className="space-y-2.5 sm:space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500 sm:text-[11px]">
                <Radio size={11} className="text-emerald-500" />
                <span className="rz-font-mono">{today}</span>
              </div>

              <h1 className="rz-font-display text-3xl font-bold leading-[1.05] tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
                Salut, <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">{displayName}</span>
              </h1>

              <p className="rz-font-body max-w-md text-xs font-medium text-slate-500 sm:text-sm">
                Panoul central Reznex rulează stabil — date sincronizate live din Supabase.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <button className="relative rounded-xl border border-slate-200 bg-white p-2.5 text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-800">
              <Bell size={17} />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-rose-500" />
            </button>
          </div>
        </div>
      </div>

      {/* ─── GRID STATISTICI ─── */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
        {stats.map((stat, idx) => (
          <div
            key={stat.name}
            className="rz-card rz-rise group relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-6"
            style={{ animationDelay: `${idx * 90}ms` }}
          >
            <div className="flex items-center justify-between">
              <div className="space-y-1.5">
                <p className="rz-font-body text-[11px] font-semibold uppercase tracking-wider text-slate-400">{stat.name}</p>
                <p className="rz-font-mono text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                  {stat.value}
                </p>
              </div>
              <div className={`rounded-xl p-3 ${stat.bg} ${stat.tint} transition-transform duration-300 group-hover:scale-110`}>
                <stat.icon size={22} strokeWidth={2} />
              </div>
            </div>
            <div className="mt-4 flex w-max items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-600">
              <ArrowUpRight size={13} />
              <span>Live Sync activ</span>
            </div>
          </div>
        ))}
      </div>

      {/* ─── SECȚIUNEA PRINCIPALĂ ─── */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6">

        {/* UTILIZATORI RECENȚI */}
        <div className="rz-card rz-rise overflow-hidden rounded-2xl lg:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 p-5 sm:p-6">
            <div>
              <h2 className="rz-font-display text-base font-semibold text-slate-900 sm:text-lg">Utilizatori Recenți</h2>
              <p className="rz-font-body mt-0.5 text-xs text-slate-500">Ultimele conturi create pe platformă</p>
            </div>
            <a href="/admin/users" className="rz-font-body rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600 transition-colors hover:bg-indigo-100">
              Vezi toți
            </a>
          </div>

          {recentUsers.length === 0 ? (
            <div className="rz-font-body p-10 text-center text-sm font-medium text-slate-400 sm:p-12">
              Nu s-au găsit înregistrări sau conexiunea la tabelul de profiluri este inactivă.
            </div>
          ) : (
            <>
              {/* Mobil: listă tip card */}
              <div className="divide-y divide-slate-100 sm:hidden">
                {recentUsers.map((u) => (
                  <div key={u.id} className="flex items-center justify-between gap-3 p-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-100 to-violet-50 rz-font-display text-xs font-bold text-indigo-600">
                        {u.username?.[0]?.toUpperCase() || 'U'}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-slate-800">{u.username || 'Utilizator anonim'}</p>
                        <p className="rz-font-mono text-[11px] text-slate-400">
                          {u.created_at ? new Date(u.created_at).toLocaleDateString('ro-RO', { day: 'numeric', month: 'short', year: 'numeric' }) : 'N/A'}
                        </p>
                      </div>
                    </div>
                    <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                      u.role === 'admin'
                        ? 'bg-violet-50 text-violet-700'
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {u.role || 'user'}
                    </span>
                  </div>
                ))}
              </div>

              {/* Desktop: tabel complet */}
              <div className="hidden overflow-x-auto sm:block">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="rz-font-body border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      <th className="py-3 px-6">Username</th>
                      <th className="py-3 px-6">Rol</th>
                      <th className="py-3 px-6">Dată Înscriere</th>
                      <th className="py-3 px-6 text-right">Acțiuni</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 rz-font-body text-sm text-slate-700">
                    {recentUsers.map((u) => (
                      <tr key={u.id} className="group transition-colors hover:bg-slate-50/60">
                        <td className="flex items-center gap-3 py-4 px-6 font-medium text-slate-900">
                          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-100 to-violet-50 rz-font-display text-xs font-bold text-indigo-600">
                            {u.username?.[0]?.toUpperCase() || 'U'}
                          </div>
                          {u.username || 'Utilizator anonim'}
                        </td>
                        <td className="py-4 px-6">
                          <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            u.role === 'admin'
                              ? 'bg-violet-50 text-violet-700'
                              : 'bg-slate-100 text-slate-600'
                          }`}>
                            {u.role || 'user'}
                          </span>
                        </td>
                        <td className="rz-font-mono py-4 px-6 text-xs text-slate-400">
                          {u.created_at ? new Date(u.created_at).toLocaleDateString('ro-RO', { day: 'numeric', month: 'short', year: 'numeric' }) : 'N/A'}
                        </td>
                        <td className="space-x-1 py-4 px-6 text-right opacity-0 transition-opacity group-hover:opacity-100">
                          <button title="Schimbă rol" className="rounded-lg p-1.5 text-slate-400 transition-all hover:bg-indigo-50 hover:text-indigo-600">
                            <UserCheck size={16} />
                          </button>
                          <button title="Restricționează" className="rounded-lg p-1.5 text-slate-400 transition-all hover:bg-rose-50 hover:text-rose-600">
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

        {/* ACȚIUNI RAPIDE */}
        <div className="rz-rise space-y-5" style={{ animationDelay: '120ms' }}>
          <div className="rz-card space-y-4 rounded-2xl p-5 sm:p-6">
            <div>
              <h2 className="rz-font-display text-base font-semibold text-slate-900 sm:text-lg">Quick Actions Hub</h2>
              <p className="rz-font-body mt-0.5 text-xs text-slate-500">Control global instant</p>
            </div>

            <div className="space-y-3 pt-1">
              <button className="group flex w-full items-center justify-between rounded-xl border border-slate-100 p-3 text-left transition-all hover:border-indigo-100 hover:bg-indigo-50/40">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
                    <Sparkles size={17} />
                  </div>
                  <div>
                    <p className="rz-font-body text-sm font-semibold text-slate-800">Anunț Global</p>
                    <p className="rz-font-body text-xs text-slate-500">Trimite notificare la toți userii</p>
                  </div>
                </div>
              </button>

              <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-white p-2 text-slate-500 ring-1 ring-slate-100">
                    <Power size={17} />
                  </div>
                  <div>
                    <p className="rz-font-body text-sm font-semibold text-slate-800">Mod Mentenanță</p>
                    <p className="rz-font-body text-xs text-slate-500">Oprește accesul public</p>
                  </div>
                </div>
                <label className="relative inline-flex shrink-0 cursor-pointer items-center">
                  <input type="checkbox" className="peer sr-only" />
                  <div className="peer h-6 w-11 rounded-full bg-slate-200 transition-colors after:absolute after:top-[2px] after:left-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-slate-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-indigo-600 peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none" />
                </label>
              </div>
            </div>
          </div>

          {/* MONITORING STATUS */}
          <div className="rz-card relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950 p-5 text-white sm:p-6">
            <div className="pointer-events-none absolute -bottom-6 -right-6 rotate-12 text-white/[0.07]">
              <Droplets size={130} />
            </div>
            <h3 className="rz-font-body text-xs font-semibold uppercase tracking-wider text-slate-400">Infrastructură</h3>
            <p className="rz-font-display mt-2 text-xl font-semibold sm:text-2xl">Sistem Securizat</p>
            <div className="mt-5 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
              <div className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-emerald-400" />
              <p className="rz-font-body text-xs font-medium text-slate-300">Baza de date funcționează optim pe Supabase.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}