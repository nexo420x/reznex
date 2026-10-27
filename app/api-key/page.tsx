"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, MotionConfig, type Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { useTranslations, useLocale } from "@/context/LocaleContext";
import { useToast } from "@/context/ToastContext";
import { triggerHaptic } from "@/lib/audio-haptics";
import type { ApiScope } from "@/lib/api-key";
import {
  Key, Copy, Check, Trash2, ShieldCheck, AlertTriangle, Radio, FolderOpen, User, LogIn, UserPlus, ChevronRight, RefreshCw,
} from "lucide-react";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans" });

interface ApiKeyItem {
  id: string;
  name: string;
  key_prefix: string;
  scopes: string[];
  is_active: boolean;
  last_used_at: string | null;
  created_at: string;
}

type CodeTab = "nextjs" | "react" | "vanilla" | "curl" | "json";

/* Tokens: pagină #fbfbfd, suprafețe #f5f5f7, galben doar pentru acțiunea principală. */
const APPLE_EASE: [number, number, number, number] = [0.28, 0.11, 0.32, 1];
const EASE = "ease-[cubic-bezier(0.28,0.11,0.32,1)]";
const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950";
const PRESS = `transition-[transform,background-color,box-shadow,color] duration-200 ${EASE} active:scale-[0.97] active:duration-75`;
const PRIMARY_BTN = `inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#facc15] px-7 text-[15px] font-medium tracking-[-0.01em] text-zinc-950 [@media(hover:hover)]:hover:bg-[#eab308] disabled:cursor-wait disabled:opacity-60 ${PRESS} ${FOCUS}`;
const SECONDARY_BTN = `inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#f5f5f7] dark:bg-[#18181b] border border-transparent dark:border-white/[0.08] px-7 text-[15px] font-medium text-zinc-950 dark:text-white dark:text-white [@media(hover:hover)]:hover:bg-[#ebebef] dark:[@media(hover:hover)]:hover:bg-[#222227] ${PRESS} ${FOCUS}`;
const CARD = "rounded-[32px] bg-white dark:bg-[#121215] p-6 shadow-[0_30px_80px_-50px_rgba(24,24,27,0.25)] dark:shadow-none ring-1 ring-black/[0.06] dark:ring-white/[0.08] sm:rounded-[40px] sm:p-10";
const LABEL = "mb-2 block text-[13px] font-semibold tracking-[-0.01em] text-zinc-900 dark:text-zinc-200";
const H2 = "text-[clamp(1.5rem,3vw,2rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-zinc-950 dark:text-white [text-wrap:balance]";
const SECTION = "mt-20 sm:mt-28";

const heroContainer: Variants = { hidden: {}, visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } } };
const heroItem: Variants = { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: APPLE_EASE } } };

const CODE: Record<CodeTab, string> = {
  nextjs: `// app/projects/page.tsx (Next.js Server Component)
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
}`,
  react: `// Componentă React / Vite (Client Side)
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
}`,
  vanilla: `// Vanilla JavaScript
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

loadReznexData();`,
  curl: `# Test rapid direct din Terminal / cURL
curl -X GET "https://www.reznex.ro/api/v1/activity" \\
  -H "Authorization: Bearer rzx_live_YOUR_API_KEY_HERE" \\
  -H "Content-Type: application/json"`,
  json: `{
  "success": true,
  "user": {
    "username": "nume_utilizator",
    "full_name": "Nume complet",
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
}`,
};

const CODE_TABS: { id: CodeTab; label: string }[] = [
  { id: "nextjs", label: "Next.js" },
  { id: "react", label: "React / Vite" },
  { id: "vanilla", label: "Vanilla JS" },
  { id: "curl", label: "cURL" },
  { id: "json", label: "JSON" },
];

