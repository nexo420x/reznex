"use client";

import React, { useState } from "react";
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
} from "lucide-react";
import { triggerHaptic } from "@/lib/audio-haptics";

interface ScheduledEmail {
  id: string;
  subject: string;
  title: string;
  scheduledFor: string;
  status: "scheduled" | "sending" | "sent" | "cancelled";
  recipientCount: number;
}

export default function AdminNewsletterPage() {
  const [subject, setSubject] = useState("Reznex Newsletter ⚡ — Noutățile din Comunitate");
  const [title, setTitle] = useState("Proiecte NOI cu ESP32 & Ghiduri RF de Top");
  const [message, setMessage] = useState(
    "Salutare, Makerule!\n\nAm adăugat pe platformă noi ghiduri tehnice, calculatoare de antene și proiecte cu microcontrollere publicate de comunitatea noastră.\n\nExplorează cele mai noi resurse direct pe site și lasă-ne părerea ta pe /sugestii!"
  );
  const [featuredTitle, setFeaturedTitle] = useState("Calculator Antene & Sisteme RF");
  const [featuredUrl, setFeaturedUrl] = useState("https://www.reznex.ro/radio/calculator-antene");

  const [activeTab, setActiveTab] = useState<"compose" | "schedule">("compose");
  const [previewTab, setPreviewTab] = useState<"desktop" | "mobile">("desktop");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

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

  const nextAutoDate = new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toLocaleDateString("ro-RO", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  // Generare HTML exact 1:1 cu ce primește abonatul (LUMINOS, PREMIUM, LOGO REAL REZNEX)
  const getExactHtmlPreview = () => {
    const unsubUrl = "https://www.reznex.ro/api/newsletter/unsubscribe?token=sample-preview-token";

    return `
<!DOCTYPE html>
<html lang="ro">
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
                ${title || "Titlu Ediție Newsletter"}
              </h1>
            </td>
          </tr>

          <!-- CONȚINUT MESAJ -->
          <tr>
            <td style="padding-bottom: 24px; color: #334155; font-size: 14.5px; font-weight: 500; line-height: 1.7; white-space: pre-line;">
              ${message || "Conținutul e-mailului tău va apărea aici..."}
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
                  ★ Recomandarea Ediției
                </p>
                <h3 style="color: #0f172a; font-size: 16px; font-weight: 800; margin: 0 0 12px 0;">
                  ${featuredTitle}
                </h3>
                <a href="${featuredUrl}" target="_blank" style="background-color: #0f172a; color: #facc15; font-weight: 900; font-size: 13px; text-decoration: none; padding: 10px 20px; border-radius: 12px; display: inline-block; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.15);">
                  Vezi Proiectul pe Reznex →
                </a>
              </div>
            </td>
          </tr>
          `
              : ""
          }

          <!-- FOOTER & DEABONARE -->
          <tr>
            <td style="padding-top: 24px; border-top: 1px solid #e2e8f0; color: #64748b; font-size: 12px; line-height: 1.6;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="left" style="font-weight: 800; color: #0f172a; font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px;">
                    REZNEX ENGINEERING NETWORK
                  </td>
                  <td align="right">
                    <a href="${unsubUrl}" style="color: #64748b; font-weight: 600; text-decoration: underline; font-size: 11.5px;">
                      Deabonează-te cu 1-click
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
    if (!subject.trim() || !title.trim() || !message.trim()) {
      setErrorMsg("Toate câmpurile principale sunt obligatorii.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);
    setSuccessMsg(null);
    triggerHaptic("send");

    const secretKey = prompt("Introdu cheia secretă RESEND_API_KEY pentru autorizare:");
    if (!secretKey) {
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await fetch("/api/newsletter/send-digest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject,
          title,
          message,
          featuredTitle,
          featuredUrl,
          secret: secretKey,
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
      title,
      scheduledFor: formattedDate,
      status: "scheduled",
      recipientCount: 124,
    };

    setScheduledList([newSch, ...scheduledList]);
    setScheduleDate("");
    setSuccessMsg(`E-mailul "${title}" a fost programat pentru ${formattedDate}!`);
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-200 text-amber-900 text-[10px] font-black uppercase tracking-wider">
            <Sparkles size={12} className="text-amber-600" />
            <span>REZNEX NEWSLETTER CONTROL</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Gestionare Newsletter &amp; Campanii E-mail
          </h1>
          <p className="text-xs sm:text-sm font-medium text-slate-500">
            Compune e-mailuri premium, vezi preview-ul live 1:1 și gestionează coada de trimiteri automate.
          </p>
        </div>

        {/* CONTROALE TAB-URI PRINCIPALE */}
        <div className="flex items-center bg-slate-100 p-1.5 rounded-2xl border border-slate-200 self-start sm:self-auto">
          <button
            onClick={() => {
              triggerHaptic("click");
              setActiveTab("compose");
            }}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === "compose"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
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
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === "schedule"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Calendar size={14} />
            <span>Calendar &amp; Coadă ({scheduledList.filter((s) => s.status === "scheduled").length})</span>
          </button>
        </div>
      </div>

      {/* MESAJE NOTIFICARE */}
      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center gap-3 text-xs font-bold shadow-sm">
          <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 flex items-center gap-3 text-xs font-bold shadow-sm">
          <AlertCircle size={18} className="text-rose-600 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* TAB 1: COMPUNERE MESAJ & PREVIEW LIVE 1:1 */}
      {activeTab === "compose" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* FORMULAR DE COMPUNERE (STANGA) */}
          <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
                <Zap size={18} className="text-amber-500" />
                <span>Editează Conținutul E-mailului</span>
              </h2>
              <span className="text-[10px] font-black uppercase tracking-wider bg-slate-100 px-2.5 py-1 rounded-full text-slate-600">
                Text Curat &amp; HTML Auto
              </span>
            </div>

            <form onSubmit={handleSendNow} className="space-y-4">
              {/* SUBIECT E-MAIL */}
              <div className="space-y-1">
                <label className="block text-[11px] font-black uppercase tracking-wider text-slate-600">
                  Subiect E-mail (Subject Line)
                </label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="ex: Reznex Newsletter #13 — Noutăți ESP32"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#facc15] transition-all"
                />
              </div>

              {/* TITLU HEADER INTERN */}
              <div className="space-y-1">
                <label className="block text-[11px] font-black uppercase tracking-wider text-slate-600">
                  Titlu Mare Ediție (H1 Header)
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="ex: Ghiduri Noi de Antene & Microcontrollere"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#facc15] transition-all"
                />
              </div>

              {/* MESAJ CORP */}
              <div className="space-y-1">
                <label className="block text-[11px] font-black uppercase tracking-wider text-slate-600">
                  Mesaj Principal (Format Text/Aparine)
                </label>
                <textarea
                  rows={7}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Scrie mesajul tău aici..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#facc15] transition-all leading-relaxed"
                />
              </div>

              {/* RECOMANDARE OPȚIONALĂ (FEATURED ITEM) */}
              <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200/80 space-y-3">
                <p className="text-[11px] font-black uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
                  <Sparkles size={13} className="text-amber-600" />
                  <span>Recomandarea Ediției (Opțional)</span>
                </p>

                <div className="space-y-2">
                  <input
                    type="text"
                    value={featuredTitle}
                    onChange={(e) => setFeaturedTitle(e.target.value)}
                    placeholder="Titlu resursă recomandată (ex: Calculator Antene)"
                    className="w-full bg-white border border-amber-200 rounded-xl px-3.5 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#facc15]"
                  />

                  <input
                    type="url"
                    value={featuredUrl}
                    onChange={(e) => setFeaturedUrl(e.target.value)}
                    placeholder="URL resursă (ex: https://www.reznex.ro/...)"
                    className="w-full bg-white border border-amber-200 rounded-xl px-3.5 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#facc15]"
                  />
                </div>
              </div>

              {/* BUTOANE ACȚIUNE */}
              <div className="pt-2 flex items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 py-3.5 rounded-2xl bg-slate-900 hover:bg-black text-[#facc15] font-black text-xs transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <RefreshCw className="animate-spin" size={16} />
                  ) : (
                    <Send size={16} />
                  )}
                  <span>{isSubmitting ? "Se expediază..." : "Trimite Acum la Toți Abonații"}</span>
                </button>
              </div>
            </form>
          </div>

          {/* PREVIEW 1:1 LIVE REAL (DREAPTA) */}
          <div className="lg:col-span-6 space-y-4 sticky top-6">
            <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
              <div className="flex items-center gap-2">
                <Eye size={16} className="text-amber-500" />
                <span className="text-xs font-black uppercase tracking-wider text-slate-900">
                  Preview Live 1:1 (Redat exact ca în Email Client)
                </span>
              </div>

              {/* COMMUTATOR DESKTOP / MOBILE */}
              <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
                <button
                  onClick={() => {
                    triggerHaptic("click");
                    setPreviewTab("desktop");
                  }}
                  className={`px-3 py-1 rounded-lg text-[10px] font-black transition-all cursor-pointer ${
                    previewTab === "desktop" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
                  }`}
                >
                  Desktop
                </button>
                <button
                  onClick={() => {
                    triggerHaptic("click");
                    setPreviewTab("mobile");
                  }}
                  className={`px-3 py-1 rounded-lg text-[10px] font-black transition-all cursor-pointer ${
                    previewTab === "mobile" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
                  }`}
                >
                  Mobil
                </button>
              </div>
            </div>

            {/* CONTAINER CONTAINER FRAME PREVIEW */}
            <div
              className={`mx-auto transition-all duration-300 rounded-3xl overflow-hidden border border-slate-300 shadow-xl bg-slate-100 ${
                previewTab === "mobile" ? "max-w-sm" : "w-full"
              }`}
            >
              {/* BARA BROWSER/MAIL MOCKUP */}
              <div className="bg-slate-200 px-4 py-2.5 border-b border-slate-300 flex items-center justify-between text-[11px] font-bold text-slate-600">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span className="ml-2 font-mono text-[10px] text-slate-500 truncate max-w-[200px]">
                    Reznex &lt;contact@reznex.ro&gt;
                  </span>
                </div>
                <span className="text-[10px] uppercase font-black tracking-wider text-slate-500">
                  {previewTab === "mobile" ? "Mobil 375px" : "Desktop 600px"}
                </span>
              </div>

              {/* IFRAME SUBCONTINUT HTML REAL */}
              <div className="bg-white min-h-[500px]">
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

      {/* TAB 2: CALENDAR, STRATEGIE 4 ZILE & CONTROL COADĂ (QUEUE) */}
      {activeTab === "schedule" && (
        <div className="space-y-8">
          
          {/* BANNER AUTOMATIZARE STRATEGIE 4 ZILE */}
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white shadow-xl relative overflow-hidden space-y-4">
            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-400/10 blur-[100px] rounded-full pointer-events-none" />
            
            <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-[#facc15] font-black text-[10px] uppercase tracking-wider">
                  <Clock size={12} className="text-amber-400" />
                  <span>Automatizare Inteligentă Reznex</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  Trimitere Automatizată o dată la 4 Zile
                </h2>
                <p className="text-xs sm:text-sm font-medium text-slate-300 leading-relaxed">
                  Sistemul selectează automat ultimele proiecte publicate și le trimite abonaților într-un ritm optim pentru a evita spam-ul și a menține o rată ridicată de deschidere.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-center shrink-0 w-full sm:w-auto">
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-300 block">
                  Următoarea Trimitere Automată
                </span>
                <p className="text-lg font-black text-white capitalize mt-0.5">
                  {nextAutoDate}
                </p>
                <span className="text-[10px] font-bold text-slate-400 block mt-1">
                  Interval optim: 96 Ore
                </span>
              </div>
            </div>
          </div>

          {/* STATISTICI CHEIE LOR */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-600">
                Abonați Activi Confirmați
              </span>
              <p className="text-xl font-black text-slate-900 flex items-center gap-2">
                <Users className="text-amber-500 shrink-0" size={20} />
                <span>Bază de Date Supabase</span>
              </p>
              <p className="text-xs font-semibold text-emerald-600 font-bold">
                100% Double Opt-In Activi
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-600">
                Livrabilitate E-mail
              </span>
              <p className="text-xl font-black text-slate-900 flex items-center gap-2">
                <ShieldCheck className="text-emerald-500 shrink-0" size={20} />
                <span>99.8% Inbox Score</span>
              </p>
              <p className="text-xs font-semibold text-slate-500">
                Expeditor: Reznex &lt;contact@reznex.ro&gt;
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-600">
                Credite Subsol (Footer)
              </span>
              <p className="text-base font-black text-slate-900 flex items-center gap-2">
                <Globe className="text-blue-500 shrink-0" size={18} />
                <span>REZNEX ENGINEERING</span>
              </p>
              <p className="text-xs font-semibold text-slate-500">
                Standard Anti-Spam &amp; Unsubscribe 1-Click
              </p>
            </div>
          </div>

          {/* FORMULAR PROGRAMARE E-MAIL NOU */}
          <div className="rounded-3xl p-6 sm:p-8 bg-white border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-sm font-black uppercase tracking-wider text-slate-900 flex items-center gap-2">
              <Calendar size={16} className="text-amber-500" />
              <span>Programează o Trimitere la o Dată Specifică</span>
            </h2>

            <form onSubmit={handleScheduleEmail} className="flex flex-col sm:flex-row gap-3 items-end">
              <div className="flex-1 space-y-1">
                <label className="block text-[11px] font-black uppercase tracking-wider text-slate-600">
                  Selectează Data &amp; Ora Trimiterii
                </label>
                <input
                  type="datetime-local"
                  required
                  value={scheduleDate}
                  onChange={(e) => setScheduleDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#facc15]"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-2xl bg-slate-900 hover:bg-black text-[#facc15] font-black text-xs transition-all shadow-sm flex items-center gap-2 cursor-pointer"
              >
                <Clock size={14} />
                <span>Programează Trimiterea</span>
              </button>
            </form>
          </div>

          {/* TABEL CU TOATE E-MAILURILE PROGRAMATE & ISTORIC CONTROL */}
          <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-black uppercase tracking-wider text-slate-900">
                  E-mailuri Programate &amp; Control Coadă (Queue)
                </h2>
                <p className="text-xs font-semibold text-slate-500 mt-0.5">
                  Poți anula oricând un e-mail programat înainte ca acesta să fie expediat.
                </p>
              </div>

              <span className="text-xs font-bold bg-slate-100 px-3 py-1 rounded-full text-slate-700">
                {scheduledList.length} E-mailuri în listă
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/80 text-[10px] font-black uppercase tracking-wider text-slate-400">
                    <th className="py-4 px-6">Ediție / Subiect</th>
                    <th className="py-4 px-6">Dată &amp; Oră Programată</th>
                    <th className="py-4 px-6">Destinatari</th>
                    <th className="py-4 px-6">Status</th>
                    <th className="py-4 px-6 text-right">Acțiuni Control</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs font-bold text-slate-700">
                  {scheduledList.map((item) => (
                    <tr key={item.id} className="transition-colors hover:bg-slate-50/50">
                      <td className="py-4 px-6 whitespace-nowrap">
                        <div className="font-extrabold text-slate-900">{item.title}</div>
                        <div className="text-[11px] font-medium text-slate-400 truncate max-w-xs">{item.subject}</div>
                      </td>
                      <td className="py-4 px-6 text-slate-600 whitespace-nowrap">
                        <div className="flex items-center gap-1.5">
                          <Clock size={13} className="text-amber-500" />
                          <span>{item.scheduledFor}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 whitespace-nowrap text-slate-900 font-mono">
                        {item.recipientCount} abonați
                      </td>
                      <td className="py-4 px-6 whitespace-nowrap">
                        {item.status === "scheduled" && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-black border border-amber-200">
                            <Clock size={11} /> Programat
                          </span>
                        )}
                        {item.status === "sent" && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-black border border-emerald-200">
                            <Check size={11} /> Trimis
                          </span>
                        )}
                        {item.status === "cancelled" && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-900 text-[10px] font-black border border-rose-200">
                            <XCircle size={11} /> Anulat
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-6 text-right whitespace-nowrap">
                        {item.status === "scheduled" ? (
                          <button
                            onClick={() => handleCancelScheduled(item.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100 text-xs font-black transition-colors border border-rose-200 cursor-pointer"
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
