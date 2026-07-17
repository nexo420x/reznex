'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase'; // Clientul de browser
import Image from 'next/image';
import MaintenanceControls from '@/src/components/MaintenanceControls'; 
import {
  Users,
  FolderKanban,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserCheck,
  ArrowUpRight,
  Radio,
  Droplets,
  Calendar,
} from 'lucide-react';

export default function AdminDashboard() {
  const supabase = createClient();
  
  const [displayName, setDisplayName] = useState('Petru');
  const [userCount, setUserCount] = useState(0);
  const [projectCount, setProjectCount] = useState(0);
  const [adminCount, setAdminCount] = useState(0);
  const [recentUsers, setRecentUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const today = new Date().toLocaleDateString('ro-RO', { weekday: 'long', day: 'numeric', month: 'long' });

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const { data: authData } = await supabase.auth.getUser();
        if (authData?.user) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('username')
            .eq('id', authData.user.id)
            .single();
          if (profile?.username) setDisplayName(profile.username);
        }

        const [resUsers, resProjects, resAdmins, resRecent] = await Promise.all([
          supabase.from('profiles').select('*', { count: 'exact', head: true }),
          supabase.from('projects').select('*', { count: 'exact', head: true }),
          supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'admin'),
          supabase.from('profiles').select('id, username, email, role, created_at').order('created_at', { ascending: false }).limit(5)
        ]);

        if (!resUsers.error) setUserCount(resUsers.count || 0);
        if (!resProjects.error) setProjectCount(resProjects.count || 0);
        if (!resAdmins.error) setAdminCount(resAdmins.count || 0);
        if (!resRecent.error) setRecentUsers(resRecent.data || []);

      } catch (err) {
        console.error('Eroare la încărcarea datelor dashboard:', err);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, [supabase]);

  const handleToggleRole = async (userId: string, currentRole: string, username: string) => {
    const nextRole = currentRole === 'admin' ? 'user' : 'admin';
    if (!confirm(`Schimbi rolul lui "${username}" în ${nextRole.toUpperCase()}?`)) return;

    try {
      const { error } = await supabase.from('profiles').update({ role: nextRole }).eq('id', userId);
      if (error) throw error;

      setRecentUsers(recentUsers.map(u => u.id === userId ? { ...u, role: nextRole } : u));
      setAdminCount(prev => nextRole === 'admin' ? prev + 1 : prev - 1);

      await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'user_role_change',
          description: `Direct din Dashboard: Rol modificat pentru "${username}" în "${nextRole}".`
        }),
      });
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleDeleteUser = async (userId: string, username: string) => {
    if (!confirm(`Ștergi definitiv profilul lui "${username}"?`)) return;

    try {
      const { error } = await supabase.from('profiles').delete().eq('id', userId);
      if (error) throw error;

      setRecentUsers(recentUsers.filter(u => u.id !== userId));
      setUserCount(prev => prev - 1);

      await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'user_delete',
          description: `Direct din Dashboard: Adminul a eliminat contul utilizatorului: "${username}".`
        }),
      });
    } catch (err: any) {
      alert(err.message);
    }
  };

  // Toate cardurile sunt acum uniformizate pe fundal alb curat
  const stats = [
    { name: 'Utilizatori înscriși', value: userCount, icon: Users, tint: 'text-slate-900', bg: 'bg-slate-100' },
    { name: 'Proiecte active', value: projectCount, icon: FolderKanban, tint: 'text-slate-700', bg: 'bg-slate-50' },
    { name: 'Echipa Admin', value: adminCount, icon: ShieldCheck, tint: 'text-slate-700', bg: 'bg-slate-50' },
  ];

  return (
    <div className="space-y-6 md:space-y-8">
      {/* ─── HEADER PREMIUM UNIFORMIZAT ─── */}
      <div className="rz-card rz-rise relative overflow-hidden rounded-[24px] p-6 sm:p-8 bg-white border border-slate-100 shadow-sm">
        <div className="pointer-events-none absolute -left-16 -top-24 h-64 w-64 rounded-full bg-slate-50 blur-[80px]" />
        
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="relative shrink-0">
              <div className="h-14 w-14 overflow-hidden rounded-xl ring-4 ring-slate-50 sm:h-16 sm:w-16">
                <Image
                  src="/petru.png"
                  alt={displayName}
                  fill
                  sizes="64px"
                  className="object-cover"
                  priority
                />
              </div>
              <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-emerald-500" />
            </div>

            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                <Radio size={11} className="text-emerald-500 animate-pulse" />
                <span>{today}</span>
              </div>
              <h1 className="rz-font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Salut, <span className="bg-gradient-to-r from-slate-950 to-slate-700 bg-clip-text text-transparent">{displayName}</span>
              </h1>
              <p className="rz-font-body text-xs font-medium text-slate-500 sm:text-sm">
                Panoul central Reznex rulează optim. Date corelate live din Supabase.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ─── GRID STATISTICI SOLID/PREMIUM REZOLVAT ─── */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="rz-card rz-rise group relative overflow-hidden rounded-2xl p-5 bg-white border border-slate-100 shadow-sm transition-all duration-200 hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="rz-font-body text-[10px] font-semibold uppercase tracking-wider text-slate-400">{stat.name}</p>
                <p className="rz-font-mono text-3xl font-bold tracking-tight text-slate-900">
                  {loading ? '...' : stat.value}
                </p>
              </div>
              <div className={`rounded-xl p-2.5 ${stat.bg} ${stat.tint}`}>
                <stat.icon size={20} />
              </div>
            </div>
            <div className="mt-4 flex w-max items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-medium border border-transparent bg-emerald-50 text-emerald-700">
              <ArrowUpRight size={11} />
              <span>Live Sync activ</span>
            </div>
          </div>
        ))}
      </div>

      {/* ─── SECTIUNEA PRINCIPALA MOTOARE ─── */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6">
        
        {/* TABEL UTILIZATORI RECENȚI */}
        <div className="rz-card rz-rise overflow-hidden rounded-2xl bg-white border border-slate-100 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 p-5 sm:p-6">
            <div>
              <h2 className="rz-font-display text-base font-semibold text-slate-900">Membri Noi Înscriși</h2>
              <p className="rz-font-body mt-0.5 text-xs text-slate-500">Ultimele acțiuni și conturi globale</p>
            </div>
            <a href="/admin/users" className="rz-font-body rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50">
              Vezi toți
            </a>
          </div>

          {loading ? (
            <div className="p-12 text-center text-sm text-slate-400 animate-pulse">Se încarcă datele recente...</div>
          ) : recentUsers.length === 0 ? (
            <div className="p-12 text-center text-sm text-slate-400">Nu sunt utilizatori înregistrați.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/70 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    <th className="py-3.5 px-6">Utilizator</th>
                    <th className="py-3.5 px-6">Dată Înscriere</th>
                    <th className="py-3.5 px-6">Rol</th>
                    <th className="py-3.5 px-6 text-right">Acțiuni</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                  {recentUsers.map((u) => (
                    <tr key={u.id} className="transition-colors hover:bg-slate-50/30">
                      <td className="py-4 px-6 whitespace-nowrap">
                        <div className="font-semibold text-slate-900">{u.username || 'Maker Anonim'}</div>
                        <div className="text-[11px] text-slate-400">{u.email || '-'}</div>
                      </td>
                      <td className="py-4 px-6 text-slate-500 whitespace-nowrap">
                        <div className="flex items-center gap-1.5 text-xs">
                          <Calendar size={13} className="text-slate-400" />
                          <span>
                            {new Date(u.created_at).toLocaleDateString('ro-RO', { day: '2-digit', month: 'short' })}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-6 whitespace-nowrap">
                        {u.role === 'admin' ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-2 py-0.5 text-[10px] font-semibold text-white">
                            Admin
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                            User
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-6 text-right whitespace-nowrap text-xs font-medium">
                        <div className="flex items-center justify-end gap-1.5">
                          <button 
                            onClick={() => handleToggleRole(u.id, u.role, u.username)}
                            title="Schimbă rol" 
                            className="rounded-lg p-1.5 border border-slate-100 text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                          >
                            <UserCheck size={14} />
                          </button>
                          <button 
                            onClick={() => handleDeleteUser(u.id, u.username)}
                            title="Șterge definitiv" 
                            className="rounded-lg p-1.5 border border-rose-100 text-rose-600 hover:bg-rose-50 transition-colors"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* CONTROALE RAPIDE ȘI INFRASTRUCTURĂ */}
        <div className="space-y-5">
          <div className="rz-card space-y-4 rounded-2xl p-5 sm:p-6 bg-white border border-slate-100 shadow-sm">
            <div>
              <h2 className="rz-font-display text-base font-semibold text-slate-900">Quick Actions Hub</h2>
              <p className="rz-font-body mt-0.5 text-xs text-slate-500">Control global instant</p>
            </div>

            <div className="space-y-3 pt-1">
              <button 
                onClick={() => alert('Modulul de anunțuri globale va fi disponibil în următorul update.')}
                className="group flex w-full items-center justify-between rounded-xl border border-slate-100 p-3 text-left transition-all hover:bg-slate-50"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-slate-900 p-2 text-white">
                    <Sparkles size={15} />
                  </div>
                  <div>
                    <p className="rz-font-body text-xs font-semibold text-slate-800">Anunț Global</p>
                    <p className="rz-font-body text-[11px] text-slate-500">Notifică toți makerii de pe site</p>
                  </div>
                </div>
              </button>

              <MaintenanceControls />
            </div>
          </div>

          {/* INFRASTRUCTURĂ */}
          <div className="rz-card relative overflow-hidden rounded-2xl bg-slate-900 p-5 text-white sm:p-6 shadow-md shadow-slate-900/10">
            <div className="pointer-events-none absolute -bottom-6 -right-6 rotate-12 text-white/[0.04]">
              <Droplets size={120} />
            </div>
            <h3 className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Infrastructură</h3>
            <p className="rz-font-display mt-1 text-lg font-bold">Sistem Securizat</p>
            <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 p-2.5">
              <div className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-emerald-400" />
              <p className="rz-font-body text-[11px] font-medium text-slate-300">Baza de date funcționează optim pe Supabase.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}