export default function ApiKeyPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => (locale === "en" ? en : ro);
  const { user, loading: authLoading } = useAuth();
  const toast = useToast();

  const [keys, setKeys] = useState<ApiKeyItem[]>([]);
  const [loadingKeys, setLoadingKeys] = useState<boolean>(true);
  const [keyName, setKeyName] = useState<string>("Portofoliul meu Personal");
  const [selectedScopes, setSelectedScopes] = useState<ApiScope[]>(["projects", "antennas", "profile"]);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  // Cheia nou generată se afișează o singură dată
  const [newlyCreatedKey, setNewlyCreatedKey] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [activeCodeTab, setActiveCodeTab] = useState<CodeTab>("nextjs");

  const [keyToDelete, setKeyToDelete] = useState<ApiKeyItem | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  useEffect(() => () => { if (copyTimer.current) clearTimeout(copyTimer.current); }, []);

  // ─── 1. Preluarea cheilor ────────────────────────────────────────────
  const fetchKeys = useCallback(async () => {
    if (!user) return;
    setLoadingKeys(true);
    try {
      const res = await fetch("/api/user/api-keys");
      const data = await res.json();
      if (res.ok && data.keys) setKeys(data.keys);
      else console.error("Error fetching keys:", data.error);
    } catch (err) {
      console.error("Fetch keys error:", err);
    } finally {
      setLoadingKeys(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) fetchKeys();
  }, [user, fetchKeys]);

  // ─── 2. Generare ─────────────────────────────────────────────────────
  const handleGenerateKey = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyName.trim()) {
      toast.error(tr("Eroare", "Error"), tr("Te rugăm să introduci un nume descriptiv pentru cheie.", "Enter a descriptive name for the key."));
      return;
    }
    if (selectedScopes.length === 0) {
      toast.error(tr("Eroare", "Error"), tr("Trebuie să bifezi cel puțin o permisiune (scope).", "Select at least one permission (scope)."));
      return;
    }

    setIsGenerating(true);
    triggerHaptic("click");

    try {
      const res = await fetch("/api/user/api-keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: keyName.trim(), scopes: selectedScopes }),
      });
      const data = await res.json();

      if (res.ok && data.apiKey) {
        triggerHaptic("success");
        setNewlyCreatedKey(data.apiKey);
        toast.success(tr("Cheie generată cu succes!", "Key created!"), tr("Copiaz-o acum într-un loc sigur.", "Copy it now and store it somewhere safe."));
        setKeyName("Portofoliu " + (keys.length + 2));
        fetchKeys();
      } else {
        triggerHaptic("error");
        toast.error(tr("Eroare la generare", "Could not create key"), data.error || tr("Nu s-a putut genera cheia.", "The key could not be created."));
      }
    } catch {
      triggerHaptic("error");
      toast.error(tr("Eroare de conexiune", "Connection error"), tr("A apărut o problemă la comunicarea cu serverul.", "There was a problem reaching the server."));
    } finally {
      setIsGenerating(false);
    }
  };

  // ─── 3. Revocare ─────────────────────────────────────────────────────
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
        toast.success(tr("Cheie revocată", "Key revoked"), tr("Cheia API a fost ștearsă definitiv.", "The API key was permanently deleted."));
        setKeys((prev) => prev.filter((k) => k.id !== keyToDelete.id));
        setKeyToDelete(null);
      } else {
        triggerHaptic("error");
        toast.error(tr("Eroare", "Error"), data.error || tr("Nu s-a putut revoca cheia.", "The key could not be revoked."));
      }
    } catch {
      triggerHaptic("error");
      toast.error(tr("Eroare", "Error"), tr("A apărut o problemă la ștergere.", "Something went wrong while deleting."));
    } finally {
      setIsDeleting(false);
    }
  };

  // ─── 4. Scopes ───────────────────────────────────────────────────────
  const toggleScope = (scope: ApiScope) => {
    triggerHaptic("toggle");
    setSelectedScopes((prev) => (prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope]));
  };

  // ─── 5. Copiere ──────────────────────────────────────────────────────
  const copyToClipboard = async (text: string, label: string, id: string) => {
    triggerHaptic("click");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      toast.success(tr("Copiat în clipboard!", "Copied to clipboard!"), label);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopiedId(null), 2500);
    } catch {
      toast.error(tr("Nu am putut copia", "Could not copy"), tr("Selectează textul manual și copiază-l.", "Select the text manually and copy it."));
    }
  };

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return t("common.never", "Niciodată");
    try {
      return new Date(dateStr).toLocaleDateString(locale === "en" ? "en-GB" : "ro-RO", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
    } catch {
      return dateStr;
    }
  };

  // Modal: Escape, blocare scroll
  useEffect(() => {
    if (!keyToDelete) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && !isDeleting) setKeyToDelete(null); };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [keyToDelete, isDeleting]);

  const scopeTiles: { id: ApiScope; Icon: typeof FolderOpen; title: string; desc: string }[] = [
    { id: "projects", Icon: FolderOpen, title: tr("Proiecte hardware", "Hardware projects"), desc: tr("Scheme, componente, categorii și cod sursă publicate de tine.", "Your published schematics, components, categories, and source code.") },
    { id: "antennas", Icon: Radio, title: tr("Antene și sisteme RF", "Antennas & RF systems"), desc: tr("Antene postate, frecvențe, benzi radio și imagini din laborator.", "Your antennas, frequencies, radio bands, and lab photos.") },
    { id: "profile", Icon: User, title: tr("Profil și linkuri", "Profile & social links"), desc: tr("Bio, avatar, callsign radio, locație, skills și link GitHub/Website.", "Your bio, avatar, radio callsign, location, skills, and GitHub or website links.") },
  ];

  const steps = [
    { n: "1", title: tr("Generezi cheia API", "Generate your API key"), text: tr("Alegi numele cheii și bifezi ce date vrei să fie vizibile (proiecte, antene, detalii profil).", "Choose a name for the key and select which data to share: projects, antennas, and profile details."), foot: <span className="font-mono">rzx_live_9f83…4e6a</span> },
    { n: "2", title: tr("O salvezi în .env", "Add it to your .env file"), text: tr("Adaugi cheia în fișierul de mediu al proiectului tău (Next.js, Astro, Remix, Hugo, etc.) pentru a o păstra în siguranță.", "Store the key in your project’s environment file (Next.js, Astro, Remix, Hugo, and more) to keep it secure."), foot: <span className="font-mono">REZNEX_API_KEY=rzx_live_…</span> },
    { n: "3", title: tr("Sincronizare automată", "Automatic sync"), text: tr("Site-ul tău preia automat proiectele din Reznex. Oricând postezi ceva nou pe Reznex, apare și pe portofoliul tău.", "Your site pulls projects from Reznex automatically. Whenever you publish something new, it shows up in your portfolio too."), foot: <span className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />{tr("Zero mentenanță manuală", "No manual upkeep")}</span> },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`${inter.variable} relative min-h-screen overflow-x-clip bg-[#fbfbfd] dark:bg-[#09090b] text-zinc-950 dark:text-white antialiased selection:bg-[#facc15] selection:text-black`}
        style={{ fontFamily: "-apple-system, BlinkMacSystemFont, var(--font-sans), 'Segoe UI', system-ui, sans-serif" }}
      >
        <Navbar />

        <main className="mx-auto w-full max-w-[980px] px-5 pb-24 pt-32 sm:px-8 sm:pb-32 sm:pt-44">
          {/* Hero */}
          <motion.div variants={heroContainer} initial="hidden" animate="visible" className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <motion.p variants={heroItem} className="text-[15px] font-semibold tracking-[-0.01em] text-zinc-500 dark:text-zinc-400">
              {tr("Sincronizare automată Reznex", "Automatic Reznex sync")}
            </motion.p>
            <motion.h1 variants={heroItem} className="mt-3 [font-size:clamp(2.5rem,7vw,4.75rem)] font-semibold leading-[1.04] tracking-[-0.04em] [text-wrap:balance]">
              {t("apiKey.title", "Conectează-ți proiectele Reznex cu")}
              <span className="block text-zinc-400 dark:text-zinc-400">{tr("site-ul tău.", "your website.")}</span>
            </motion.h1>
            <motion.p variants={heroItem} className="mt-6 max-w-[34rem] [font-size:clamp(1.0625rem,2vw,1.25rem)] leading-[1.5] text-zinc-600 dark:text-zinc-400 [text-wrap:pretty]">
              {tr("Generează un API Key personal și afișează automat proiectele tale de electronică, antenele RF și profilul direct pe portofoliul tău, fără să le mai adaugi manual de două ori.", "Create a personal API key to automatically show your electronics projects, RF antennas, and profile on your own portfolio, without entering everything twice.")}
            </motion.p>
          </motion.div>

          {/* Explicație */}
          <section aria-labelledby="what-title" className="mt-14 rounded-[32px] bg-[#f5f5f7] dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] p-6 sm:mt-20 sm:rounded-[40px] sm:p-10">
            <h2 id="what-title" className={H2}>{tr("Ce este un API Key și cu ce te ajută?", "What is an API key, and what can you do with it?")}</h2>
            <p className="mt-3 max-w-2xl text-[16px] leading-[1.55] text-zinc-600 dark:text-zinc-400 sm:text-[17px] [text-wrap:pretty]">
              {tr("Un ", "An ")}<strong className="font-semibold text-zinc-900 dark:text-white">API key</strong>{tr(" este o cheie secretă care face legătura sigură între contul tău Reznex și site-ul sau portofoliul tău extern. De fiecare dată când publici un proiect nou sau o antenă pe Reznex, acestea se vor actualiza automat și pe site-ul tău prin intermediul API-ului nostru public, oferindu-ți un portofoliu viu și dinamic.", " securely connects your Reznex account to an external website or portfolio. Whenever you publish a project or antenna on Reznex, it can appear on your site automatically through our public API, keeping your portfolio up to date.")}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {[tr("CORS activ", "CORS enabled"), tr("Citire read-only", "Read-only access"), tr("Criptare SHA-256", "SHA-256 encryption")].map((label) => (
                <li key={label} className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white dark:bg-[#18181b] border border-zinc-200/60 dark:border-white/[0.08] px-3.5 text-[13px] font-medium text-zinc-700 dark:text-zinc-300 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
                  <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-300 " strokeWidth={1.75} aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </section>

          {/* Neautentificat */}
          {!authLoading && !user && (
            <section className={`${CARD} mx-auto mt-14 max-w-2xl text-center sm:mt-20`}>
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-[18px] bg-[#f5f5f7] dark:bg-[#18181b] text-zinc-900 dark:text-white">
                <Key className="h-7 w-7" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h2 className="mt-6 text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.03em] [text-wrap:balance]">
                {tr("Trebuie să fii autentificat pentru a genera o cheie API", "Sign in to generate an API key")}
              </h2>
              <p className="mx-auto mt-3 max-w-md text-[16px] leading-[1.5] text-zinc-600 dark:text-zinc-400">
                {tr("Conectează-te la contul tău Reznex pentru a accesa panoul de configurare a cheilor și a-ți conecta portofoliul extern.", "Sign in to Reznex to manage your API keys and connect your external portfolio.")}
              </p>
              <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <Link href="/login?redirect=/api-key" onClick={() => triggerHaptic("click")} className={PRIMARY_BTN}>
                  <LogIn size={17} aria-hidden="true" />
                  {tr("Autentificare", "Sign in")}
                </Link>
                <Link href="/register" onClick={() => triggerHaptic("click")} className={SECONDARY_BTN}>
                  <UserPlus size={17} aria-hidden="true" />
                  {tr("Creează cont gratuit", "Create a free account")}
                </Link>
              </div>
            </section>
          )}

          {/* Autentificat */}
          {!authLoading && user && (
            <div className="mt-14 space-y-5 sm:mt-20">
              <section aria-labelledby="generate-title" className={CARD}>
                <h2 id="generate-title" className={H2}>{tr("Generează o cheie API nouă", "Generate a new API key")}</h2>
                <p className="mt-2 text-[16px] leading-[1.5] text-zinc-600 dark:text-zinc-400">{tr("Alege numele și datele pe care le expune această cheie.", "Choose a name and the data this key can access.")}</p>

                <form onSubmit={handleGenerateKey} className="mt-8 space-y-7">
                  <div>
                    <label htmlFor="key-name" className={LABEL}>{tr("Nume cheie (ex: Site personal, Portofoliu Astro, CV)", "Key name (e.g. Personal site, Astro portfolio, CV)")}</label>
                    <input
                      id="key-name"
                      type="text"
                      value={keyName}
                      onChange={(e) => setKeyName(e.target.value)}
                      placeholder="Ex: Portofoliul meu Next.js"
                      maxLength={50}
                      autoComplete="off"
                      className="h-12 w-full rounded-2xl bg-[#f5f5f7] dark:bg-[#18181b] border border-zinc-200/80 dark:border-white/[0.08] px-4 text-[16px] text-zinc-950 dark:text-white outline-none transition-[background-color,box-shadow] duration-200 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:bg-white dark:focus:bg-[#1f1f23] focus:ring-2 focus:ring-zinc-950 dark:focus:ring-white/20"
                    />
                  </div>

                  <fieldset>
                    <legend className={LABEL}>{tr("Permisiuni: ce poate citi această cheie", "Permissions: what this key can read")}</legend>
                    <div className="grid gap-3 sm:grid-cols-3">
                      {scopeTiles.map(({ id, Icon, title, desc }) => {
                        const on = selectedScopes.includes(id);
                        return (
                          <button
                            key={id}
                            type="button"
                            role="checkbox"
                            aria-checked={on}
                            onClick={() => toggleScope(id)}
                            className={`flex flex-col rounded-[22px] p-4 text-left ${PRESS} ${FOCUS} ${on ? "bg-white dark:bg-[#18181b] ring-2 ring-zinc-950 dark:ring-[#facc15]" : "bg-[#f5f5f7] dark:bg-[#18181b]/50 border border-transparent dark:border-white/[0.06] [@media(hover:hover)]:hover:bg-[#ebebef] dark:[@media(hover:hover)]:hover:bg-[#18181b]"}`}
                          >
                            <span className="flex items-center justify-between">
                              <span className={`flex h-9 w-9 items-center justify-center rounded-[11px] ${on ? "bg-[#f5f5f7] dark:bg-[#27272a]" : "bg-white dark:bg-[#27272a] shadow-[0_1px_2px_rgba(0,0,0,0.05)]"} text-zinc-900 dark:text-white`}>
                                <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                              </span>
                              <span className={`flex h-6 w-6 items-center justify-center rounded-full transition-colors duration-200 ${on ? "bg-zinc-950 dark:bg-white text-white dark:text-zinc-950" : "ring-1 ring-inset ring-zinc-300 dark:ring-white/20"}`}>
                                {on && <Check size={14} strokeWidth={3} aria-hidden="true" />}
                              </span>
                            </span>
                            <span className="mt-4 text-[15px] font-semibold tracking-[-0.01em] text-zinc-950 dark:text-amber-200 dark:text-white">{title}</span>
                            <span className="mt-1 text-[13px] leading-[1.45] text-zinc-600 dark:text-zinc-400">{desc}</span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="flex sm:justify-end">
                    <button type="submit" disabled={isGenerating} className={`${PRIMARY_BTN} w-full sm:w-auto`}>
                      {isGenerating ? (<><RefreshCw className="h-4 w-4 animate-spin" aria-hidden="true" />{tr("Se generează cheia...", "Generating key...")}</>) : (<><Key className="h-4 w-4" strokeWidth={2} aria-hidden="true" />{tr("Generează cheia", "Generate key")}</>)}
                    </button>
                  </div>
                </form>

                <AnimatePresence>
                  {newlyCreatedKey && (
                    <motion.div
                      role="status"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.5, ease: APPLE_EASE }}
                      className="mt-8 rounded-[28px] bg-[#fff8db] dark:bg-[#1c1911] p-5 ring-1 ring-[#facc15]/60 dark:ring-[#facc15]/30 sm:p-7"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <p className="flex items-center gap-2 text-[15px] font-semibold tracking-[-0.01em] text-zinc-950 dark:text-amber-200">
                          <AlertTriangle className="h-[18px] w-[18px] shrink-0" strokeWidth={1.75} aria-hidden="true" />
                          {tr("Cheie nouă: salveaz-o acum", "New key: save it now")}
                        </p>
                        <button type="button" onClick={() => setNewlyCreatedKey(null)} className={`shrink-0 rounded-full px-3 py-1.5 text-[13px] font-medium text-zinc-700 [@media(hover:hover)]:hover:bg-black/5  dark:text-zinc-200 ${PRESS} ${FOCUS}`}>
                          {tr("Am salvat-o", "I’ve saved it")}
                        </button>
                      </div>

                      <p className="mt-2 text-[14px] leading-[1.5] text-zinc-700 dark:text-zinc-300">
                        {tr("Această cheie este afișată ", "This key is shown ")}<strong className="font-semibold">{tr("o singură dată", "only once")}</strong>{tr(". Din motive de securitate, nu o vei mai putea vedea ulterior în clar în platformă. Copiaz-o și adaug-o în fișierul ", ". For security, you won’t be able to view it again in Reznex. Copy it and add it to your website’s ")}<code className="rounded bg-black/[0.06] px-1.5 py-0.5 font-mono text-[13px]">.env.local</code>{tr(" al site-ului tău.", " file.")}
                      </p>

                      <div className="mt-4 flex flex-col gap-3 rounded-2xl bg-zinc-950 dark:bg-[#0c0c0e] border border-zinc-800 dark:border-white/[0.08] p-3 sm:flex-row sm:items-center sm:pl-5">
                        <code className="min-w-0 flex-1 select-all overflow-x-auto whitespace-nowrap px-2 py-1 font-mono text-[13px] text-emerald-400 sm:px-0 sm:text-[14px]">{newlyCreatedKey}</code>
                        <button type="button" onClick={() => copyToClipboard(newlyCreatedKey, tr("Cheia secretă API", "Secret API key"), "secret")} className={`inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#facc15] px-5 text-[14px] font-medium text-zinc-950 [@media(hover:hover)]:hover:bg-[#eab308] ${PRESS} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}>
                          {copiedId === "secret" ? (<><Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />{tr("Copiat", "Copied")}</>) : (<><Copy className="h-4 w-4" aria-hidden="true" />{tr("Copiază cheia", "Copy key")}</>)}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </section>

              {/* Chei existente */}
              <section aria-labelledby="keys-title" className={CARD}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 id="keys-title" className={H2}>{tr("Cheile tale active", "Your active API keys")} <span className="text-zinc-400 tabular-nums">{keys.length}</span></h2>
                    <p className="mt-2 text-[16px] leading-[1.5] text-zinc-600 dark:text-zinc-400">{tr("Gestionează și revocă cheile care au acces la datele tale.", "Manage and revoke keys that can access your data.")}</p>
                  </div>
                  <button type="button" onClick={fetchKeys} aria-label={tr("Reîncarcă cheile", "Refresh keys")} title={tr("Reîncarcă cheile", "Refresh keys")} className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f5f5f7] dark:bg-[#18181b] text-zinc-700 dark:text-zinc-300 border border-zinc-200/60 dark:border-white/[0.08] [@media(hover:hover)]:hover:bg-[#ebebef] dark:[@media(hover:hover)]:hover:bg-[#202024] ${PRESS} ${FOCUS}`}>
                    <RefreshCw className={`h-4 w-4 ${loadingKeys ? "animate-spin" : ""}`} aria-hidden="true" />
                  </button>
                </div>

                {loadingKeys && keys.length === 0 ? (
                  <div role="status" aria-label={tr("Se încarcă cheile API...", "Loading API keys...")} className="mt-8 space-y-3">
                    {[0, 1].map((i) => <div key={i} className="h-24 animate-pulse rounded-[22px] bg-[#f5f5f7] motion-reduce:animate-none dark:bg-zinc-900" />)}
                  </div>
                ) : keys.length === 0 ? (
                  <div className="mt-8 rounded-[24px] bg-[#f5f5f7] dark:bg-[#18181b] border border-zinc-200/80 dark:border-white/[0.08] px-6 py-12 text-center">
                    <Key className="mx-auto h-8 w-8 text-zinc-400" strokeWidth={1.5} aria-hidden="true" />
                    <p className="mt-4 text-[17px] font-semibold tracking-[-0.015em]">{tr("Nu ai generat încă nicio cheie API.", "You haven’t created any API keys yet.")}</p>
                    <p className="mt-1 text-[15px] text-zinc-600 dark:text-zinc-400">{tr("Completează formularul de mai sus pentru a crea prima ta cheie de sincronizare.", "Use the form above to create your first sync key.")}</p>
                  </div>
                ) : (
                  <ul className="mt-8 divide-y divide-zinc-200/80 dark:divide-white/[0.08]">
                    {keys.map((k) => (
                      <li key={k.id} className="flex flex-col gap-4 py-5 first:pt-0 last:pb-0 md:flex-row md:items-center md:gap-8">
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[17px] font-semibold tracking-[-0.015em]">{k.name}</p>
                          <p className="mt-1 flex items-center gap-2 font-mono text-[13px] text-zinc-500 dark:text-zinc-400">
                            <span className="truncate">{k.key_prefix}</span>
                            <span className="inline-flex shrink-0 items-center gap-1.5 font-sans text-[12px] font-medium text-emerald-700 dark:text-emerald-300 ">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                              {tr("Activă", "Active")}
                            </span>
                          </p>
                          <ul className="mt-3 flex flex-wrap gap-1.5">
                            {k.scopes.map((s) => (
                              <li key={s} className="rounded-full bg-[#f5f5f7] dark:bg-[#18181b] border border-transparent dark:border-white/[0.08] px-2.5 py-1 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">{s}</li>
                            ))}
                          </ul>
                        </div>

                        <dl className="grid grid-cols-2 gap-4 text-[13px] md:block md:w-52 md:space-y-2">
                          <div>
                            <dt className="text-zinc-500 dark:text-zinc-400">{tr("Creată la", "Created")}</dt>
                            <dd className="mt-0.5 font-medium text-zinc-900 dark:text-white">{formatDate(k.created_at)}</dd>
                          </div>
                          <div>
                            <dt className="text-zinc-500 dark:text-zinc-400">{tr("Ultima utilizare", "Last used")}</dt>
                            <dd className={`mt-0.5 font-medium ${k.last_used_at ? "text-zinc-900 dark:text-zinc-100 " : "text-zinc-400"}`}>{k.last_used_at ? formatDate(k.last_used_at) : tr("Neutilizată încă", "Not used yet")}</dd>
                          </div>
                        </dl>

                        <button
                          type="button"
                          onClick={() => { triggerHaptic("click"); setKeyToDelete(k); }}
                          className={`inline-flex h-11 items-center justify-center gap-2 rounded-full bg-rose-50 px-5 text-[14px] font-medium text-rose-700 [@media(hover:hover)]:hover:bg-rose-100 md:shrink-0  dark:bg-rose-950/30 dark:text-rose-300 ${PRESS} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600`}
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                          {tr("Revocare", "Revoke")}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </div>
          )}

          {/* Documentație */}
          <section aria-labelledby="docs-title" className={SECTION}>
            <p className="text-[15px] font-semibold tracking-[-0.01em] text-zinc-500 dark:text-zinc-400">{tr("Documentație și exemple de cod", "Documentation & code examples")}</p>
            <h2 id="docs-title" className="mt-2 text-[clamp(2rem,4.5vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] [text-wrap:balance]">
              {tr("Cum integrezi API-ul pe site-ul tău", "How to add the API to your website")}
            </h2>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex h-10 items-center gap-2 rounded-full bg-[#f5f5f7] dark:bg-[#18181b] border border-zinc-200/60 dark:border-white/[0.08] pl-4 pr-1.5 font-mono text-[13px] text-zinc-800 dark:text-zinc-200">
                GET /api/v1/activity
                <button type="button" onClick={() => copyToClipboard("https://www.reznex.ro/api/v1/activity", tr("Endpoint-ul API", "API endpoint"), "endpoint")} aria-label={tr("Copiază endpoint-ul", "Copy endpoint")} className={`flex h-7 w-7 items-center justify-center rounded-full text-zinc-500 [@media(hover:hover)]:hover:bg-black/5 [@media(hover:hover)]:hover:text-zinc-950  dark:text-zinc-400 ${PRESS} ${FOCUS}`}>
                  {copiedId === "endpoint" ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-300 " aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                </button>
              </span>
            </div>

            <div role="tablist" aria-label={tr("Limbaj", "Language")} className="no-scrollbar -mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
              {CODE_TABS.map(({ id, label }) => {
                const active = id === activeCodeTab;
                return (
                  <button
                    key={id}
                    id={`tab-${id}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls="code-panel"
                    onClick={() => { triggerHaptic("toggle"); setActiveCodeTab(id); }}
                    className={`h-9 shrink-0 rounded-full px-4 text-[14px] font-medium ${PRESS} ${FOCUS} ${active ? "bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 shadow-sm" : "bg-[#f5f5f7] dark:bg-[#18181b] text-zinc-700 dark:text-zinc-300 border border-transparent dark:border-white/[0.06] [@media(hover:hover)]:hover:bg-[#ebebef] dark:[@media(hover:hover)]:hover:bg-[#202024]"}`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div id="code-panel" role="tabpanel" aria-labelledby={`tab-${activeCodeTab}`} className="relative mt-4 overflow-hidden rounded-[24px] bg-zinc-950 dark:bg-[#0c0c0e] border border-zinc-800 dark:border-white/[0.08] sm:rounded-[28px]">
              <button type="button" onClick={() => copyToClipboard(CODE[activeCodeTab], tr("Exemplul de cod", "Code example"), "snippet")} className={`absolute right-3 top-3 z-10 inline-flex h-9 items-center gap-1.5 rounded-full bg-white/10 px-3.5 text-[13px] font-medium text-zinc-100 [@media(hover:hover)]:hover:bg-white/20  dark:bg-zinc-900/10  dark:[@media(hover:hover)]:hover:bg-zinc-800 ${PRESS} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}>
                {copiedId === "snippet" ? (<><Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />{tr("Copiat", "Copied")}</>) : (<><Copy className="h-3.5 w-3.5" aria-hidden="true" />{tr("Copiază", "Copy")}</>)}
              </button>
              <pre tabIndex={0} className="max-h-[32rem] overflow-auto p-5 pt-14 font-mono text-[12.5px] leading-[1.65] text-zinc-200 focus-visible:outline-none sm:p-7 sm:pt-14 sm:text-[13px]">{CODE[activeCodeTab]}</pre>
            </div>
          </section>

          {/* Pași */}
          <section aria-labelledby="steps-title" className={SECTION}>
            <div className="mx-auto max-w-xl text-center">
              <p className="text-[15px] font-semibold tracking-[-0.01em] text-zinc-500 dark:text-zinc-400">{tr("Ghid de integrare", "Integration guide")}</p>
              <h2 id="steps-title" className="mt-2 text-[clamp(2rem,4.5vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] [text-wrap:balance]">
                {tr("Cum funcționează, în 3 pași", "How it works, in 3 steps")}
              </h2>
            </div>

            <ol className="mt-10 grid gap-4 md:grid-cols-3">
              {steps.map((s) => (
                <li key={s.n} className="flex flex-col justify-between rounded-[28px] bg-[#f5f5f7] dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] p-6 sm:p-7">
                  <div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-white dark:bg-[#18181b] text-zinc-900 dark:text-white border border-transparent dark:border-white/[0.08] text-[17px] font-semibold tabular-nums shadow-[0_1px_2px_rgba(0,0,0,0.06)]">{s.n}</span>
                    <h3 className="mt-5 text-[19px] font-semibold leading-tight tracking-[-0.02em]">{s.title}</h3>
                    <p className="mt-2 text-[15px] leading-[1.5] text-zinc-600 dark:text-zinc-400 dark:text-zinc-400">{s.text}</p>
                  </div>
                  <p className="mt-6 overflow-x-auto whitespace-nowrap border-t border-zinc-200 dark:border-white/[0.08] pt-4 text-[12px] font-medium text-zinc-500 dark:text-zinc-400">{s.foot}</p>
                </li>
              ))}
            </ol>

            {/* Mulțumiri partener */}
            <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-[28px] bg-white dark:bg-[#121215] p-5 ring-1 ring-black/[0.06] dark:ring-white/[0.08] sm:flex-row sm:items-center sm:p-6">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-zinc-950 p-2">
                  <Image src="/quixilir.png" alt="QX Robotics" width={44} height={44} className="h-full w-full object-contain" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold text-zinc-500 dark:text-zinc-400">{tr("Mulțumiri speciale", "Special thanks")}</p>
                  <p className="mt-0.5 text-[15px] leading-[1.45] text-zinc-700 dark:text-zinc-300">
                    {tr("Mulțumim partenerului nostru ", "Thanks to our partner ")}<strong className="font-semibold text-zinc-950 dark:text-white">QX Robotics</strong>{tr(" pentru ideea și viziunea din spatele integrării acestui sistem de sincronizare API.", " for the idea and vision behind this API sync integration.")}
                  </p>
                </div>
              </div>
              <Link href="/parteneri" onClick={() => triggerHaptic("click")} className={`group inline-flex shrink-0 items-center rounded-md text-[15px] font-medium text-zinc-950 dark:text-white ${FOCUS}`}>
                {tr("Partener Reznex", "Reznex partner")}
                <ChevronRight size={18} strokeWidth={2} className={`ml-0.5 transition-transform duration-200 ${EASE} group-hover:translate-x-0.5`} aria-hidden="true" />
              </Link>
            </div>
          </section>
        </main>

        {/* Revocare: bottom sheet pe telefon, dialog pe desktop */}
        <AnimatePresence>
          {keyToDelete && (
            <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: APPLE_EASE }}
                onClick={() => { if (!isDeleting) setKeyToDelete(null); }}
                aria-hidden="true"
                className="absolute inset-0 bg-zinc-950/40 backdrop-blur-sm [@media(prefers-reduced-transparency:reduce)]:bg-zinc-950/70 [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none"
              />
              <motion.div
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="revoke-title"
                aria-describedby="revoke-desc"
                initial={{ opacity: 0, y: 48 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 48 }}
                transition={{ duration: 0.5, ease: APPLE_EASE }}
                className="relative w-full max-w-md rounded-t-[32px] bg-white dark:bg-[#121215] border border-transparent dark:border-white/[0.08] p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.35)] sm:rounded-[32px] sm:p-8"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 dark:bg-rose-950/30 dark:text-rose-300 ">
                  <AlertTriangle className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <h2 id="revoke-title" className="mt-5 text-[1.5rem] font-semibold leading-[1.15] tracking-[-0.03em]">
                  {tr("Revoci cheia „", "Revoke key “")}{keyToDelete.name}{"”?"}
                </h2>
                <p id="revoke-desc" className="mt-2 text-[15px] leading-[1.5] text-zinc-600 dark:text-zinc-400">
                  {tr("Site-urile sau aplicațiile care folosesc această cheie (", "Websites and apps using this key (")}<span className="font-mono text-[13px]">{keyToDelete.key_prefix}</span>{tr(") nu vor mai putea sincroniza datele de pe Reznex. Această acțiune este ireversibilă.", ") will no longer sync data from Reznex. This action can’t be undone.")}
                </p>
                <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                  <button type="button" autoFocus onClick={() => setKeyToDelete(null)} disabled={isDeleting} className={SECONDARY_BTN}>
                    {tr("Anulează", "Cancel")}
                  </button>
                  <button type="button" onClick={handleRevokeKey} disabled={isDeleting} className={`inline-flex h-12 items-center justify-center gap-2 rounded-full bg-rose-600 px-7 text-[15px] font-medium text-white [@media(hover:hover)]:hover:bg-rose-700 disabled:cursor-wait disabled:opacity-60 ${PRESS} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600`}>
                    {isDeleting ? (<><RefreshCw className="h-4 w-4 animate-spin" aria-hidden="true" />{tr("Se revocă...", "Revoking...")}</>) : tr("Revocă cheia", "Revoke key")}
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        <Footer />
      </div>
    </MotionConfig>
  );
}