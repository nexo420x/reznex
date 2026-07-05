import { createClient } from '@/lib/supabase/server';
import Image from 'next/image';
import {
  Users,
  FolderKanban,
  ShieldCheck,
  Search,
  Bell,
  Sparkles,
  UserX,
  UserCheck,
  ArrowUpRight,
  Radio,
  Command,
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

    // Logăm erorile în consolă doar pentru monitorizare (nu blochează pagina)
    if (resUsers.error) console.error("Eroare tabela profiles (count):", resUsers.error);
    if (resProjects.error) console.error("Eroare tabela projects (count):", resProjects.error);
    if (resAdmins.error) console.error("Eroare tabela profiles (admin count):", resAdmins.error);
    if (resRecent.error) console.error("Eroare tabela profiles (recent):", resRecent.error);

  } catch (err) {
    console.error('Eroare critică la încărcarea statisticilor în paralel:', err);
  }

  const stats = [
    { name: 'Utilizatori înscriși', value: userCount, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', ring: 'ring-blue-100' },
    { name: 'Proiecte active', value: projectCount, icon: FolderKanban, color: 'text-indigo-600', bg: 'bg-indigo-50', ring: 'ring-indigo-100' },
    { name: 'Echipa Admin', value: adminCount, icon: ShieldCheck, color: 'text-emerald-600', bg: 'bg-emerald-50', ring: 'ring-emerald-100' },
  ];

  const today = new Date().toLocaleDateString('ro-RO', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <div className="max-w-[1600px] mx-auto space-y-8 p-2 md:p-6">

      {/* ─── LOCAL KEYFRAMES (glow / shimmer / entrance) ─── */}
      <style>{`
        @keyframes reznex-shimmer {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
        .reznex-shimmer-text {
          background-image: linear-gradient(110deg, #eef2ff 25%, #a5b4fc 40%, #f0abfc 50%, #a5b4fc 60%, #eef2ff 75%);
          background-size: 220% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: reznex-shimmer 5s linear infinite;
        }
        @keyframes reznex-pulse {
          0%, 100% { opacity: 0.45; transform: scale(1); }
          50% { opacity: 0.9; transform: scale(1.08); }
        }
        .reznex-glow-a { animation: reznex-pulse 7s ease-in-out infinite; }
        .reznex-glow-b { animation: reznex-pulse 8s ease-in-out infinite 1.8s; }
        @keyframes reznex-rise {
          0% { opacity: 0; transform: translateY(14px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .reznex-rise { animation: reznex-rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) both; }
        @keyframes reznex-avatar-glow {
          0%, 100% { box-shadow: 0 0 0 4px rgba(99,102,241,0.25), 0 0 24px 6px rgba(168,85,247,0.25); }
          50% { box-shadow: 0 0 0 4px rgba(99,102,241,0.4), 0 0 34px 10px rgba(168,85,247,0.4); }
        }
        .reznex-avatar-glow { animation: reznex-avatar-glow 4s ease-in-out infinite; }
      `}</style>

      {/* ─── HERO: PANOU DE BUN VENIT (glass dark, nu dark mode global) ─── */}
      <div className="relative overflow-hidden rounded-3xl bg-[radial-gradient(ellipse_at_top_left,_#211f52_0%,_#0b0f24_65%)] p-6 md:p-10 shadow-xl shadow-indigo-950/10 ring-1 ring-black/5">

        {/* grid overlay subtil */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
            backgroundSize: '34px 34px',
          }}
        />

        {/* orb-uri de glow */}
        <div className="reznex-glow-a pointer-events-none absolute -top-28 -left-16 h-72 w-72 rounded-full bg-indigo-500/40 blur-[90px]" />
        <div className="reznex-glow-b pointer-events-none absolute -bottom-32 -right-10 h-80 w-80 rounded-full bg-fuchsia-500/30 blur-[100px]" />

        <div className="relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="reznex-rise flex items-center gap-5">
            {/* Poza de profil */}
            <div className="reznex-avatar-glow relative h-16 w-16 shrink-0 overflow-hidden rounded-full ring-2 ring-white/10 md:h-20 md:w-20">
              <Image
                src="/petru.png"
                alt={displayName}
                fill
                sizes="80px"
                className="object-cover"
                priority
              />
            </div>
            <span className="absolute left-[3.1rem] top-[3.1rem] h-3.5 w-3.5 rounded-full border-2 border-[#0b0f24] bg-emerald-400 md:left-[4.1rem] md:top-[4.1rem]" />

            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-indigo-200 backdrop-blur-sm">
                <Radio size={12} className="text-emerald-400" />
                Panou de control · {today}
              </div>

              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
                <span className="reznex-shimmer-text">Hello, {displayName}!</span>{' '}
                <span className="inline-block">✨</span>
              </h1>

              <p className="max-w-md text-sm font-medium text-slate-400">
                Sistemul central de control Reznex este optimizat și securizat.
              </p>
            </div>
          </div>

          {/* Top Bar Actions — integrate în hero, stil glass */}
          <div className="reznex-rise flex items-center gap-3" style={{ animationDelay: '150ms' }}>
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="text"
                placeholder="Caută în baza de date..."
                className="w-64 rounded-xl border border-white/10 bg-white/5 py-2 pl-9 pr-16 text-sm text-slate-100 placeholder:text-slate-500 backdrop-blur-sm transition-all focus:border-indigo-400/50 focus:outline-none focus:ring-2 focus:ring-indigo-400/20"
              />
              <span className="absolute right-2.5 top-1.5 flex items-center gap-0.5 rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">
                <Command size={10} /> K
              </span>
            </div>
            <button className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-slate-400 backdrop-blur-sm transition-colors hover:bg-white/10 hover:text-white">
              <Bell size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* ─── GRID STATISTICI ─── */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {stats.map((stat, idx) => (
          <div
            key={stat.name}
            className="reznex-rise group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-gray-200/60"
            style={{ animationDelay: `${idx * 90}ms` }}
          >
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">{stat.name}</p>
                <p className="text-4xl font-bold tracking-tight text-gray-900 transition-transform origin-left group-hover:scale-[1.03]">
                  {stat.value}
                </p>
              </div>
              <div className={`rounded-2xl p-4 ${stat.bg} ${stat.color} ring-4 ${stat.ring} transition-transform duration-300 group-hover:scale-110`}>
                <stat.icon size={26} strokeWidth={2} />
              </div>
            </div>
            <div className="mt-4 flex w-max items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-600">
              <ArrowUpRight size={14} />
              <span>Live Sync activ</span>
            </div>
          </div>
        ))}
      </div>

      {/* ─── SECȚIUNEA PRINCIPALĂ (TABEL + ACȚIUNI RAPIDE) ─── */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

        {/* TABEL UTILIZATORI RECENTI (2/3 din ecran) */}
        <div className="reznex-rise lg:col-span-2 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-50 p-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Utilizatori Recenți</h2>
              <p className="mt-0.5 text-xs text-gray-400">Ultimele conturi create pe platformă</p>
            </div>
            <button className="rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600 transition-colors hover:bg-indigo-100/70 hover:text-indigo-700">
              Vezi toți
            </button>
          </div>

          <div className="overflow-x-auto">
            {recentUsers.length === 0 ? (
              <div className="p-12 text-center text-sm text-gray-400 font-medium">
                Nu s-au găsit înregistrări sau conexiunea la tabelul de profiluri este inactivă.
              </div>
            ) : (
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/70 text-xs font-semibold uppercase tracking-wider text-gray-400">
                    <th className="py-3 px-6">Username</th>
                    <th className="py-3 px-6">Rol</th>
                    <th className="py-3 px-6">Dată Înscriere</th>
                    <th className="py-3 px-6 text-right">Acțiuni</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 text-sm text-gray-700">
                  {recentUsers.map((u) => (
                    <tr key={u.id} className="group transition-colors hover:bg-gray-50/60">
                      <td className="flex items-center gap-3 py-4 px-6 font-medium text-gray-900">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-indigo-100 to-violet-50 text-xs font-bold text-indigo-600 ring-1 ring-indigo-100">
                          {u.username?.[0]?.toUpperCase() || 'U'}
                        </div>
                        {u.username || 'Utilizator anonim'}
                      </td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          u.role === 'admin'
                            ? 'border border-purple-100 bg-purple-50 text-purple-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}>
                          {u.role || 'user'}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-xs text-gray-400">
                        {u.created_at ? new Date(u.created_at).toLocaleDateString('ro-RO', { day: 'numeric', month: 'short', year: 'numeric' }) : 'N/A'}
                      </td>
                      <td className="space-x-1 py-4 px-6 text-right opacity-0 transition-opacity group-hover:opacity-100">
                        <button title="Schimbă rol" className="rounded-lg p-1.5 text-gray-400 transition-all hover:bg-indigo-50 hover:text-indigo-600">
                          <UserCheck size={16} />
                        </button>
                        <button title="Restricționează" className="rounded-lg p-1.5 text-gray-400 transition-all hover:bg-rose-50 hover:text-rose-600">
                          <UserX size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* ACȚIUNI RAPIDE HUB (1/3 din ecran) */}
        <div className="reznex-rise space-y-6" style={{ animationDelay: '120ms' }}>
          <div className="space-y-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Quick Actions Hub</h2>
              <p className="mt-0.5 text-xs text-gray-400">Control global instant</p>
            </div>

            <div className="space-y-3 pt-2">
              <button className="group flex w-full items-center justify-between rounded-xl border border-gray-100 p-3 text-left transition-all hover:border-indigo-100 hover:bg-indigo-50/30">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
                    <Sparkles size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Anunț Global</p>
                    <p className="text-xs text-gray-400">Trimite notificare la toți userii</p>
                  </div>
                </div>
              </button>

              <div className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50 p-4">
                <div>
                  <p className="text-sm font-semibold text-gray-800">Mod Mentenanță</p>
                  <p className="text-xs text-gray-400">Oprește accesul public</p>
                </div>
                <label className="relative inline-flex cursor-pointer items-center">
                  <input type="checkbox" className="peer sr-only" />
                  <div className="peer h-6 w-11 rounded-full bg-gray-200 transition-colors after:absolute after:top-[2px] after:left-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-indigo-600 peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none" />
                </label>
              </div>
            </div>
          </div>

          {/* MONITORING STATUS CARD */}
          <div className="relative overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_at_top_right,_#1f1c46_0%,_#0b0f24_70%)] p-6 text-white shadow-sm">
            <div className="pointer-events-none absolute -bottom-6 -right-6 rotate-12 text-white/[0.06]">
              <ShieldCheck size={140} />
            </div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Infrastructură</h3>
            <p className="mt-2 text-2xl font-bold">Sistem Securizat</p>
            <div className="mt-6 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
              <div className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <p className="text-xs font-medium text-slate-300">Baza de date funcționează optim pe Supabase.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}