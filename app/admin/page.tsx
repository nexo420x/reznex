'use client';

import { useEffect, useState, useMemo } from 'react';
import { createClient } from '@/lib/supabase';
import Image from 'next/image';
import MaintenanceControls from '@/src/components/MaintenanceControls'; 
import { useLocale } from '@/context/LocaleContext';
import {
  Users,
  FolderKanban,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserCheck,
  ArrowUpRight,
  Radio,
  Calendar,
  Zap,
  Globe,
  Laptop,
} from 'lucide-react';

export default function AdminDashboard() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === 'en' ? en : ro;
  // Optimizat: instanța Supabase creată cu useMemo
  const supabase = useMemo(() => createClient(), []);
  
  const [displayName, setDisplayName] = useState('petru');
  const [userCount, setUserCount] = useState(0);
  const [projectCount, setProjectCount] = useState(0);
  const [adminCount, setAdminCount] = useState(0);
  const [recentUsers, setRecentUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const today = new Date().toLocaleDateString(locale === 'en' ? 'en-GB' : 'ro-RO', { weekday: 'long', day: 'numeric', month: 'long' });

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
    if (!confirm(tr(`Schimbi rolul lui "${username}" în ${nextRole.toUpperCase()}?`, `Change ${username}'s role to ${nextRole.toUpperCase()}?`))) return;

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
          description: tr(`Direct din Dashboard: Rol modificat pentru "${username}" în "${nextRole}".`, `From the dashboard: changed ${username}'s role to "${nextRole}".`)
        }),
      });
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleDeleteUser = async (userId: string, username: string) => {
    if (!confirm(tr(`Ștergi definitiv profilul lui "${username}"?`, `Permanently delete ${username}'s profile?`))) return;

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
          description: tr(`Direct din Dashboard: Adminul a eliminat contul utilizatorului: "${username}".`, `From the dashboard: an admin deleted user "${username}".`)
        }),
      });
    } catch (err: any) {
      alert(err.message);
    }
  };

  const stats = [
    { name: tr('Utilizatori înscriși', 'Registered users'), value: userCount, icon: Users },
    { name: tr('Proiecte active', 'Active projects'), value: projectCount, icon: FolderKanban },
    { name: tr('Echipa Admin', 'Admin team'), value: adminCount, icon: ShieldCheck },
  ];

  return (
    <div className="space-y-6 md:space-y-8 bg-slate-50/50 p-4 sm:p-6 md:p-8 rounded-3xl min-h-screen text-slate-900">
      
      {/* ─── HEADER LIGHT CU ACCENTE LIME ─── */}
      <div className="relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-white border border-slate-200/80 shadow-sm">
        <div className="pointer-events-none absolute -left-10 -top-10 h-64 w-64 rounded-full bg-[#c8f044]/20 blur-[80px]" />
        
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-5">
            
            {/* AVATAR ROTUND CIRCULAR CU INEL LIME */}
            <div className="relative shrink-0">
              <div className="h-16 w-16 sm:h-20 sm:w-20 overflow-hidden rounded-full ring-2 ring-[#c8f044] p-1 bg-gradient-to-tr from-[#c8f044]/30 via-slate-100 to-transparent shadow-[0_0_20px_rgba(200,240,68,0.3)]">
                <div className="relative h-full w-full overflow-hidden rounded-full">
                  <Image
                    src="/petru2.png"
                    alt={displayName}
                    fill
                    sizes="80px"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
              <span className="absolute bottom-1 right-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-[#c8f044] shadow-sm" />
            </div>

            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                <Radio size={12} className="text-[#88ad05] animate-pulse" />
                <span>{today}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
                {tr('Salut,', 'Hello,')} <span className="text-[#7aa200]">{displayName}</span>
              </h1>
              <p className="text-xs sm:text-sm font-semibold text-slate-500">
                {tr('Panoul central Reznex este securizat și conectat la Supabase.', 'The Reznex control panel is secure and connected to Supabase.')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ─── GRID STATISTICI LIGHT CU ACCENTE LIME ─── */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="group relative overflow-hidden rounded-3xl p-6 bg-white border border-slate-200/80 shadow-sm transition-all duration-300 hover:border-[#c8f044] hover:shadow-md hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">{stat.name}</p>
                <p className="text-3xl font-black tracking-tight text-slate-900 font-mono">
                  {loading ? '...' : stat.value}
                </p>
              </div>
              <div className="rounded-2xl p-3 bg-[#c8f044]/20 border border-[#c8f044]/40 text-slate-900 shadow-sm group-hover:scale-105 transition-transform">
                <stat.icon size={22} />
              </div>
            </div>
            <div className="mt-4 flex w-max items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold bg-[#c8f044] text-black">
              <ArrowUpRight size={12} />
              <span>{tr('Sincronizat live', 'Live sync')}</span>
            </div>
          </div>
        ))}
      </div>

      {/* ─── SECTIUNEA PRINCIPALA LIGHT ─── */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6">
        
        {/* TABEL UTILIZATORI RECENȚI */}
        <div className="overflow-hidden rounded-3xl bg-white border border-slate-200/80 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 p-6">
            <div>
              <h2 className="text-base font-black text-slate-900 uppercase tracking-wide">{tr('Membri înscriși recent', 'Recently joined members')}</h2>
              <p className="mt-0.5 text-xs font-semibold text-slate-500">{tr('Control acces și rolurile utilizatorilor', 'Manage access and user roles')}</p>
            </div>
            <a href="/admin/users" className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-700 hover:border-slate-300 hover:bg-slate-100 transition-all">
              {tr('Vezi toți', 'View all')}
            </a>
          </div>

          {loading ? (
            <div className="p-12 text-center text-xs font-bold text-slate-400 animate-pulse">{tr('Se încarcă datele...', 'Loading data...')}</div>
          ) : recentUsers.length === 0 ? (
            <div className="p-12 text-center text-xs font-bold text-slate-400">{tr('Nu au fost găsiți utilizatori.', 'No users found.')}</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/80 text-[10px] font-black uppercase tracking-wider text-slate-400">
                    <th className="py-4 px-6">{tr('Utilizator', 'User')}</th>
                    <th className="py-4 px-6">{tr('Data înscrierii', 'Joined')}</th>
                    <th className="py-4 px-6">{tr('Rol', 'Role')}</th>
                    <th className="py-4 px-6 text-right">{tr('Acțiuni', 'Actions')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs font-bold text-slate-700">
                  {recentUsers.map((u) => (
                    <tr key={u.id} className="transition-colors hover:bg-slate-50/50">
                      <td className="py-4 px-6 whitespace-nowrap">
                        <div className="font-extrabold text-slate-900">{u.username || tr('Maker anonim', 'Anonymous maker')}</div>
                        <div className="text-[11px] font-medium text-slate-400">{u.email || '-'}</div>
                      </td>
                      <td className="py-4 px-6 text-slate-500 whitespace-nowrap">
                        <div className="flex items-center gap-1.5 text-xs">
                          <Calendar size={13} className="text-slate-400" />
                          <span>
                            {new Date(u.created_at).toLocaleDateString(locale === 'en' ? 'en-GB' : 'ro-RO', { day: '2-digit', month: 'short' })}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-6 whitespace-nowrap">
                        {u.role === 'admin' ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#c8f044] px-2.5 py-0.5 text-[10px] font-black text-black">
                            {tr('Administrator', 'Admin')}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-[10px] font-bold text-slate-600">
                            {tr('Utilizator', 'User')}
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-6 text-right whitespace-nowrap text-xs">
                        <div className="flex items-center justify-end gap-2">
                  <button
                            onClick={() => handleToggleRole(u.id, u.role, u.username)}
                            title={tr('Schimbă rolul', 'Change role')}
                            className="rounded-xl p-2 bg-slate-100 border border-slate-200 text-slate-600 hover:bg-slate-200 hover:text-slate-900 transition-all cursor-pointer"
                          >
                            <UserCheck size={14} />
                          </button>
                    <button
                            onClick={() => handleDeleteUser(u.id, u.username)}
                            title={tr('Șterge definitiv', 'Delete permanently')}
                            className="rounded-xl p-2 bg-rose-50 border border-rose-100 text-rose-600 hover:bg-rose-100 transition-all cursor-pointer"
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
          <div className="rounded-3xl p-6 bg-white border border-slate-200/80 shadow-sm space-y-4">
            <div>
              <h2 className="text-base font-black text-slate-900 uppercase tracking-wide">{tr('Centru de control rapid', 'Quick control centre')}</h2>
              <p className="mt-0.5 text-xs font-semibold text-slate-500">{tr('Acces rapid și setări de sistem', 'Quick access and system settings')}</p>
            </div>

            <div className="space-y-3 pt-1">

              {/* ─── BUTOANE NAVIGARE RAPIDĂ SITE ─── */}
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href="https://reznex.ro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-900 p-3 text-white transition-all hover:bg-black hover:shadow-md"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="rounded-xl bg-[#c8f044] p-2 text-black font-bold shrink-0">
                      <Globe size={15} />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-xs font-black leading-tight">reznex.ro</p>
                      <p className="text-[10px] text-slate-400 font-semibold truncate">{tr('Site live', 'Live website')}</p>
                    </div>
                  </div>
                  <ArrowUpRight size={14} className="text-[#c8f044] shrink-0 opacity-75 group-hover:opacity-100 transition-opacity" />
                </a>

                <a
                  href="http://localhost:3000/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-3 text-slate-900 transition-all hover:bg-slate-100 hover:border-slate-300"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="rounded-xl bg-slate-200 p-2 text-slate-700 font-bold shrink-0 group-hover:bg-slate-300 transition-colors">
                      <Laptop size={15} />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-xs font-black leading-tight">Localhost</p>
                      <p className="text-[10px] text-slate-500 font-semibold truncate">:3000</p>
                    </div>
                  </div>
                  <ArrowUpRight size={14} className="text-slate-400 shrink-0 group-hover:text-slate-700 transition-colors" />
                </a>
              </div>

              {/* ANUNȚ GLOBAL */}
              <button 
                onClick={() => alert(tr('Modulul de anunțuri globale va fi disponibil în curând.', 'Global announcements are coming soon.'))}
                className="group flex w-full items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 p-3.5 text-left transition-all hover:bg-slate-100 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-[#c8f044] p-2 text-black font-bold shadow-sm">
                    <Sparkles size={16} />
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-900">{tr('Anunț global', 'Global announcement')}</p>
                    <p className="text-[11px] font-semibold text-slate-500">{tr('Notificare pentru toți makerii', 'Notify all makers')}</p>
                  </div>
                </div>
              </button>

              {/* COMPONENTA DE MENTENANȚĂ */}
              <MaintenanceControls />
            </div>
          </div>

          {/* INFRASTRUCTURĂ */}
          <div className="relative overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 p-6 text-white shadow-md">
            <div className="pointer-events-none absolute -bottom-6 -right-6 rotate-12 text-[#c8f044]/10">
              <Zap size={130} />
            </div>
            <h3 className="text-[10px] font-black uppercase tracking-wider text-slate-400">{tr('Infrastructură', 'Infrastructure')}</h3>
            <p className="mt-1 text-lg font-black text-white">{tr('Sistem protejat și securizat', 'Protected and secure system')}</p>
            <div className="mt-4 flex items-center gap-2.5 rounded-2xl border border-[#c8f044]/30 bg-[#c8f044]/10 p-3">
              <div className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-[#c8f044]" />
              <p className="text-[11px] font-bold text-[#c8f044]">{tr('Baza de date rulează pe Supabase.', 'Database is running on Supabase.')}</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
