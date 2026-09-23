"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { useTranslations, useLocale } from "@/context/LocaleContext";
import { useToast } from "@/context/ToastContext";
import { triggerHaptic } from "@/lib/audio-haptics";
import { SCOPE_LABELS, VALID_SCOPES, ApiScope } from "@/lib/api-key";
import {
  Key,
  Copy,
  Check,
  Trash2,
  Plus,
  ShieldCheck,
  Code2,
  Terminal,
  ExternalLink,
  Sparkles,
  AlertTriangle,
  Radio,
  FolderOpen,
  User,
  Clock,
  LogIn,
  UserPlus,
  ChevronRight,
  Info,
  Layers,
  Zap,
  RefreshCw,
  Eye,
  EyeOff,
  Server,
  Globe,
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

interface ApiKeyItem {
  id: string;
  name: string;
  key_prefix: string;
  scopes: string[];
  is_active: boolean;
  last_used_at: string | null;
  created_at: string;
}

export default function ApiKeyPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const { user, loading: authLoading } = useAuth();
  const toast = useToast();

  // Stări pentru formulare și date
  const [keys, setKeys] = useState<ApiKeyItem[]>([]);
  const [loadingKeys, setLoadingKeys] = useState<boolean>(true);
  const [keyName, setKeyName] = useState<string>("Portofoliul meu Personal");
  const [selectedScopes, setSelectedScopes] = useState<ApiScope[]>([
    "projects",
    "antennas",
    "profile",
  ]);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  // Cheie nou generată afișată o singură dată
  const [newlyCreatedKey, setNewlyCreatedKey] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<boolean>(false);

  // Tab activ pentru secțiunea de documentație / code snippets
  const [activeCodeTab, setActiveCodeTab] = useState<
    "nextjs" | "react" | "vanilla" | "curl" | "json"
  >("nextjs");

  // Modal confirmare ștergere
  const [keyToDelete, setKeyToDelete] = useState<ApiKeyItem | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  // ─── 1. Preluarea cheilor utilizatorului ─────────────────────────────────────
  const fetchKeys = async () => {
    if (!user) return;
    setLoadingKeys(true);
    try {
      const res = await fetch("/api/user/api-keys");
      const data = await res.json();
      if (res.ok && data.keys) {
        setKeys(data.keys);
      } else {
        console.error("Error fetching keys:", data.error);
      }
    } catch (err) {
      console.error("Fetch keys error:", err);
    } finally {
      setLoadingKeys(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchKeys();
    }
  }, [user]);

  // ─── 2. Generarea unui nou API Key ──────────────────────────────────────────
  const handleGenerateKey = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyName.trim()) {
      toast.error("Eroare", "Te rugăm să introduci un nume descriptiv pentru cheie.");
      return;
    }
    if (selectedScopes.length === 0) {
      toast.error("Eroare", "Trebuie să bifezi cel puțin o permisiune (scope).");
      return;
    }

    setIsGenerating(true);
    triggerHaptic("click");

    try {
      const res = await fetch("/api/user/api-keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: keyName.trim(),
          scopes: selectedScopes,
        }),
      });

      const data = await res.json();

      if (res.ok && data.apiKey) {
        triggerHaptic("success");
        setNewlyCreatedKey(data.apiKey);
        toast.success("Cheie generată cu succes!", "Copiaz-o acum într-un loc sigur.");
        setKeyName("Portofoliu " + (keys.length + 2));
        fetchKeys();
      } else {
        triggerHaptic("error");
        toast.error("Eroare la generare", data.error || "Nu s-a putut genera cheia.");
      }
    } catch (err) {
      triggerHaptic("error");
      toast.error("Eroare de conexiune", "A apărut o problemă la comunicarea cu serverul.");
    } finally {
      setIsGenerating(false);
    }
  };

  // ─── 3. Ștergerea / Revocarea unei chei ──────────────────────────────────────
  const handleRevokeKey = async () => {
    if (!keyToDelete) return;
    setIsDeleting(true);
    triggerHaptic("click");

    try {
      const res = await fetch("/api/user/api-keys", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keyId: keyToDelete.id }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        triggerHaptic("success");
        toast.success("Cheie revocată", "Cheia API a fost ștearsă definitiv.");
        setKeys((prev) => prev.filter((k) => k.id !== keyToDelete.id));
        setKeyToDelete(null);
      } else {
        triggerHaptic("error");
        toast.error("Eroare", data.error || "Nu s-a putut revoca cheia.");
      }
    } catch (err) {
      triggerHaptic("error");
      toast.error("Eroare", "A apărut o problemă la ștergere.");
    } finally {
      setIsDeleting(false);
    }
  };

  // ─── 4. Toggle Scopes ───────────────────────────────────────────────────────
  const toggleScope = (scope: ApiScope) => {
    triggerHaptic("toggle");
    setSelectedScopes((prev) =>
      prev.includes(scope)
        ? prev.filter((s) => s !== scope)
        : [...prev, scope]
    );
  };

  // ─── 5. Helper Copiere ──────────────────────────────────────────────────────
  const copyToClipboard = (text: string, label: string = "Cheia API") => {
    triggerHaptic("click");
    navigator.clipboard.writeText(text);
    setCopiedKey(true);
    toast.success("Copiat în clipboard!", `${label} a fost salvată în memorie.`);
    setTimeout(() => setCopiedKey(false), 3000);
  };

  // Formatare dată în română
  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return t("common.never", "Niciodată");
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString("ro-RO", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div
      className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans selection:bg-[#facc15] selection:text-black relative overflow-x-hidden`}
    >
      <Navbar />

      <main className="pt-28 sm:pt-36 pb-20 px-4 sm:px-6 relative z-10 max-w-6xl mx-auto">
        {/* ─── A. HERO & ONBOARDING ────────────────────────────────────────── */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#facc15]/20 border border-[#facc15]/40 text-xs font-black text-amber-950 mb-6 shadow-sm">
            <Key className="w-3.5 h-3.5 text-amber-800" />
            <span>SINCRONIZARE AUTOMATĂ REZNEX</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-zinc-950 leading-[1.1] mb-5">
            {t("apiKey.title", "Conectează-ți proiectele Reznex cu")}{" "}
            <span className="text-black bg-[#facc15] px-3.5 py-0.5 rounded-2xl inline-block -rotate-1 shadow-[0_6px_20px_rgba(250,204,21,0.25)] border border-[#eab308]">
              site-ul tău.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-zinc-600 font-semibold leading-relaxed max-w-2xl mx-auto">
            Generează un API Key personal și afișează automat proiectele tale de electronică, antenele RF și profilul direct pe portofoliul tău personal, fără să le mai adaugi manual de două ori.
          </p>
        </div>

        {/* ─── CASETĂ EXPLICATIVĂ: Ce este și cu ce te ajută? ──────────────── */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-amber-50/70 border border-amber-200/80 shadow-sm relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="p-3.5 rounded-2xl bg-[#facc15] text-black font-black shadow-sm shrink-0 mt-1 md:mt-0">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-black text-zinc-950 tracking-tight mb-1.5">
                  Ce este un API Key și cu ce te ajută?
                </h2>
                <p className="text-xs sm:text-sm text-zinc-700 font-medium leading-relaxed max-w-2xl">
                  Un <strong>API Key</strong> este o cheie secretă care face legătura sigură între contul tău Reznex și site-ul sau portofoliul tău extern. De fiecare dată când publici un proiect nou sau o antenă pe Reznex, acestea se vor actualiza automat și pe site-ul tău prin intermediul API-ului nostru public, oferindu-ți un portofoliu viu și dinamic.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs font-black text-amber-950 bg-white/90 px-4 py-2.5 rounded-2xl border border-amber-200 shrink-0 shadow-sm">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>CORS Activ • Citire Read-Only • Criptare SHA-256</span>
            </div>
          </div>
        </div>

        {/* ─── B. STAREA 1: UTILIZATOR NEAUTENTIFICAT ──────────────────────── */}
        {!authLoading && !user && (
          <div className="p-8 sm:p-12 rounded-3xl bg-white border border-zinc-200 shadow-xl text-center max-w-2xl mx-auto mb-16">
            <div className="w-16 h-16 rounded-3xl bg-amber-100 text-amber-900 flex items-center justify-center mx-auto mb-6 shadow-sm border border-amber-200">
              <Key className="w-8 h-8 text-amber-800" />
            </div>

            <h3 className="text-2xl font-black text-zinc-950 tracking-tight mb-3">
              Trebuie să fii autentificat pentru a genera o cheie API
            </h3>

            <p className="text-sm text-zinc-600 font-semibold leading-relaxed mb-8 max-w-md mx-auto">
              Conectează-te la contul tău Reznex pentru a accesa panoul de configurare a cheilor și a-ți conecta portofoliul extern.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                href="/login?redirect=/api-key"
                onClick={() => triggerHaptic("click")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#facc15] hover:bg-[#eab308] text-black font-black text-sm transition-all duration-200 shadow-md hover:-translate-y-0.5 active:translate-y-0"
              >
                <LogIn className="w-4 h-4 stroke-[2.5]" />
                <span>Autentificare / Login</span>
              </Link>

              <Link
                href="/register"
                onClick={() => triggerHaptic("click")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-zinc-900 hover:bg-black text-white font-black text-sm transition-all duration-200 shadow-md hover:-translate-y-0.5 active:translate-y-0 border border-zinc-800"
              >
                <UserPlus className="w-4 h-4 stroke-[2.5]" />
                <span>Creează Cont Gratuit</span>
              </Link>
            </div>
          </div>
        )}

        {/* ─── C. STAREA 2: UTILIZATOR AUTENTIFICAT ────────────────────────── */}
        {!authLoading && user && (
          <div className="space-y-12">
            {/* 1. SECȚIUNE GENERARE CHEIE NOUĂ */}
            <div className="p-6 sm:p-10 rounded-3xl bg-white border border-zinc-200 shadow-sm relative overflow-hidden">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-zinc-100">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-amber-100/80 text-amber-900 border border-amber-200">
                    <Plus className="w-5 h-5 text-amber-800" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-zinc-950 tracking-tight">
                      Generează o Cheie API Nouă
                    </h3>
                    <p className="text-xs text-zinc-500 font-semibold">
                      Configurează numele și permisiunile de date pe care le expui prin API
                    </p>
                  </div>
                </div>
              </div>

              <form onSubmit={handleGenerateKey} className="space-y-6">
                {/* Nume Cheie */}
                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-zinc-700 mb-2">
                    Nume / Etichetă Cheie (Ex: Site Personal, Portofoliu Astro, CV)
                  </label>
                  <input
                    type="text"
                    value={keyName}
                    onChange={(e) => setKeyName(e.target.value)}
                    placeholder="Ex: Portofoliul meu Next.js"
                    maxLength={50}
                    className="w-full px-4 py-3 rounded-2xl bg-zinc-50 border border-zinc-200 text-sm font-bold text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#facc15] focus:border-transparent transition-all"
                  />
                </div>

                {/* Configurator de Permisiuni (Scopes) */}
                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-zinc-700 mb-2.5">
                    Permisiuni Date (Alege ce informații vor fi accesibile prin acest API Key)
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    {/* Scope 1: Projects */}
                    <div
                      onClick={() => toggleScope("projects")}
                      className={`cursor-pointer p-4 rounded-2xl border transition-all duration-200 flex flex-col justify-between ${
                        selectedScopes.includes("projects")
                          ? "bg-amber-50/70 border-amber-400 text-amber-950 shadow-sm"
                          : "bg-zinc-50 border-zinc-200 text-zinc-600 opacity-60 hover:opacity-100"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <FolderOpen className="w-4 h-4 text-amber-700" />
                          <span className="text-xs font-black">Proiecte Hardware</span>
                        </div>
                        <div
                          className={`w-5 h-5 rounded-md flex items-center justify-center text-xs ${
                            selectedScopes.includes("projects")
                              ? "bg-[#facc15] text-black font-black"
                              : "border border-zinc-300"
                          }`}
                        >
                          {selectedScopes.includes("projects") && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                      </div>
                      <p className="text-[11px] text-zinc-600 font-medium leading-relaxed">
                        Scheme, componente, categorii și cod sursă publicate de tine.
                      </p>
                    </div>

                    {/* Scope 2: Antennas */}
                    <div
                      onClick={() => toggleScope("antennas")}
                      className={`cursor-pointer p-4 rounded-2xl border transition-all duration-200 flex flex-col justify-between ${
                        selectedScopes.includes("antennas")
                          ? "bg-amber-50/70 border-amber-400 text-amber-950 shadow-sm"
                          : "bg-zinc-50 border-zinc-200 text-zinc-600 opacity-60 hover:opacity-100"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Radio className="w-4 h-4 text-amber-700" />
                          <span className="text-xs font-black">Antene & Sisteme RF</span>
                        </div>
                        <div
                          className={`w-5 h-5 rounded-md flex items-center justify-center text-xs ${
                            selectedScopes.includes("antennas")
                              ? "bg-[#facc15] text-black font-black"
                              : "border border-zinc-300"
                          }`}
                        >
                          {selectedScopes.includes("antennas") && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                      </div>
                      <p className="text-[11px] text-zinc-600 font-medium leading-relaxed">
                        Antene postate, frecvențe, benzi radio și imagini din laborator.
                      </p>
                    </div>

                    {/* Scope 3: Profile */}
                    <div
                      onClick={() => toggleScope("profile")}
                      className={`cursor-pointer p-4 rounded-2xl border transition-all duration-200 flex flex-col justify-between ${
                        selectedScopes.includes("profile")
                          ? "bg-amber-50/70 border-amber-400 text-amber-950 shadow-sm"
                          : "bg-zinc-50 border-zinc-200 text-zinc-600 opacity-60 hover:opacity-100"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-amber-700" />
                          <span className="text-xs font-black">Profil & Social Links</span>
                        </div>
                        <div
                          className={`w-5 h-5 rounded-md flex items-center justify-center text-xs ${
                            selectedScopes.includes("profile")
                              ? "bg-[#facc15] text-black font-black"
                              : "border border-zinc-300"
                          }`}
                        >
                          {selectedScopes.includes("profile") && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                      </div>
                      <p className="text-[11px] text-zinc-600 font-medium leading-relaxed">
                        Bio, avatar, callsign radio, locație, skills și link GitHub/Website.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end">
                  <button
                    type="submit"
                    disabled={isGenerating}
                    className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#facc15] hover:bg-[#eab308] text-black font-black text-sm transition-all duration-200 shadow-md hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 cursor-pointer"
                  >
                    {isGenerating ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Se generează cheia...</span>
                      </>
                    ) : (
                      <>
                        <Key className="w-4 h-4 stroke-[2.5]" />
                        <span>Generează API Key Nou</span>
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* ─── CASETA SPECIALĂ CU CHEIA SECRETĂ (AFIȘATĂ O SINGURĂ DATĂ) ─── */}
              <AnimatePresence>
                {newlyCreatedKey && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    className="mt-8 p-6 rounded-3xl bg-zinc-950 text-white border-2 border-[#facc15] shadow-2xl relative"
                  >
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#facc15]">
                        <AlertTriangle className="w-4 h-4 text-[#facc15]" />
                        <span>Cheie API Nou Generată — Salveaz-o acum!</span>
                      </div>
                      <button
                        onClick={() => setNewlyCreatedKey(null)}
                        className="text-zinc-400 hover:text-white text-xs font-bold px-2 py-1 rounded-lg hover:bg-zinc-800 transition-colors"
                      >
                        Am salvat-o ✕
                      </button>
                    </div>

                    <p className="text-xs text-zinc-300 font-medium mb-4 leading-relaxed">
                      Această cheie este afișată <strong>o singură dată</strong>. Din motive de securitate, nu o vei mai putea vedea ulterior în clar în platformă. Copiaz-o și adaug-o în fișierul <code className="text-[#facc15] bg-zinc-900 px-1.5 py-0.5 rounded font-mono">.env.local</code> al site-ului tău.
                    </p>

                    <div className="p-3.5 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-between gap-3 font-mono text-xs sm:text-sm text-emerald-400 select-all overflow-x-auto">
                      <span className="font-bold tracking-wider">{newlyCreatedKey}</span>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(newlyCreatedKey, "Cheia secretă API")}
                        className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#facc15] hover:bg-[#eab308] text-black font-black text-xs transition-colors cursor-pointer"
                      >
                        {copiedKey ? (
                          <>
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                            <span>Copiat!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copiază Cheia</span>
                          </>
                        )}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 2. TABEL MANAGEMENT CHEI EXISTENTE */}
            <div className="p-6 sm:p-10 rounded-3xl bg-white border border-zinc-200 shadow-sm">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-zinc-100">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-zinc-100 text-zinc-800 border border-zinc-200">
                    <Key className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-zinc-950 tracking-tight">
                      Cheile Tale API Active ({keys.length})
                    </h3>
                    <p className="text-xs text-zinc-500 font-semibold">
                      Gestionează și revocă cheile care au acces la datele tale
                    </p>
                  </div>
                </div>

                <button
                  onClick={fetchKeys}
                  title="Reîncarcă cheile"
                  className="p-2 rounded-xl bg-zinc-50 hover:bg-zinc-100 text-zinc-600 border border-zinc-200 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>

              {loadingKeys ? (
                <div className="py-12 text-center text-zinc-400 text-xs font-bold flex items-center justify-center gap-2">
                  <RefreshCw className="w-4 h-4 animate-spin text-[#facc15]" />
                  <span>Se încarcă cheile API...</span>
                </div>
              ) : keys.length === 0 ? (
                <div className="py-12 text-center text-zinc-500 text-xs sm:text-sm font-semibold">
                  <Key className="w-8 h-8 text-zinc-300 mx-auto mb-3" />
                  <p>Nu ai generat încă nicio cheie API.</p>
                  <p className="text-zinc-400 text-xs mt-1">
                    Completează formularul de mai sus pentru a crea prima ta cheie de sincronizare.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-zinc-100 text-zinc-400 font-black uppercase text-[10px] tracking-wider">
                        <th className="py-3 px-3">Nume & Prefix</th>
                        <th className="py-3 px-3">Permisiuni (Scopes)</th>
                        <th className="py-3 px-3">Creată la</th>
                        <th className="py-3 px-3">Ultima Utilizare</th>
                        <th className="py-3 px-3 text-right">Acțiune</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100 font-medium">
                      {keys.map((k) => (
                        <tr key={k.id} className="hover:bg-zinc-50/60 transition-colors">
                          {/* Nume & Prefix */}
                          <td className="py-4 px-3">
                            <div className="font-black text-zinc-950 text-sm mb-0.5">{k.name}</div>
                            <div className="font-mono text-zinc-500 text-[11px] flex items-center gap-1.5">
                              <span>{k.key_prefix}</span>
                              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" title="Activă" />
                            </div>
                          </td>

                          {/* Scopes */}
                          <td className="py-4 px-3">
                            <div className="flex flex-wrap gap-1">
                              {k.scopes.map((s) => (
                                <span
                                  key={s}
                                  className="px-2 py-0.5 rounded-full bg-amber-100/70 border border-amber-200/80 text-amber-950 text-[10px] font-extrabold uppercase tracking-wide"
                                >
                                  {s}
                                </span>
                              ))}
                            </div>
                          </td>

                          {/* Created */}
                          <td className="py-4 px-3 text-zinc-600 font-semibold whitespace-nowrap">
                            {formatDate(k.created_at)}
                          </td>

                          {/* Last used */}
                          <td className="py-4 px-3 text-zinc-600 font-semibold whitespace-nowrap">
                            {k.last_used_at ? (
                              <span className="text-emerald-700 font-bold flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {formatDate(k.last_used_at)}
                              </span>
                            ) : (
                              <span className="text-zinc-400">Neutilizată încă</span>
                            )}
                          </td>

                          {/* Action */}
                          <td className="py-4 px-3 text-right whitespace-nowrap">
                            <button
                              onClick={() => {
                                triggerHaptic("click");
                                setKeyToDelete(k);
                              }}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-extrabold text-xs transition-colors border border-rose-200/60 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Revocare</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ─── D. GHID RAPID DE UTILIZARE & CODE SNIPPETS ──────────────────── */}
        <div className="mt-14 p-6 sm:p-10 rounded-3xl bg-zinc-950 text-white border border-amber-500/30 shadow-2xl relative overflow-hidden">
          {/* Ambient Glow */}
          <div className="absolute top-0 right-1/4 w-96 h-48 bg-[#facc15]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-zinc-800">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-[#facc15] bg-amber-950/80 border border-amber-800 px-3 py-1 rounded-full mb-2 inline-block">
                DOCUMENTAȚIE & EXEMPLE DE COD
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Cum integrezi API-ul pe site-ul tău personal
              </h3>
            </div>

            <div className="flex items-center gap-2 bg-zinc-900 p-1 rounded-2xl border border-zinc-800 text-xs font-bold">
              <span className="px-3 py-1 text-emerald-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                GET /api/v1/activity
              </span>
            </div>
          </div>

          {/* Selector Taburi Limbaj */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <button
              onClick={() => {
                triggerHaptic("toggle");
                setActiveCodeTab("nextjs");
              }}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                activeCodeTab === "nextjs"
                  ? "bg-[#facc15] text-black shadow-sm"
                  : "bg-zinc-900 text-zinc-400 hover:text-white"
              }`}
            >
              Next.js (App Router)
            </button>

            <button
              onClick={() => {
                triggerHaptic("toggle");
                setActiveCodeTab("react");
              }}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                activeCodeTab === "react"
                  ? "bg-[#facc15] text-black shadow-sm"
                  : "bg-zinc-900 text-zinc-400 hover:text-white"
              }`}
            >
              React / Vite (useEffect)
            </button>

            <button
              onClick={() => {
                triggerHaptic("toggle");
                setActiveCodeTab("vanilla");
              }}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                activeCodeTab === "vanilla"
                  ? "bg-[#facc15] text-black shadow-sm"
                  : "bg-zinc-900 text-zinc-400 hover:text-white"
              }`}
            >
              Vanilla JS (fetch)
            </button>

            <button
              onClick={() => {
                triggerHaptic("toggle");
                setActiveCodeTab("curl");
              }}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                activeCodeTab === "curl"
                  ? "bg-[#facc15] text-black shadow-sm"
                  : "bg-zinc-900 text-zinc-400 hover:text-white"
              }`}
            >
              cURL / Terminal
            </button>

            <button
              onClick={() => {
                triggerHaptic("toggle");
                setActiveCodeTab("json");
              }}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                activeCodeTab === "json"
                  ? "bg-[#facc15] text-black shadow-sm"
                  : "bg-zinc-900 text-zinc-400 hover:text-white"
              }`}
            >
              Exemplu JSON Response
            </button>
          </div>

          {/* Bloc de Cod */}
          <div className="relative rounded-2xl bg-zinc-900/90 border border-zinc-800 p-4 sm:p-6 overflow-x-auto font-mono text-xs text-zinc-200 leading-relaxed">
            {activeCodeTab === "nextjs" && (
              <pre>{`// app/projects/page.tsx (Next.js Server Component)
export default async function PortfolioProjectsPage() {
  const res = await fetch("https://www.reznex.ro/api/v1/activity", {
    headers: {
      Authorization: \`Bearer \${process.env.REZNEX_API_KEY}\`,
    },
    next: { revalidate: 3600 }, // Sincronizare automată la fiecare oră
  });

  const { success, user, data, stats } = await res.json();

  if (!success) {
    return <div>Nu s-au putut prelua datele de pe Reznex.</div>;
  }

  return (
    <section>
      <h1>Proiectele mele ({stats.total_projects})</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data.projects.map((project) => (
          <article key={project.id} className="p-4 border rounded-xl">
            <img src={project.image_url} alt={project.title} />
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <a href={project.url} target="_blank" rel="noreferrer">
              Vezi documentația pe Reznex →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}`}</pre>
            )}

            {activeCodeTab === "react" && (
              <pre>{`// Componentă React / Vite (Client Side)
import { useEffect, useState } from "react";

export function ReznexActivityWidget() {
  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://www.reznex.ro/api/v1/activity", {
      headers: {
        Authorization: "Bearer rzx_live_YOUR_API_KEY_HERE",
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setActivity(data);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Se încarcă activitatea Reznex...</div>;
  if (!activity) return null;

  return (
    <div>
      <h3>Maker: {activity.user.full_name || activity.user.username}</h3>
      <p>Proiecte sincronizate: {activity.stats.total_projects}</p>
      <p>Antene RF active: {activity.stats.total_antennas}</p>
    </div>
  );
}`}</pre>
            )}

            {activeCodeTab === "vanilla" && (
              <pre>{`// Vanilla JavaScript
async function loadReznexData() {
  try {
    const response = await fetch("https://www.reznex.ro/api/v1/activity", {
      method: "GET",
      headers: {
        "Authorization": "Bearer rzx_live_YOUR_API_KEY_HERE",
        "Content-Type": "application/json"
      }
    });

    const data = await response.json();
    console.log("Date primite de la Reznex:", data);
  } catch (error) {
    console.error("Eroare la sincronizare:", error);
  }
}

loadReznexData();`}</pre>
            )}

            {activeCodeTab === "curl" && (
              <pre>{`# Test rapid direct din Terminal / cURL
curl -X GET "https://www.reznex.ro/api/v1/activity" \\
  -H "Authorization: Bearer rzx_live_YOUR_API_KEY_HERE" \\
  -H "Content-Type: application/json"`}</pre>
            )}

            {activeCodeTab === "json" && (
              <pre>{`{
  "success": true,
  "user": {
    "username": "petru_maker",
    "full_name": "Petru Hârjabă",
    "avatar_url": "https://...",
    "bio": "Pasionat de robotică, ESP32 și securitate RF.",
    "callsign": "YO8XYZ",
    "location": "România",
    "github_url": "https://github.com/...",
    "website_url": "https://...",
    "skills": ["ESP32", "PCB Design", "Antene RF", "C++"],
    "community_role": "Maker",
    "profile_url": "https://www.reznex.ro/profile/petru_maker",
    "member_since": "2026-01-15T10:30:00.000Z"
  },
  "stats": {
    "total_projects": 4,
    "total_antennas": 2
  },
  "data": {
    "projects": [
      {
        "id": "uuid-1",
        "title": "ESP32 LoRa Weather Station",
        "slug": "esp32-lora-weather-station",
        "description": "Stație meteo complet autonomă cu panou solar și transmisie pe 868MHz.",
        "category": "Microcontrollere & IoT",
        "components": ["ESP32-S3", "SX1276 LoRa", "BME280"],
        "tags": ["esp32", "lora", "solar"],
        "image_url": "https://...",
        "github_url": "https://github.com/...",
        "likes_count": 14,
        "created_at": "2026-03-12T14:20:00.000Z",
        "url": "https://www.reznex.ro/projects/esp32-lora-weather-station"
      }
    ],
    "antennas": [
      {
        "id": "uuid-2",
        "title": "Antenă Yagi 3 Elemente 144MHz",
        "slug": "antena-yagi-3-elemente-144mhz",
        "description": "Antenă directivă portabilă pentru lucrul pe repetor și sateliți.",
        "images": ["https://..."],
        "location": "Iași, România",
        "frequency": "144-146 MHz",
        "band": "2m VHF",
        "antenna_type": "Yagi-Uda",
        "likes_count": 9,
        "created_at": "2026-04-05T09:15:00.000Z",
        "url": "https://www.reznex.ro/antene/antena-yagi-3-elemente-144mhz"
      }
    ]
  },
  "meta": {
    "api_key_name": "Portofoliul meu Personal",
    "scopes": ["projects", "antennas", "profile"],
    "generated_at": "2026-09-20T19:00:00.000Z",
    "powered_by": "Reznex Maker Platform (https://www.reznex.ro)"
  }
}`}</pre>
            )}
          </div>
        </div>

        {/* ─── E. INSTRUCȚIUNI PAS CU PAS PENTRU SITE-URI PERSONALE ────────── */}
        <div className="mt-14">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-[11px] font-black uppercase tracking-widest text-[#facc15] bg-black px-3.5 py-1 rounded-full mb-3 inline-block shadow-sm">
              GHID DE INTEGRARE
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-zinc-950 tracking-tight">
              Cum funcționează în 3 pași simpli
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Pasul 1 */}
            <div className="p-6 rounded-3xl bg-white border border-zinc-200 shadow-sm relative overflow-hidden flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-2xl bg-[#facc15] text-black font-black flex items-center justify-center mb-4 text-base shadow-sm">
                  1
                </div>
                <h4 className="text-base font-black text-zinc-950 mb-2 tracking-tight">
                  Generezi Cheia API
                </h4>
                <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                  Alegi numele cheii și bifezi ce date vrei să fie vizibile (proiecte, antene, detalii profil).
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-100 text-[11px] font-mono text-zinc-400">
                rzx_live_9f83...4e6a
              </div>
            </div>

            {/* Pasul 2 */}
            <div className="p-6 rounded-3xl bg-white border border-zinc-200 shadow-sm relative overflow-hidden flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-2xl bg-[#facc15] text-black font-black flex items-center justify-center mb-4 text-base shadow-sm">
                  2
                </div>
                <h4 className="text-base font-black text-zinc-950 mb-2 tracking-tight">
                  Salvezi în .env pe site-ul tău
                </h4>
                <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                  Adaugi cheia în fișierul de mediu al proiectului tău (Next.js, Astro, Remix, Hugo, etc.) pentru a o păstra în siguranță.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-100 text-[11px] font-mono text-amber-800 bg-amber-50 px-2 py-1 rounded">
                REZNEX_API_KEY=rzx_live_...
              </div>
            </div>

            {/* Pasul 3 */}
            <div className="p-6 rounded-3xl bg-white border border-zinc-200 shadow-sm relative overflow-hidden flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-2xl bg-[#facc15] text-black font-black flex items-center justify-center mb-4 text-base shadow-sm">
                  3
                </div>
                <h4 className="text-base font-black text-zinc-950 mb-2 tracking-tight">
                  Sincronizare 100% Automată
                </h4>
                <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                  Site-ul tău va prelua automat proiectele din Reznex. Oricând postezi ceva nou pe Reznex, apare și pe portofoliul tău!
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-100 text-[11px] font-bold text-emerald-600 flex items-center gap-1">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
                <span>Zero mentenanță manuală</span>
              </div>
            </div>
          </div>

          {/* ─── CREDITS & PARTNER RECOGNITION (QX ROBOTICS) ──────────────── */}
          <div className="mt-12 p-5 sm:p-6 rounded-3xl bg-white/80 border border-zinc-200/90 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-5 relative overflow-hidden">
            <div className="flex items-center gap-4 text-center sm:text-left">
              <div className="relative w-12 h-12 rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800 p-1.5 shrink-0 shadow-sm flex items-center justify-center">
                <Image
                  src="/quixilir.png"
                  alt="QX Robotics"
                  width={44}
                  height={44}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-900 bg-[#facc15]/30 border border-[#facc15]/50 px-2 py-0.5 rounded-full">
                    Mulțumiri Speciale
                  </span>
                  <span className="text-xs font-black text-zinc-950">QX Robotics</span>
                </div>
                <p className="text-xs text-zinc-600 font-medium leading-relaxed">
                  Mulțumim partenerului nostru <strong>QX Robotics</strong> pentru ideea și viziunea din spatele integrării acestui sistem de sincronizare API.
                </p>
              </div>
            </div>

            <Link
              href="/parteneri"
              onClick={() => triggerHaptic("click")}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-zinc-100 hover:bg-zinc-200/80 text-zinc-900 font-black text-xs transition-colors shrink-0 border border-zinc-200 shadow-sm"
            >
              <span>Partener Reznex</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </main>

      {/* ─── MODAL CONFIRMARE REVOCARE / ȘTERGERE ──────────────────────────── */}
      <AnimatePresence>
        {keyToDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="p-6 sm:p-8 rounded-3xl bg-white text-zinc-950 max-w-md w-full border border-zinc-200 shadow-2xl relative"
            >
              <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-800 flex items-center justify-center mb-4 border border-rose-200">
                <AlertTriangle className="w-6 h-6 text-rose-600" />
              </div>

              <h3 className="text-xl font-black text-zinc-950 tracking-tight mb-2">
                Revoci cheia „{keyToDelete.name}”?
              </h3>

              <p className="text-xs text-zinc-600 font-medium leading-relaxed mb-6">
                Site-urile sau aplicațiile care folosesc această cheie ({keyToDelete.key_prefix}) nu vor mai putea sincroniza datele de pe Reznex. Această acțiune este ireversibilă.
              </p>

              <div className="flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setKeyToDelete(null)}
                  className="px-5 py-2.5 rounded-full text-xs font-black text-zinc-700 hover:bg-zinc-100 transition-colors cursor-pointer"
                >
                  Anulează
                </button>

                <button
                  type="button"
                  onClick={handleRevokeKey}
                  disabled={isDeleting}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-black text-xs transition-colors shadow-md cursor-pointer disabled:opacity-50"
                >
                  {isDeleting ? "Se revocă..." : "Revocă Cheia"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
