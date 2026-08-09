"use client";

import React, { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase";
import { motion, AnimatePresence } from "framer-motion";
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
} from "lucide-react";

export default function MaintenanceControls() {
  const supabase = createClient();
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    const fetchStatus = async () => {
      const { data } = await supabase
        .from("site_settings")
        .select("maintenance_mode")
        .eq("id", "global")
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
      await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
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
      .from("site_settings")
      .update({ maintenance_mode: nextState })
      .eq("id", "global");

    if (!error) {
      setMaintenanceMode(nextState);
      // SCRIEM ÎN REGISTRUL DE AUDIT
      await triggerAuditLog(
        nextState ? "maintenance_on" : "maintenance_off",
        nextState
          ? "A activat Modul Mentenanță pe întreg site-ul."
          : "A dezactivat Modul Mentenanță. Site-ul este live."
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
      .from("site_settings")
      .update({ maintenance_password: newPassword })
      .eq("id", "global");

    if (!error) {
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);

      // SCRIEM ÎN REGISTRUL DE AUDIT
      await triggerAuditLog(
        "password_change",
        "A actualizat cheia de securitate (bypass password) pentru mentenanță."
      );
      setNewPassword("");
    } else {
      alert("Eroare la actualizarea parolei.");
    }
    setLoading(false);
  };

  return (
    <div className="w-full max-w-xl space-y-4 font-sans text-zinc-950">
      
      {/* SECTION 1: TOGGLE MAINTANANCE STATUS */}
      <div 
        className={`relative overflow-hidden rounded-3xl border p-5 sm:p-6 transition-all duration-300 backdrop-blur-xl ${
          maintenanceMode 
            ? "border-rose-200 bg-rose-50/40 shadow-[0_15px_35px_rgba(244,63,94,0.08)]" 
            : "border-white bg-white/80 shadow-[0_15px_45px_rgba(0,0,0,0.03)]"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            {/* Icon Status */}
            <div 
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-colors ${
                maintenanceMode 
                  ? "border-rose-200 bg-rose-500 text-white shadow-lg shadow-rose-500/25" 
                  : "border-zinc-200/80 bg-zinc-100 text-zinc-700"
              }`}
            >
              {maintenanceMode ? <Lock className="h-5 w-5" /> : <Globe className="h-5 w-5" />}
            </div>

            {/* Info Text */}
            <div>
              <div className="flex items-center gap-2">
                <p className="text-sm font-black tracking-tight text-zinc-950">
                  Mod Mentenanță
                </p>
                {maintenanceMode && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/10 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-rose-600 border border-rose-200">
                    Blocat
                  </span>
                )}
              </div>
              <p className="text-xs font-semibold text-zinc-500 mt-0.5">
                {maintenanceMode 
                  ? "Publicul este blocat. Acces doar cu cheie." 
                  : "Site-ul este live și accesibil tuturor."}
              </p>
            </div>
          </div>

          {/* Reznex Custom Switch Button */}
          <button
            onClick={toggleMaintenance}
            disabled={loading}
            type="button"
            className={`relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border-2 transition-colors duration-300 focus:outline-none disabled:opacity-50 ${
              maintenanceMode 
                ? "border-rose-500 bg-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.4)]" 
                : "border-zinc-200 bg-zinc-100"
            }`}
          >
            <motion.span
              animate={{ x: maintenanceMode ? 24 : 2 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className={`inline-block h-6 w-6 rounded-full bg-white shadow-md flex items-center justify-center ${
                maintenanceMode ? "text-rose-600" : "text-zinc-400"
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

        {/* Warning Indicator when Active */}
        <AnimatePresence>
          {maintenanceMode && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 pt-4 border-t border-rose-200/60 flex items-start gap-2.5 text-xs font-bold text-rose-700"
            >
              <ShieldAlert className="h-4 w-4 shrink-0 text-rose-500 mt-0.5" />
              <span>
                Toți vizitatorii vor vedea ecranul de mentenanță până la dezactivare.
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* SECTION 2: BYPASS PASSWORD UPDATE */}
      <div className="rounded-3xl border border-white bg-white/80 p-5 sm:p-6 shadow-[0_15px_45px_rgba(0,0,0,0.03)] backdrop-blur-xl space-y-3">
        <div className="flex items-center gap-2">
          <KeyRound className="h-4 w-4 text-zinc-400" />
          <label htmlFor="bypass-password" className="text-[10px] font-black uppercase tracking-wider text-zinc-400">
            Parolă de acces (Bypass Key)
          </label>
        </div>

        <div className="flex gap-2">
          <div className="relative flex-1 items-center">
            <input
              id="bypass-password"
              type="text"
              placeholder="Setează noua cheie de acces..."
              className="w-full rounded-2xl border border-zinc-200/80 bg-white/90 py-3.5 px-4 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 shadow-xs"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>

          <button
            onClick={updatePassword}
            disabled={loading || !newPassword}
            type="button"
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#c8f044] hover:bg-[#b5db30] px-5 text-xs font-black text-black transition-all shadow-[0_10px_25px_rgba(200,240,68,0.35)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer shrink-0"
            title="Salvează parola"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin stroke-[2.5]" />
            ) : savedSuccess ? (
              <>
                <Check className="h-4 w-4 stroke-[3] text-emerald-800" />
                <span className="hidden sm:inline">Salvat</span>
              </>
            ) : (
              <>
                <Save className="h-4 w-4 stroke-[2.5]" />
                <span className="hidden sm:inline">Actualizează</span>
              </>
            )}
          </button>
        </div>

        {/* Feedback Message */}
        <AnimatePresence>
          {savedSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 text-xs font-bold text-emerald-600 pt-1"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Cheia de bypass a fost salvată cu succes și jurnalizată în audit!</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}