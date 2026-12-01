// @/components/MaintenanceControls.tsx
'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase'; // clientul tău de supabase pentru frontend/browser[cite: 1]
import { Power, Save } from 'lucide-react';
import { useLocale } from '@/context/LocaleContext';
import { useToast } from '@/context/ToastContext';

export default function MaintenanceControls() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === 'en' ? en : ro;
  const toast = useToast();
  const supabase = createClient();
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Citim starea inițială direct din browser la încărcare
  useEffect(() => {
    const fetchStatus = async () => {
      const { data } = await supabase
        .from('site_settings')
        .select('maintenance_mode')
        .eq('id', 'global')
        .single();
      if (data) {
        setMaintenanceMode(data.maintenance_mode);
      }
    };
    fetchStatus();
  }, [supabase]);

  // Schimbă starea mentenanței on/off
  const toggleMaintenance = async () => {
    setLoading(true);
    const nextState = !maintenanceMode;
    const response = await fetch('/api/admin/maintenance', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ maintenance_mode: nextState }) });
    const error = !response.ok;

    if (!error) {
      setMaintenanceMode(nextState);
    } else {
      toast.error(tr("Eroare la comutarea mentenanței.", "Couldn't update maintenance mode."));
    }
    setLoading(false);
  };

  // Schimbă parola de bypass
  const updatePassword = async () => {
    if (!newPassword) return;
    setLoading(true);
    const response = await fetch('/api/admin/maintenance', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: newPassword }) });
    const error = !response.ok;

    if (!error) {
      toast.success(tr("Parola de deblocare a fost actualizată!", "Bypass password updated."));
      setNewPassword("");
    } else {
      toast.error(tr("Eroare la actualizarea parolei.", "Couldn't update the password."));
    }
    setLoading(false);
  };

  return (
    <div className="space-y-4">
      {/* Comutator Mentenanță */}
      <div className="flex items-center justify-between rounded-xl border border-slate-100 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-4">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-white dark:bg-zinc-800 p-2 text-slate-500 dark:text-zinc-300 ring-1 ring-slate-100 dark:ring-white/10">
            <Power size={17} />
          </div>
          <div>
            <p className="rz-font-body text-sm font-semibold text-slate-800 dark:text-white">{tr("Mod de mentenanță", "Maintenance mode")}</p>
            <p className="rz-font-body text-xs text-slate-500 dark:text-zinc-400">
              {maintenanceMode ? tr("Accesul public este oprit", "Public access is disabled") : tr("Site-ul este disponibil publicului", "The site is live for everyone")}
            </p>
          </div>
        </div>
        <button
          onClick={toggleMaintenance}
          disabled={loading}
          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
            maintenanceMode ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-zinc-800 '
          }`}
        >
          <span className={`absolute top-[2px] h-5 w-5 rounded-full bg-white transition-transform  dark:bg-zinc-900 ${
            maintenanceMode ? 'translate-x-5' : 'translate-x-[2px]'
          }`} />
        </button>
      </div>

      {/* Câmp parolă bypass */}
      <div className="flex gap-2">
        <input
          type="password"
          placeholder={tr("Parolă nouă de ocolire...", "New bypass password...")}
          className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-zinc-900 p-3 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
        <button
          onClick={updatePassword}
          disabled={loading || !newPassword}
          className="rounded-xl bg-slate-900 dark:bg-white p-3 text-white dark:text-zinc-950 hover:bg-slate-800 dark:hover:bg-zinc-200 disabled:opacity-50 transition-all"
          title={tr("Salvează parola", "Save password")}
        >
          <Save size={17} />
        </button>
      </div>
    </div>
  );
}
