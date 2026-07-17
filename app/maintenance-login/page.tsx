'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase'; // clientul tău de browser
import { Power, Save } from 'lucide-react';

export default function MaintenanceControls() {
  const supabase = createClient();
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);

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

  // Helper rapid pentru trimiterea logurilor în baza de date
  const triggerAuditLog = async (action: string, description: string) => {
    try {
      await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, description }),
      });
    } catch (err) {
      console.error("Eroare la trimiterea evenimentului de audit", err);
    }
  };

  const toggleMaintenance = async () => {
    setLoading(true);
    const nextState = !maintenanceMode;
    const { error } = await supabase
      .from('site_settings')
      .update({ maintenance_mode: nextState })
      .eq('id', 'global');
    
    if (!error) {
      setMaintenanceMode(nextState);
      // SCRUEM ÎN REGISTRUL DE AUDIT
      await triggerAuditLog(
        nextState ? 'maintenance_on' : 'maintenance_off',
        nextState ? 'A activat Modul Mentenanță pe întreg site-ul.' : 'A dezactivat Modul Mentenanță. Site-ul este live.'
      );
    } else {
      alert("Eroare la comutarea mentenanței.");
    }
    setLoading(false);
  };

  const updatePassword = async () => {
    if (!newPassword) return;
    setLoading(true);
    const { error } = await supabase
      .from('site_settings')
      .update({ maintenance_password: newPassword })
      .eq('id', 'global');
    
    if (!error) {
      alert("Parola de deblocare a fost actualizată!");
      // SCRIEM ÎN REGISTRUL DE AUDIT
      await triggerAuditLog(
        'password_change',
        'A actualizat cheia de securitate (bypass password) pentru mentenanță.'
      );
      setNewPassword("");
    } else {
      alert("Eroare la actualizarea parolei.");
    }
    setLoading(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-4">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-white p-2 text-slate-500 ring-1 ring-slate-100">
            <Power size={17} />
          </div>
          <div>
            <p className="rz-font-body text-sm font-semibold text-slate-800">Mod Mentenanță</p>
            <p className="rz-font-body text-xs text-slate-500">
              {maintenanceMode ? "Publicul este blocat" : "Site-ul este live pentru toată lumea"}
            </p>
          </div>
        </div>
        <button 
          onClick={toggleMaintenance}
          disabled={loading}
          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
            maintenanceMode ? 'bg-indigo-600' : 'bg-slate-200'
          }`}
        >
          <span className={`absolute top-[2px] h-5 w-5 rounded-full bg-white transition-transform ${
            maintenanceMode ? 'translate-x-5' : 'translate-x-[2px]'
          }`} />
        </button>
      </div>

      <div className="flex gap-2">
        <input 
          type="text" 
          placeholder="Noua parolă bypass..." 
          className="w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
        <button 
          onClick={updatePassword}
          disabled={loading || !newPassword}
          className="rounded-xl bg-slate-900 p-3 text-white hover:bg-slate-800 disabled:opacity-50 transition-all"
          title="Salvează parola"
        >
          <Save size={17} />
        </button>
      </div>
    </div>
  );
}