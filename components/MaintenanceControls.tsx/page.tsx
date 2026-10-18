// @/components/MaintenanceControls.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocale } from '@/context/LocaleContext';
import { 
  Power, 
  Save, 
  ShieldAlert, 
  KeyRound, 
  Check, 
  Loader2, 
  Sparkles, 
  Lock, 
  Globe 
} from 'lucide-react';

export default function MaintenanceControls() {
  const { locale } = useLocale();
  const en = locale === 'en';
  const tr = (ro: string, english: string) => en ? english : ro;
  const supabase = createClient();
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Citim starea inițială direct din Supabase la încărcare
  useEffect(() => {
    const fetchStatus = async () => {
      const { data, error } = await supabase
        .from('site_settings')
        .select('maintenance_mode')
        .eq('id', 'global')
        .single();

      if (!error && data) {
        setMaintenanceMode(data.maintenance_mode);
      }
    };
    fetchStatus();
  }, [supabase]);

  // Schimbă starea mentenanței (On / Off)
  const toggleMaintenance = async () => {
    setLoading(true);
    setErrorMessage('');
    const nextState = !maintenanceMode;

    const response = await fetch('/api/admin/maintenance', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ maintenance_mode: nextState }) });
    const error = !response.ok;

    if (!error) {
      setMaintenanceMode(nextState);
    } else {
      setErrorMessage(tr('A apărut o eroare la comutarea modulului de mentenanță.', 'Could not change maintenance mode.'));
    }
    setLoading(false);
  };

  // Schimbă parola de bypass pentru mentenanță
  const updatePassword = async () => {
    if (!newPassword.trim()) return;
    setLoading(true);
    setErrorMessage('');

    const response = await fetch('/api/admin/maintenance', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: newPassword }) });
    const error = !response.ok;

    if (!error) {
      setSavedSuccess(true);
      setNewPassword('');
      setTimeout(() => setSavedSuccess(false), 3500);
    } else {
      setErrorMessage(tr('A apărut o eroare la actualizarea parolei.', 'Could not update the password.'));
    }
    setLoading(false);
  };

  return (
    <div className="w-full max-w-xl space-y-4 font-sans text-zinc-950 dark:text-zinc-100">
      
      {/* 1. SECTIUNEA PRINCIPALĂ TOGGLE MENTENANȚĂ */}
      <div 
        className={`relative overflow-hidden rounded-3xl border p-5 sm:p-6 transition-all duration-300 backdrop-blur-xl ${
          maintenanceMode 
            ? 'border-rose-200 bg-rose-50/50 shadow-[0_15px_35px_rgba(244,63,94,0.08)] dark:border-rose-400/25 dark:bg-rose-950/30 '
            : 'border-white bg-white/80 shadow-[0_15px_45px_rgba(0,0,0,0.03)] dark:bg-zinc-900/80 '
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            {/* Iconiță status */}
            <div 
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-all duration-300 ${
                maintenanceMode 
                  ? 'border-rose-200 bg-rose-500 text-white shadow-lg shadow-rose-500/25 dark:border-rose-400/25 '
                  : 'border-zinc-200/80 bg-zinc-100 text-zinc-700 dark:border-white/10 dark:bg-zinc-800 dark:text-zinc-200 '
              }`}
            >
              {maintenanceMode ? <Lock className="h-5 w-5" /> : <Globe className="h-5 w-5" />}
            </div>

            {/* Informații starea curentă */}
            <div>
              <div className="flex items-center gap-2">
                <p className="text-sm font-black tracking-tight text-zinc-950 dark:text-zinc-100">
                  {tr('Mod mentenanță', 'Maintenance mode')}
                </p>
                {maintenanceMode && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/10 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-rose-600 border border-rose-200 dark:text-rose-300 dark:border-rose-400/25 ">
                    {tr('Activat', 'On')}
                  </span>
                )}
              </div>
              <p className="text-xs font-semibold text-zinc-500 mt-0.5 dark:text-zinc-400">
                {maintenanceMode 
                  ? tr('Publicul este blocat. Accesul este restricționat.', 'The site is blocked for visitors. Access is restricted.')
                  : tr('Site-ul este live și accesibil tuturor vizitatorilor.', 'The site is live and available to all visitors.')}
              </p>
            </div>
          </div>

          {/* Switch Comutator Reznex */}
          <button
            onClick={toggleMaintenance}
            disabled={loading}
            type="button"
            aria-label={tr('Comută modul mentenanță', 'Toggle maintenance mode')}
            className={`relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border-2 transition-colors duration-300 focus:outline-none disabled:opacity-50 ${
              maintenanceMode 
                ? 'border-rose-500 bg-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.35)]' 
                : 'border-zinc-200 bg-zinc-100 dark:border-white/10 dark:bg-zinc-800 '
            }`}
          >
            <motion.span
              animate={{ x: maintenanceMode ? 24 : 2 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              className={`inline-block h-6 w-6 rounded-full bg-white shadow-md flex items-center justify-center  dark:bg-zinc-900 ${
                maintenanceMode ? 'text-rose-600 dark:text-rose-300 ' : 'text-zinc-400'
              }`}
            >
              {loading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Power className="h-3 w-3 stroke-[3]" />
              )}
            </motion.span>
          </button>
        </div>

        {/* Mesaj de avertizare când modul mentenanță este pornit */}
        <AnimatePresence>
          {maintenanceMode && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 pt-4 border-t border-rose-200/60 flex items-start gap-2.5 text-xs font-bold text-rose-700 dark:border-rose-400/25 dark:text-rose-300 "
            >
              <ShieldAlert className="h-4 w-4 shrink-0 text-rose-500 mt-0.5" />
              <span>
                {tr('Toți vizitatorii vor întâmpina pagina de mentenanță până când comuți înapoi pe modul Live.', 'Visitors will see the maintenance page until you switch the site back to live mode.')}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 2. SECTIUNEA SCHIMBARE PAROLĂ BYPASS */}
      <div className="rounded-3xl border border-white bg-white/80 p-5 sm:p-6 shadow-[0_15px_45px_rgba(0,0,0,0.03)] backdrop-blur-xl space-y-3 dark:bg-zinc-900/80">
        <div className="flex items-center gap-2">
          <KeyRound className="h-4 w-4 text-zinc-400" />
          <label htmlFor="bypass-password" className="text-[10px] font-black uppercase tracking-wider text-zinc-400">
            {tr('Parolă de deblocare (cheie de bypass)', 'Maintenance bypass password')}
          </label>
        </div>

        <div className="flex gap-2">
          <div className="relative flex-1">
            <input
              id="bypass-password"
              type="password"
              placeholder={tr('Introduceți noua parolă bypass...', 'Enter a new bypass password...')}
              className="w-full rounded-2xl border border-zinc-200/80 bg-white/90 py-3.5 px-4 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 shadow-xs dark:border-white/10 dark:bg-zinc-900/90 dark:text-zinc-100 dark:placeholder:text-zinc-400"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>

          <button
            onClick={updatePassword}
            disabled={loading || !newPassword.trim()}
            type="button"
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#c8f044] hover:bg-[#b5db30] px-5 text-xs font-black text-black transition-all shadow-[0_10px_25px_rgba(200,240,68,0.35)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer shrink-0"
            title={tr('Salvează parola', 'Save password')}
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin stroke-[2.5]" />
            ) : savedSuccess ? (
              <>
                <Check className="h-4 w-4 stroke-[3] text-emerald-900" />
                <span className="hidden sm:inline">{tr('Salvat', 'Saved')}</span>
              </>
            ) : (
              <>
                <Save className="h-4 w-4 stroke-[2.5]" />
                <span className="hidden sm:inline">{tr('Salvează', 'Save')}</span>
              </>
            )}
          </button>
        </div>

        {/* Notificare de succes */}
        <AnimatePresence>
          {savedSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 text-xs font-bold text-emerald-600 pt-1 dark:text-emerald-300 "
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{tr('Parola de bypass a fost actualizată cu succes!', 'The bypass password was updated successfully!')}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mesaj de eroare */}
        {errorMessage && (
          <p className="text-xs font-bold text-rose-500 pt-1">
            {errorMessage}
          </p>
        )}
      </div>

    </div>
  );
}
