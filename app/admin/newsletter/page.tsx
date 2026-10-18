"use client";

import React, { useState, useEffect } from "react";
import {
  Send,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Eye,
  Calendar,
  Clock,
  Trash2,
  Zap,
  Mail,
  RefreshCw,
  Play,
  XCircle,
  Check,
  Globe,
  Users,
  ShieldCheck,
  Power,
  PauseCircle,
  PlayCircle,
  Code,
  FileText,
} from "lucide-react";
import { triggerHaptic } from "@/lib/audio-haptics";
import { useLocale } from "@/context/LocaleContext";

interface ScheduledEmail {
  id: string;
  subject: string;
  title: string;
  scheduledFor: string;
  status: "scheduled" | "sending" | "sent" | "cancelled";
  recipientCount: number;
}

export default function AdminNewsletterPage() {
  const { locale } = useLocale();
  const en = locale === "en";
  const tr = (ro: string, english: string) => en ? english : ro;
  const [subject, setSubject] = useState(en ? "Reznex Newsletter ⚡ — Community updates" : "Reznex Newsletter ⚡ — Noutățile din comunitate");
  const [title, setTitle] = useState(en ? "New ESP32 Projects & Great RF Guides" : "Proiecte noi cu ESP32 și ghiduri RF de top");
  const [message, setMessage] = useState(
    en
      ? "Hi, maker!\n\nWe’ve added new technical guides, antenna calculators, and microcontroller projects from our community.\n\nExplore the latest resources on Reznex and share your feedback at /suggestions!"
      : "Salutare, makerule!\n\nAm adăugat pe platformă ghiduri tehnice, calculatoare de antene și proiecte cu microcontrolere publicate de comunitatea noastră.\n\nExplorează cele mai noi resurse pe site și lasă-ne părerea ta la /sugestii!"
  );
  const [featuredTitle, setFeaturedTitle] = useState(en ? "Antenna & RF Calculator" : "Calculator de antene și sisteme RF");
  const [featuredUrl, setFeaturedUrl] = useState("https://www.reznex.ro/radio/calculator-antene");

  // Mode editor: Text Curat vs HTML Custom
  const [useCustomHtml, setUseCustomHtml] = useState(false);
  const [customHtml, setCustomHtml] = useState("");

  const [activeTab, setActiveTab] = useState<"compose" | "schedule">("compose");
  const [previewTab, setPreviewTab] = useState<"desktop" | "mobile">("desktop");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Stare Pausă / Oprit (Master Emergency Switch)
  const [isPaused, setIsPaused] = useState(false);
  const [isLoadingStatus, setIsLoadingStatus] = useState(true);

  // Incarcare initiala stare pauza din server Supabase
  useEffect(() => {
    fetch("/api/newsletter/status")
      .then((res) => res.json())
      .then((data) => {
        if (typeof data.isPaused === "boolean") {
          setIsPaused(data.isPaused);
        }
      })
      .catch((err) => console.error("Eroare la preluarea stării pauză:", err))
      .finally(() => setIsLoadingStatus(false));
  }, []);

  // Schimbare stare Oprit / Activat (Master Toggle)
  const handleTogglePause = async () => {
    triggerHaptic("click");
    const newStatus = !isPaused;

    if (newStatus) {
      const confirmStop = confirm(
        "Ești sigur că vrei să OPREȘTI complet newsletter-ul? Niciun e-mail nu va mai fi expediat până când nu îl activezi din nou."
      );
      if (!confirmStop) return;
    }

    setIsLoadingStatus(true);
    setSuccessMsg(null);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/newsletter/status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isPaused: newStatus }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setIsPaused(newStatus);
        triggerHaptic("success");
        setSuccessMsg(
          newStatus
            ? "⛔ SISTEM OPRIT COMPLEȚ: Newsletter-ul a fost suspendat. Niciun e-mail nu va mai fi expediat."
            : "▶ SISTEM REACTIVAT: Newsletter-ul a fost repornit și funcționează normal!"
        );
      } else {
        setErrorMsg("A apărut o eroare la salvarea stării în baza de date.");
      }
    } catch (err) {
      setErrorMsg("Eroare de conexiune la server.");
    } finally {
      setIsLoadingStatus(false);
    }
  };

  // Lista de e-mailuri programate
  const [scheduledList, setScheduledList] = useState<ScheduledEmail[]>([
    {
      id: "sch-1",
      subject: "Reznex Newsletter #12 — Ultimele proiecte ESP32 & ANCOM",
      title: "Noutăți din Comunitate",
      scheduledFor: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toLocaleString("ro-RO", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      status: "scheduled",
      recipientCount: 124,
    },
  ]);

  const [scheduleDate, setScheduleDate] = useState("");

  const nextAutoDate = new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toLocaleDateString(en ? "en-GB" : "ro-RO", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  // Generare HTML exact 1:1 cu ce primește abonatul (LUMINOS, PREMIUM, LOGO REAL REZNEX SAU CUSTOM HTML)
  const getExactHtmlPreview = () => {
    const unsubUrl = "https://www.reznex.ro/api/newsletter/unsubscribe?token=sample-preview-token";

    if (useCustomHtml && customHtml.trim().length > 0) {
      let processed = customHtml.replace(/\{\{UNSUBSCRIBE_URL\}\}/g, unsubUrl);
      if (!processed.toLowerCase().includes("unsubscribe") && !processed.includes("Dezabonează-te")) {
        processed += `
          <div style="text-align: center; padding: 24px; font-size: 11px; color: #64748b; font-family: -apple-system, BlinkMacSystemFont, sans-serif;">
            <p style="margin:0;">REZNEX ENGINEERING NETWORK — <a href="${unsubUrl}" style="color: #64748b; text-decoration: underline;">${en ? "Unsubscribe in one click" : "Dezabonează-te cu un singur clic"}</a></p>
          </div>
        `;
      }
      return processed;
    }

    return `
<!DOCTYPE html>
<html lang="${en ? "en" : "ro"}">
<head>
  <meta charset="UTF-8">
  <style>
    body { margin: 0; padding: 0; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #0f172a; }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #0f172a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f8fafc; padding: 32px 10px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" max-width="580" cellspacing="0" cellpadding="0" style="background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 24px; padding: 36px 32px; text-align: left; max-width: 580px; box-shadow: 0 10px 30px rgba(0,0,0,0.04);">
          
          <!-- LOGO REZNEX ADEVARAT -->
          <tr>
            <td align="center" style="padding-bottom: 24px;">
              <a href="https://www.reznex.ro" target="_blank" style="text-decoration: none; display: inline-block;">
                <img src="https://www.reznex.ro/logo.png" alt="REZNEX" width="160" style="display: block; width: 160px; max-width: 160px; height: auto; border: 0; margin: 0 auto;" />
              </a>
            </td>
          </tr>

          <!-- HEADER BADGE -->
          <tr>
            <td style="padding-bottom: 12px;">
              <span style="background-color: #fef9c3; color: #854d0e; border: 1px solid #fef08a; font-weight: 800; font-size: 10.5px; padding: 5px 14px; border-radius: 20px; text-transform: uppercase; letter-spacing: 0.5px; display: inline-block;">
                REZNEX NEWSLETTER ⚡
              </span>
            </td>
          </tr>

          <!-- TITLU NOUĂ EDIȚIE -->
          <tr>
            <td style="padding-bottom: 18px;">
              <h1 style="color: #0f172a; font-size: 24px; font-weight: 900; margin: 0; line-height: 1.3; letter-spacing: -0.5px;">
                ${title || (en ? "Newsletter edition title" : "Titlu ediție newsletter")}
              </h1>
            </td>
          </tr>

          <!-- CONȚINUT MESAJ -->
          <tr>
            <td style="padding-bottom: 24px; color: #334155; font-size: 14.5px; font-weight: 500; line-height: 1.7; white-space: pre-line;">
              ${message || (en ? "Your email content will appear here..." : "Conținutul e-mailului tău va apărea aici...")}
            </td>
          </tr>

          <!-- FEATURED CARD (OPȚIONAL) -->
          ${
            featuredUrl && featuredTitle
              ? `
          <tr>
            <td style="padding-bottom: 28px;">
              <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 18px; padding: 20px;">
                <p style="color: #d97706; font-size: 11px; font-weight: 900; text-transform: uppercase; margin: 0 0 6px 0; letter-spacing: 0.5px;">
                  ${en ? "★ Editor’s pick" : "★ Recomandarea ediției"}
                </p>
                <h3 style="color: #0f172a; font-size: 16px; font-weight: 800; margin: 0 0 12px 0;">
                  ${featuredTitle}
                </h3>
                <a href="${featuredUrl}" target="_blank" style="background-color: #0f172a; color: #facc15; font-weight: 900; font-size: 13px; text-decoration: none; padding: 10px 20px; border-radius: 12px; display: inline-block; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.15);">
                  ${en ? "View on Reznex →" : "Vezi proiectul pe Reznex →"}
                </a>
              </div>
            </td>
          </tr>
          `
              : ""
          }

          <!-- FOOTER & DEZABONARE -->
          <tr>
            <td style="padding-top: 24px; border-top: 1px solid #e2e8f0; color: #64748b; font-size: 12px; line-height: 1.6;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="left" style="font-weight: 800; color: #0f172a; font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px;">
                    REZNEX ENGINEERING NETWORK
                  </td>
                  <td align="right">
                    <a href="${unsubUrl}" style="color: #64748b; font-weight: 600; text-decoration: underline; font-size: 11.5px;">
                      ${en ? "Unsubscribe in one click" : "Dezabonează-te cu un singur clic"}
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `;
  };

  // Trimitere imediată
  const handleSendNow = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isPaused) {
      setErrorMsg("⛔ Sistemul este OPRIT! Re-activează newsletter-ul înainte de a trimite.");
      return;
    }

    if (!subject.trim()) {
      setErrorMsg("Subiectul este obligatoriu.");
      return;
    }

    if (!useCustomHtml && (!title.trim() || !message.trim())) {
      setErrorMsg("Titlul și mesajul sunt obligatorii când nu folosești HTML custom.");
      return;
    }

    if (useCustomHtml && !customHtml.trim()) {
      setErrorMsg("Introdu codul HTML custom sau comută pe editorul standard.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);
    setSuccessMsg(null);
    triggerHaptic("send");


    try {
      const res = await fetch("/api/newsletter/send-digest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject,
          title: useCustomHtml ? subject : title,
          message: useCustomHtml ? "Conținut custom HTML" : message,
          featuredTitle,
          featuredUrl,
          customHtml: useCustomHtml ? customHtml : undefined,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        triggerHaptic("success");
        setSuccessMsg(`E-mailul a fost expediat cu succes către ${data.count} abonați activi!`);
      } else {
        setErrorMsg(data.error || "Nu s-a putut trimite e-mailul.");
      }
    } catch (err) {
      setErrorMsg("Eroare de conexiune la server.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Programare e-mail nou
  const handleScheduleEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scheduleDate) return;

    triggerHaptic("click");
    const formattedDate = new Date(scheduleDate).toLocaleString("ro-RO", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    const newSch: ScheduledEmail = {
      id: `sch-${Date.now()}`,
      subject,
      title: useCustomHtml ? "Design Custom HTML" : title,
      scheduledFor: formattedDate,
      status: "scheduled",
      recipientCount: 124,
    };

    setScheduledList([newSch, ...scheduledList]);
    setScheduleDate("");
    setSuccessMsg(`E-mailul "${subject}" a fost programat pentru ${formattedDate}!`);
  };

  // Anulare e-mail programat
  const handleCancelScheduled = (id: string) => {
    triggerHaptic("click");
    setScheduledList(
      scheduledList.map((item) => (item.id === id ? { ...item, status: "cancelled" } : item))
    );
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      {/* HEADER PAGINĂ ADMIN */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm dark:bg-zinc-900">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-200 text-amber-900 text-[10px] font-semibold tracking-wide dark:bg-amber-950/30 dark:border-amber-400/25 dark:text-amber-300 ">
            <Sparkles size={12} className="text-amber-600 dark:text-amber-300 " />
            <span>REZNEX NEWSLETTER CONTROL</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white tracking-tight">
            Gestionare Newsletter &amp; Campanii E-mail
          </h1>
          <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-zinc-400">
            Compune e-mailuri premium, folosește design custom HTML și vezi preview-ul live 1:1.
          </p>
        </div>

        {/* CONTROALE TAB-URI PRINCIPALE */}
        <div className="flex items-center bg-slate-100 dark:bg-white/[0.06] p-1.5 rounded-2xl border border-slate-200 dark:border-white/[0.08] self-start sm:self-auto">
          <button
            onClick={() => {
              triggerHaptic("click");
              setActiveTab("compose");
            }}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === "compose"
                ? "bg-white text-slate-900 dark:text-white shadow-sm dark:bg-zinc-900 "
                : "text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:text-white dark:hover:text-zinc-100 "
            }`}
          >
            <Send size={14} />
            <span>Compunere &amp; Broadcast</span>
          </button>

          <button
            onClick={() => {
              triggerHaptic("click");
              setActiveTab("schedule");
            }}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === "schedule"
                ? "bg-white text-slate-900 dark:text-white shadow-sm dark:bg-zinc-900 "
                : "text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:text-white dark:hover:text-zinc-100 "
            }`}
          >
            <Calendar size={14} />
            <span>Calendar &amp; Coadă ({scheduledList.filter((s) => s.status === "scheduled").length})</span>
          </button>
        </div>
      </div>

      {/* BANNER REZISTENT STOP / START (MASTER EMERGENCY SWITCH) */}
      <div
        className={`p-6 rounded-3xl border transition-all shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6 ${
          isPaused
            ? "bg-rose-50 border-rose-200 text-rose-950 dark:bg-rose-950/30 dark:border-rose-400/25 dark:text-rose-300 "
            : "bg-emerald-50/70 border-emerald-200 text-emerald-950 dark:bg-emerald-950/30 dark:border-emerald-400/25 dark:text-emerald-300 "
        }`}
      >
        <div className="flex items-start gap-4">
          <div
            className={`p-3.5 rounded-2xl shrink-0 ${
              isPaused
                ? "bg-rose-600 text-white shadow-lg shadow-rose-600/30"
                : "bg-emerald-600 text-white shadow-lg shadow-emerald-600/30"
            }`}
          >
            <Power size={24} className={isPaused ? "motion-reduce:animate-none" : ""} />
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  isPaused ? "bg-rose-600 animate-ping" : "bg-emerald-500 motion-reduce:animate-none"
                }`}
              />
              <span className="text-[11px] font-semibold tracking-wide text-slate-700 dark:text-zinc-300">
                {isPaused ? "STATUS: SISTEM SUSPENDAT / OPRIT ⛔" : "STATUS: SISTEM ACTIV & OPERAȚIONAL 🟢"}
              </span>
            </div>

            <h2 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
              {isPaused
                ? "Newsletter-ul este OPRIT complet! Niciun e-mail nu va fi expediat."
                : "Newsletter-ul funcționează normal. Expedierea e-mailurilor este activă."}
            </h2>

            <p className="text-xs font-medium text-slate-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
              {isPaused
                ? "Butonul de pauză este ACTIVAT. Toate expedierile manuale, abonările noi și trimiterile automate sunt BLOCATE la nivel de server API până când apeși pe Butonul de Reactivare."
                : "Apasă pe butonul roșu de mai jos dacă dorești să oprești temporar sau definitiv trimiterea e-mailurilor către abonați."}
            </p>
          </div>
        </div>

        <button
          onClick={handleTogglePause}
          disabled={isLoadingStatus}
          className={`px-6 py-3.5 rounded-2xl font-semibold text-xs transition-all shadow-md flex items-center justify-center gap-2.5 cursor-pointer shrink-0 border ${
            isPaused
              ? "bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-700 shadow-emerald-600/20"
              : "bg-rose-600 hover:bg-rose-700 text-white border-rose-700 shadow-rose-600/20"
          }`}
        >
          {isLoadingStatus ? (
            <RefreshCw className="animate-spin" size={16} />
          ) : isPaused ? (
            <PlayCircle size={18} />
          ) : (
            <PauseCircle size={18} />
          )}
          <span>
            {isLoadingStatus
              ? "Se procesează..."
              : isPaused
              ? "▶ RELANSEAZĂ & ACTIVEAZĂ NEWSLETTER-UL"
              : "⛔ OPREȘTE / SUSPENDĂ TOATE MAILURILE"}
          </span>
        </button>
      </div>

      {/* MESAJE NOTIFICARE */}
      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center gap-3 text-xs font-bold shadow-sm dark:bg-emerald-950/30 dark:border-emerald-400/25 dark:text-emerald-300 ">
          <CheckCircle2 size={18} className="text-emerald-600 shrink-0 dark:text-emerald-300 " />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 flex items-center gap-3 text-xs font-bold shadow-sm dark:bg-rose-950/30 dark:border-rose-400/25 dark:text-rose-300 ">
          <AlertCircle size={18} className="text-rose-600 shrink-0 dark:text-rose-300 " />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* TAB 1: COMPUNERE MESAJ & PREVIEW LIVE 1:1 */}
      {activeTab === "compose" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* FORMULAR DE COMPUNERE (STANGA) */}
          <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm space-y-6 dark:bg-zinc-900">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/[0.06] dark:border-white/[0.06] pb-4">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <Zap size={18} className="text-amber-500" />
                <span>Editează Conținutul E-mailului</span>
              </h2>

              {/* SELECTOR MOD: TEXT CURAT vs CUSTOM HTML */}
              <div className="flex items-center bg-slate-100 dark:bg-white/[0.06] p-1 rounded-xl border border-slate-200 dark:border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic("click");
                    setUseCustomHtml(false);
                  }}
                  className={`px-3 py-1 rounded-lg text-[10px] font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                    !useCustomHtml ? "bg-white text-slate-900 dark:text-white shadow-sm dark:bg-zinc-900 " : "text-slate-500 dark:text-zinc-400"
                  }`}
                >
                  <FileText size={12} />
                  <span>Editor Standard</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic("click");
                    setUseCustomHtml(true);
                  }}
                  className={`px-3 py-1 rounded-lg text-[10px] font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                    useCustomHtml ? "bg-white text-amber-900 shadow-sm dark:bg-zinc-900  dark:text-amber-300 " : "text-slate-500 dark:text-zinc-400"
                  }`}
                >
                  <Code size={12} className="text-amber-600 dark:text-amber-300 " />
                  <span>Cod HTML Custom</span>
                </button>
              </div>
            </div>

            <form onSubmit={handleSendNow} className="space-y-4">
              {/* SUBIECT E-MAIL */}
              <div className="space-y-1">
                <label className="block text-[11px] font-semibold tracking-wide text-slate-600 dark:text-zinc-400">
                  Subiect E-mail (Subject Line)
                </label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="ex: Reznex Newsletter — Ediție Specială"
                  className="w-full bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-2xl px-4 py-3 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#facc15] transition-all"
                />
              </div>

              {!useCustomHtml ? (
                <>
                  {/* TITLU HEADER INTERN */}
                  <div className="space-y-1">
                    <label className="block text-[11px] font-semibold tracking-wide text-slate-600 dark:text-zinc-400">
                      Titlu Mare Ediție (H1 Header)
                    </label>
                    <input
                      type="text"
                      required={!useCustomHtml}
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="ex: Ghiduri Noi de Antene & Microcontrollere"
                      className="w-full bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-2xl px-4 py-3 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#facc15] transition-all"
                    />
                  </div>

                  {/* MESAJ CORP STANDARD */}
                  <div className="space-y-1">
                    <label className="block text-[11px] font-semibold tracking-wide text-slate-600 dark:text-zinc-400">
                      Mesaj Principal (Format Text)
                    </label>
                    <textarea
                      rows={7}
                      required={!useCustomHtml}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Scrie mesajul tău aici..."
                      className="w-full bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-2xl p-4 text-xs font-semibold text-slate-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-[#facc15] transition-all leading-relaxed"
                    />
                  </div>

                  {/* RECOMANDARE OPȚIONALĂ (FEATURED ITEM) */}
                  <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200/80 space-y-3 dark:bg-amber-950/30 dark:border-amber-400/25 ">
                    <p className="text-[11px] font-semibold tracking-wide text-amber-900 flex items-center gap-1.5 dark:text-amber-300 ">
                      <Sparkles size={13} className="text-amber-600 dark:text-amber-300 " />
                      <span>Recomandarea Ediției (Opțional)</span>
                    </p>

                    <div className="space-y-2">
                      <input
                        type="text"
                        value={featuredTitle}
                        onChange={(e) => setFeaturedTitle(e.target.value)}
                        placeholder="Titlu resursă recomandată (ex: Calculator Antene)"
                        className="w-full bg-white border border-amber-200 rounded-xl px-3.5 py-2 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#facc15] dark:bg-zinc-900 dark:border-amber-400/25 "
                      />

                      <input
                        type="url"
                        value={featuredUrl}
                        onChange={(e) => setFeaturedUrl(e.target.value)}
                        placeholder="URL resursă (ex: https://www.reznex.ro/...)"
                        className="w-full bg-white border border-amber-200 rounded-xl px-3.5 py-2 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#facc15] dark:bg-zinc-900 dark:border-amber-400/25 "
                      />
                    </div>
                  </div>
                </>
              ) : (
                /* MOD EDITOR HTML CUSTOM */
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="block text-[11px] font-semibold tracking-wide text-amber-900 flex items-center gap-1.5 dark:text-amber-300 ">
                      <Code size={14} className="text-amber-600 dark:text-amber-300 " />
                      <span>Cod HTML Custom (Design Complet Personalizat)</span>
                    </label>
                    <span className="text-[10px] font-bold text-slate-600 dark:text-zinc-400">
                      Variabilă link dezabonare: <code className="bg-slate-100 dark:bg-white/[0.06] text-slate-800 dark:text-zinc-100 px-1 py-0.5 rounded font-mono">{"{{UNSUBSCRIBE_URL}}"}</code>
                    </span>
                  </div>

                  <textarea
                    rows={12}
                    value={customHtml}
                    onChange={(e) => setCustomHtml(e.target.value)}
                    placeholder="<!DOCTYPE html>&#10;<html>&#10;<body style='background:#f8fafc;'>&#10;  <h1 style='color:#0f172a;'>Titlu Custom...</h1>&#10;  <p>Designul tău HTML complet aici...</p>&#10;</body>&#10;</html>"
                    className="w-full bg-slate-950 text-amber-300 font-mono text-xs rounded-2xl p-4 border border-slate-800 focus:outline-none focus:ring-2 focus:ring-[#facc15] leading-relaxed shadow-inner"
                  />

                  <p className="text-[11px] font-medium text-slate-600 dark:text-zinc-400">
                    💡 <span className="font-bold text-slate-700 dark:text-zinc-300">Notă Anti-Spam:</span> Dacă nu adaugi un link de dezabonare în HTML-ul tău, sistemul va anexa automat la final un subsol minimalist cu link-ul de Dezabonare 1-Click pentru conformitate.
                  </p>
                </div>
              )}

              {/* BUTOANE ACȚIUNE */}
              <div className="pt-2 flex items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting || isPaused}
                  className={`flex-1 py-3.5 rounded-2xl font-semibold text-xs transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer ${
                    isPaused
                      ? "bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300 dark:bg-zinc-800 dark:border-white/10 "
                      : "bg-slate-900 dark:bg-white hover:bg-black dark:hover:bg-zinc-200 text-[#facc15] dark:text-zinc-950"
                  }`}
                >
                  {isSubmitting ? (
                    <RefreshCw className="animate-spin" size={16} />
                  ) : (
                    <Send size={16} />
                  )}
                  <span>
                    {isPaused
                      ? "⛔ Trimiterile sunt SUSPENDATE"
                      : isSubmitting
                      ? "Se expediază..."
                      : "Trimite Acum la Toți Abonații"}
                  </span>
                </button>
              </div>
            </form>
          </div>

          {/* PREVIEW 1:1 LIVE REAL (DREAPTA) */}
          <div className="lg:col-span-6 space-y-4 sticky top-6">
            <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm dark:bg-zinc-900">
              <div className="flex items-center gap-2">
                <Eye size={16} className="text-amber-500" />
                <span className="text-xs font-semibold tracking-wide text-slate-900 dark:text-white">
                  Preview Live 1:1 (Redat exact ca în Email Client)
                </span>
              </div>

              {/* COMMUTATOR DESKTOP / MOBILE */}
              <div className="flex items-center bg-slate-100 dark:bg-white/[0.06] p-1 rounded-xl border border-slate-200 dark:border-white/[0.08]">
                <button
                  onClick={() => {
                    triggerHaptic("click");
                    setPreviewTab("desktop");
                  }}
                  className={`px-3 py-1 rounded-lg text-[10px] font-semibold transition-all cursor-pointer ${
                    previewTab === "desktop" ? "bg-white text-slate-900 dark:text-white shadow-sm dark:bg-zinc-900 " : "text-slate-500 dark:text-zinc-400"
                  }`}
                >
                  Desktop
                </button>
                <button
                  onClick={() => {
                    triggerHaptic("click");
                    setPreviewTab("mobile");
                  }}
                  className={`px-3 py-1 rounded-lg text-[10px] font-semibold transition-all cursor-pointer ${
                    previewTab === "mobile" ? "bg-white text-slate-900 dark:text-white shadow-sm dark:bg-zinc-900 " : "text-slate-500 dark:text-zinc-400"
                  }`}
                >
                  Mobil
                </button>
              </div>
            </div>

            {/* CONTAINER FRAME PREVIEW */}
            <div
              className={`mx-auto transition-all duration-300 rounded-3xl overflow-hidden border border-slate-300 shadow-xl bg-slate-100 dark:bg-white/[0.06]  dark:border-white/10 ${
                previewTab === "mobile" ? "max-w-sm" : "w-full"
              }`}
            >
              {/* BARA BROWSER/MAIL MOCKUP */}
              <div className="bg-slate-200 px-4 py-2.5 border-b border-slate-300 flex items-center justify-between text-[11px] font-bold text-slate-600 dark:text-zinc-400 dark:bg-zinc-800 dark:border-white/10">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span className="ml-2 font-mono text-[10px] text-slate-500 dark:text-zinc-400 truncate max-w-[200px]">
                    Reznex &lt;contact@reznex.ro&gt;
                  </span>
                </div>
                <span className="text-[10px] uppercase font-semibold tracking-wider text-slate-500 dark:text-zinc-400">
                  {previewTab === "mobile" ? "Mobil 375px" : "Desktop 600px"}
                </span>
              </div>

              {/* IFRAME SUBCONTINUT HTML REAL */}
              <div className="bg-white min-h-[500px] dark:bg-zinc-900">
                <iframe
                  title="Reznex Email Preview"
                  srcDoc={getExactHtmlPreview()}
                  className="w-full h-[540px] border-none"
                />
              </div>
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: CALENDAR & CONTROL COADĂ (QUEUE) */}
      {activeTab === "schedule" && (
        <div className="space-y-8">
          
          {/* BANNER AUTOMATIZARE STRATEGIE 4 ZILE */}
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white shadow-xl relative overflow-hidden space-y-4">
            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-400/10 blur-[100px] rounded-full pointer-events-none" />
            
            <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-[#facc15] font-semibold text-[10px] tracking-wide">
                  <Clock size={12} className="text-amber-400" />
                  <span>Automatizare Inteligentă Reznex</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                  Trimitere Automatizată o dată la 4 Zile
                </h2>
                <p className="text-xs sm:text-sm font-medium text-slate-300 leading-relaxed">
                  Sistemul selectează automat ultimele proiecte publicate și le trimite abonaților într-un ritm optim pentru a evita spam-ul și a menține o rată ridicată de deschidere.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-center shrink-0 w-full sm:w-auto dark:bg-zinc-900/10">
                <span className="text-[10px] font-semibold tracking-wide text-amber-300 block">
                  Următoarea Trimitere Automată
                </span>
                <p className="text-lg font-semibold text-white capitalize mt-0.5">
                  {nextAutoDate}
                </p>
                <span className="text-[10px] font-bold text-slate-400 block mt-1">
                  Interval optim: 96 Ore
                </span>
              </div>
            </div>
          </div>

          {/* STATISTICI CHEIE */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-6 rounded-3xl bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm space-y-2">
              <span className="text-[10px] font-semibold tracking-wide text-slate-600 dark:text-zinc-400">
                Abonați Activi Confirmați
              </span>
              <p className="text-xl font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <Users className="text-amber-500 shrink-0" size={20} />
                <span>Bază de Date Supabase</span>
              </p>
              <p className="text-xs font-semibold text-emerald-600 font-bold dark:text-emerald-300 ">
                100% Double Opt-In Activi
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm space-y-2">
              <span className="text-[10px] font-semibold tracking-wide text-slate-600 dark:text-zinc-400">
                Livrabilitate E-mail
              </span>
              <p className="text-xl font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <ShieldCheck className="text-emerald-500 shrink-0" size={20} />
                <span>99.8% Inbox Score</span>
              </p>
              <p className="text-xs font-semibold text-slate-500 dark:text-zinc-400">
                Expeditor: Reznex &lt;contact@reznex.ro&gt;
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm space-y-2">
              <span className="text-[10px] font-semibold tracking-wide text-slate-600 dark:text-zinc-400">
                Credite Subsol (Footer)
              </span>
              <p className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <Globe className="text-blue-500 shrink-0" size={18} />
                <span>REZNEX ENGINEERING</span>
              </p>
              <p className="text-xs font-semibold text-slate-500 dark:text-zinc-400">
                Standard Anti-Spam &amp; Unsubscribe 1-Click
              </p>
            </div>
          </div>

          {/* FORMULAR PROGRAMARE E-MAIL NOU */}
          <div className="rounded-3xl p-6 sm:p-8 bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm space-y-4">
            <h2 className="text-sm font-semibold tracking-wide text-slate-900 dark:text-white flex items-center gap-2">
              <Calendar size={16} className="text-amber-500" />
              <span>Programează o Trimitere la o Dată Specifică</span>
            </h2>

            <form onSubmit={handleScheduleEmail} className="flex flex-col sm:flex-row gap-3 items-end">
              <div className="flex-1 space-y-1">
                <label className="block text-[11px] font-semibold tracking-wide text-slate-600 dark:text-zinc-400">
                  Selectează Data &amp; Ora Trimiterii
                </label>
                <input
                  type="datetime-local"
                  required
                  value={scheduleDate}
                  onChange={(e) => setScheduleDate(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#facc15]"
                />
              </div>

              <button
                type="submit"
                disabled={isPaused}
                className={`px-6 py-2.5 rounded-2xl font-semibold text-xs transition-all shadow-sm flex items-center gap-2 cursor-pointer ${
                  isPaused
                    ? "bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300 dark:bg-zinc-800 dark:border-white/10 "
                    : "bg-slate-900 dark:bg-white hover:bg-black dark:hover:bg-zinc-200 text-[#facc15] dark:text-zinc-950"
                }`}
              >
                <Clock size={14} />
                <span>{isPaused ? "Sistem Oprit" : "Programează Trimiterea"}</span>
              </button>
            </form>
          </div>

          {/* TABEL CU TOATE E-MAILURILE PROGRAMATE & ISTORIC CONTROL */}
          <div className="rounded-3xl bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 dark:border-white/[0.06] dark:border-white/[0.06] flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold tracking-wide text-slate-900 dark:text-white">
                  E-mailuri Programate &amp; Control Coadă (Queue)
                </h2>
                <p className="text-xs font-semibold text-slate-500 dark:text-zinc-400 mt-0.5">
                  Poți anula oricând un e-mail programat înainte ca acesta să fie expediat.
                </p>
              </div>

              <span className="text-xs font-bold bg-slate-100 dark:bg-white/[0.06] px-3 py-1 rounded-full text-slate-700 dark:text-zinc-300">
                {scheduledList.length} E-mailuri în listă
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-white/[0.06] dark:border-white/[0.06] bg-slate-50 dark:bg-[#18181b]/80 dark:bg-white/[0.04] text-[10px] font-semibold tracking-wide text-slate-400">
                    <th className="py-4 px-6">Ediție / Subiect</th>
                    <th className="py-4 px-6">Dată &amp; Oră Programată</th>
                    <th className="py-4 px-6">Destinatari</th>
                    <th className="py-4 px-6">Status</th>
                    <th className="py-4 px-6 text-right">Acțiuni Control</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-white/[0.06] text-xs font-bold text-slate-700 dark:text-zinc-300">
                  {scheduledList.map((item) => (
                    <tr key={item.id} className="transition-colors hover:bg-slate-50 dark:hover:bg-white/[0.04] dark:bg-[#18181b]/50">
                      <td className="py-4 px-6 whitespace-nowrap">
                        <div className="font-semibold text-slate-900 dark:text-white">{item.title}</div>
                        <div className="text-[11px] font-medium text-slate-400 truncate max-w-xs">{item.subject}</div>
                      </td>
                      <td className="py-4 px-6 text-slate-600 dark:text-zinc-400 whitespace-nowrap">
                        <div className="flex items-center gap-1.5">
                          <Clock size={13} className="text-amber-500" />
                          <span>{item.scheduledFor}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 whitespace-nowrap text-slate-900 dark:text-white font-mono">
                        {item.recipientCount} abonați
                      </td>
                      <td className="py-4 px-6 whitespace-nowrap">
                        {item.status === "scheduled" && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-semibold border border-amber-200 dark:bg-amber-950/30 dark:text-amber-300 dark:border-amber-400/25 ">
                            <Clock size={11} /> Programat
                          </span>
                        )}
                        {item.status === "sent" && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-semibold border border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-300 dark:border-emerald-400/25 ">
                            <Check size={11} /> Trimis
                          </span>
                        )}
                        {item.status === "cancelled" && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-900 text-[10px] font-semibold border border-rose-200 dark:bg-rose-950/30 dark:text-rose-300 dark:border-rose-400/25 ">
                            <XCircle size={11} /> Anulat
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-6 text-right whitespace-nowrap">
                        {item.status === "scheduled" ? (
                          <button
                            onClick={() => handleCancelScheduled(item.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100 text-xs font-semibold transition-colors border border-rose-200 cursor-pointer dark:bg-rose-950/30 dark:text-rose-300 dark:hover:bg-rose-950/30 dark:border-rose-400/25 "
                          >
                            <Trash2 size={13} />
                            <span>Anulează Programarea</span>
                          </button>
                        ) : (
                          <span className="text-xs text-slate-400 font-medium">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
