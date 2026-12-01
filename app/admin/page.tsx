'use client';

import { useEffect, useState, useMemo } from 'react';
import { createClient } from '@/lib/supabase';
import AdminPortrait from '@/components/admin/AdminPortrait';
import MaintenanceControls from '@/src/components/MaintenanceControls'; 
import { useLocale, useTranslations } from '@/context/LocaleContext';
import { useConfirm } from '@/components/ConfirmDialog';
import { useToast } from '@/context/ToastContext';
import {
  Users,
  FolderKanban,
  ShieldCheck,
  Sparkles,
  Trash2,
  ArrowUpRight,
  Radio,
  Calendar,
  Zap,
  Globe,
  Laptop,
} from 'lucide-react';

export default function AdminDashboard() {
  const { locale } = useLocale();
  const t = useTranslations();
  const tr = (ro: string, en: string) => locale === 'en' ? en : ro;
  const confirm = useConfirm();
  const toast = useToast();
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


  const handleDeleteUser = async (userId: string, username: string) => {
    const confirmed = await confirm({
      description: tr(`Ștergi definitiv profilul lui "${username}"?`, `Permanently delete ${username}'s profile?`),
      tone: 'danger',
    });
    if (!confirmed) return;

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
      toast.error(err.message);
    }
  };

  const stats = [
    { name: tr('Utilizatori înscriși', 'Registered users'), value: userCount, icon: Users },
    { name: tr('Proiecte active', 'Active projects'), value: projectCount, icon: FolderKanban },
    { name: t('admin.design.adminAccess', 'Acces administrativ'), value: adminCount, icon: ShieldCheck },
  ];

  return (
    <div className="space-y-6 md:space-y-8 bg-slate-50 dark:bg-[#18181b]/50 dark:bg-[#09090b] p-4 sm:p-6 md:p-8 rounded-3xl min-h-screen text-slate-900 dark:text-white dark:text-zinc-100">
      
      <header className="admin-dashboard-hero">
        <div className="mb-6"><AdminPortrait size={76} /></div>
        <span className="admin-kicker">{t('admin.design.overview', 'Privire de ansamblu')}</span>
        <h1>{t('admin.design.hello', 'Salut,')} {displayName.charAt(0).toUpperCase() + displayName.slice(1)}.</h1>
        <p>{t('admin.design.intro', 'Panoul de administrare al platformei Reznex. ')}</p>
        <p className="!mt-4 !text-xs" suppressHydrationWarning>{today}</p>
      </header>

      {/* ─── GRID STATISTICI LIGHT CU ACCENTE LIME ─── */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="group relative overflow-hidden rounded-3xl p-6 bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm transition-all duration-300 hover:border-[#facc15] hover:shadow-md hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-[10px] font-semibold tracking-wide text-slate-400">{stat.name}</p>
                <p className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white tabular-nums">
                  {loading ? '...' : stat.value}
                </p>
              </div>
              <div className="rounded-2xl p-3 bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-100 dark:border-white/[0.06] dark:border-white/[0.08] text-slate-900 dark:text-white shadow-sm group-hover:scale-105 transition-transform">
                <stat.icon size={22} />
              </div>
            </div>
            <div className="mt-4 flex w-max items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-medium bg-slate-50 dark:bg-[#18181b] text-slate-500 dark:text-zinc-400">
              <ArrowUpRight size={12} />
              <span>{t('admin.design.snapshot', 'La ultima încărcare')}</span>
            </div>
          </div>
        ))}
      </div>

      {/* ─── SECTIUNEA PRINCIPALA LIGHT ─── */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6">
        
        {/* TABEL UTILIZATORI RECENȚI */}
        <div className="overflow-hidden rounded-3xl bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/[0.06] dark:border-white/[0.06] p-6">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white tracking-tight">{tr('Membri înscriși recent', 'Recently joined members')}</h2>
              <p className="mt-0.5 text-xs font-semibold text-slate-500 dark:text-zinc-400">{tr('Control acces și rolurile utilizatorilor', 'Manage access and user roles')}</p>
            </div>
            <a href="/admin/users" className="rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-[#18181b] px-4 py-2 text-xs font-bold text-slate-700 dark:text-zinc-300 hover:border-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06] dark:bg-white/[0.06] transition-all dark:hover:border-white/10">
              {tr('Vezi toți', 'View all')}
            </a>
          </div>

          {loading ? (
            <div className="p-12 text-center text-xs font-bold text-slate-400 motion-reduce:animate-none">{tr('Se încarcă datele...', 'Loading data...')}</div>
          ) : recentUsers.length === 0 ? (
            <div className="p-12 text-center text-xs font-bold text-slate-400">{tr('Nu au fost găsiți utilizatori.', 'No users found.')}</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-white/[0.06] dark:border-white/[0.06] bg-slate-50 dark:bg-[#18181b]/80 dark:bg-white/[0.04] text-[10px] font-semibold tracking-wide text-slate-400">
                    <th className="py-4 px-6">{tr('Utilizator', 'User')}</th>
                    <th className="py-4 px-6">{tr('Data înscrierii', 'Joined')}</th>
                    <th className="py-4 px-6">{tr('Rol', 'Role')}</th>
                    <th className="py-4 px-6 text-right">{tr('Acțiuni', 'Actions')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-white/[0.06] text-xs font-bold text-slate-700 dark:text-zinc-300">
                  {recentUsers.map((u) => (
                    <tr key={u.id} className="transition-colors hover:bg-slate-50 dark:hover:bg-white/[0.04] dark:bg-[#18181b]/50">
                      <td className="py-4 px-6 whitespace-nowrap">
                        <div className="font-semibold text-slate-900 dark:text-white">{u.username || tr('Maker anonim', 'Anonymous maker')}</div>
                        <div className="text-[11px] font-medium text-slate-400">{u.email || '-'}</div>
                      </td>
                      <td className="py-4 px-6 text-slate-500 dark:text-zinc-400 whitespace-nowrap">
                        <div className="flex items-center gap-1.5 text-xs">
                          <Calendar size={13} className="text-slate-400" />
                          <span>
                            {new Date(u.created_at).toLocaleDateString(locale === 'en' ? 'en-GB' : 'ro-RO', { day: '2-digit', month: 'short' })}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-6 whitespace-nowrap">
                        {u.role === 'admin' ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#facc15] px-2.5 py-0.5 text-[10px] font-semibold text-black">
                            {tr('Administrator', 'Admin')}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/[0.08] px-2.5 py-0.5 text-[10px] font-bold text-slate-600 dark:text-zinc-400">
                            {tr('Utilizator', 'User')}
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-6 text-right whitespace-nowrap text-xs">
                        <div className="flex items-center justify-end gap-2">
                    <button
                            onClick={() => handleDeleteUser(u.id, u.username)}
                            disabled={u.role === 'admin'}
                            title={u.role === 'admin' ? t('admin.members.ownerProtected', 'Profilul proprietarului este protejat') : tr('Șterge definitiv', 'Delete permanently')}
                            className="rounded-xl p-2 bg-rose-50 border border-rose-100 text-rose-600 hover:bg-rose-100 transition-all cursor-pointer dark:bg-rose-950/30 dark:border-rose-400/25 dark:text-rose-300 dark:hover:bg-rose-950/30 "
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
          <div className="rounded-3xl p-6 bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm space-y-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white tracking-tight">{tr('Centru de control rapid', 'Quick control centre')}</h2>
              <p className="mt-0.5 text-xs font-semibold text-slate-500 dark:text-zinc-400">{tr('Acces rapid și setări de sistem', 'Quick access and system settings')}</p>
            </div>

            <div className="space-y-3 pt-1">

              {/* ─── BUTOANE NAVIGARE RAPIDĂ SITE ─── */}
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href="https://reznex.ro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-slate-900 p-3 text-white transition-all hover:bg-black hover:shadow-md"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="rounded-xl bg-[#facc15] p-2 text-black font-bold shrink-0">
                      <Globe size={15} />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-xs font-semibold leading-tight">reznex.ro</p>
                      <p className="text-[10px] text-slate-400 font-semibold truncate">{tr('Site live', 'Live website')}</p>
                    </div>
                  </div>
                  <ArrowUpRight size={14} className="text-[#facc15] shrink-0 opacity-75 group-hover:opacity-100 transition-opacity" />
                </a>

                <a
                  href="http://localhost:3000/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-[#18181b] p-3 text-slate-900 dark:text-white transition-all hover:bg-slate-100 dark:hover:bg-white/[0.06] dark:bg-white/[0.06] hover:border-slate-300 dark:hover:border-white/10"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="rounded-xl bg-slate-200 p-2 text-slate-700 dark:text-zinc-300 font-bold shrink-0 group-hover:bg-slate-300 transition-colors dark:bg-zinc-800">
                      <Laptop size={15} />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-xs font-semibold leading-tight">Localhost</p>
                      <p className="text-[10px] text-slate-500 dark:text-zinc-400 font-semibold truncate">:3000</p>
                    </div>
                  </div>
                  <ArrowUpRight size={14} className="text-slate-400 shrink-0 group-hover:text-slate-700 dark:text-zinc-300 transition-colors dark:group-hover:text-zinc-200" />
                </a>
              </div>

              <a href="/admin/newsletter" className="flex items-center justify-between rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white p-4 text-sm text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-white/[0.04] dark:bg-[#18181b]">
                {t('admin.design.communicate', 'Comunică cu membrii')}<ArrowUpRight size={16} aria-hidden="true" />
              </a>

              {/* COMPONENTA DE MENTENANȚĂ */}
              <MaintenanceControls />
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 dark:border-white/[0.08] bg-white p-6 dark:bg-zinc-900">
            <ShieldCheck size={22} strokeWidth={1.5} className="mb-4 text-slate-600 dark:text-zinc-400" aria-hidden="true" />
            <h2>{t('admin.design.accessTitle', 'Acces personal')}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-zinc-400">{t('admin.design.accessHint', 'Administrarea este rezervată contului tău, cu verificarea sesiunii și autentificare în doi pași.')}</p>
          </div>
        </div>

      </div>
    </div>
  );
}
