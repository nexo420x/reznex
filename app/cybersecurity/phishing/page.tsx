"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import { useLocale } from "@/context/LocaleContext";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import {
  ArrowLeft,
  Mail,
  AlertTriangle,
  ShieldCheck,
  Clock,
  Sparkles,
  ChevronRight,
  Fish,
  Search,
  ExternalLink,
  Lock,
  UserCheck,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Smartphone,
  MessageSquare,
  PhoneCall,
  FileWarning,
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});



export default function LessonPhishingPage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  // Stare pentru simulatorul interactiv de analiza email
  const [inspectorActive, setInspectorActive] = useState(true);
  const [selectedScenario, setSelectedScenario] = useState<"bank" | "package" | "legit">("bank");

  return (
    <div className={`${inter.variable} min-h-screen bg-[#fcfcfd] dark:bg-[#09090b] text-zinc-950 dark:text-zinc-100 font-sans selection:bg-[#facc15] selection:text-black relative flex flex-col justify-between`}>

      <Navbar />

      <main className="relative z-10 pt-28 pb-20 px-4 sm:px-6 max-w-4xl mx-auto w-full flex-1 space-y-10">
        
        {/* TOP BAR */}
        <Link 
          href="/cybersecurity" 
          className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{tr("Înapoi la toate lecțiile", "Back to all lessons")}</span>
        </Link>

        {/* HEADER LECȚIE */}
        <div className="space-y-4 border-b border-zinc-200/80 dark:border-white/[0.08] pb-8">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] font-black uppercase tracking-widest bg-red-600 text-white px-3 py-1 rounded-full">
              {tr("Lecția 4 • ÎNȘELĂTORII ȘI INGINERIE SOCIALĂ", "Lesson 4 • SCAMS & SOCIAL ENGINEERING")}
            </span>
            <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-400">
              <Clock className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
              <span>{tr("9 minute • studiu de caz", "9-minute case study")}</span>
            </div>
            <span className="text-[10px] font-extrabold text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-white/[0.06] px-2.5 py-0.5 rounded-full border border-zinc-200/80 dark:border-white/[0.08]">
              {tr("O capcană veche și periculoasă", "An old and dangerous trap")}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 dark:text-white tracking-tight leading-[1.1]">
            {tr("Phishing: manipulare psihologică și cum să recunoști capcanele", "Phishing: how social engineering works and how to spot it")}
          </h1>

          {/* CONCEPTUL CENTRAL */}
          <div className="rounded-2xl bg-[#facc15]/20 border border-[#facc15]/60 p-4 text-xs sm:text-sm font-semibold text-zinc-950 flex items-start gap-3 shadow-2xs dark:text-zinc-100">
            <Sparkles className="h-5 w-5 text-zinc-950 shrink-0 mt-0.5 dark:text-zinc-100" />
            <div>
              <strong className="font-black text-zinc-950 block mb-0.5 dark:text-zinc-100">{tr("Ce este phishing-ul?", "What is phishing?")}</strong>
              {tr("Phishing-ul este o formă de inginerie socială: un mesaj sau apel se dă drept o persoană ori organizație de încredere și încearcă să te convingă să divulgi date, să trimiți bani sau să deschizi un fișier ori link periculos.", "Phishing is a form of social engineering: a message or call pretends to come from someone you trust and tries to get you to share information, send money, or open a harmful file or link.")}
            </div>
          </div>
        </div>

        {/* MOC 1: SIMULATOR INTERACTIV DE DISSECTIE EMAIL PHISHING */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
              <Search className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
              <h2>{tr("1. Analizator interactiv de e-mailuri suspecte", "1. Interactive suspicious-email inspector")}</h2>
            </div>
            <span className="text-xs font-bold text-zinc-400">{tr("Analizează indiciile", "Review the clues")}</span>
          </div>

          <div className="rounded-2xl bg-zinc-950 text-white p-5 sm:p-6 space-y-6 shadow-xl border border-zinc-800">
            {/* TABS SI CONTROALE */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => setSelectedScenario("bank")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all ${
                    selectedScenario === "bank"
                      ? "bg-[#facc15] text-zinc-950"
                      : "bg-zinc-900 text-zinc-400 hover:text-white"
                  }`}
                >
                  {tr("Mesaj bancar fals", "Fake bank message")}
                </button>
                <button
                  onClick={() => setSelectedScenario("package")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all ${
                    selectedScenario === "package"
                      ? "bg-[#facc15] text-zinc-950"
                      : "bg-zinc-900 text-zinc-400 hover:text-white"
                  }`}
                >
                  {tr("Taxă de livrare falsă", "Fake delivery fee")}
                </button>
                <button
                  onClick={() => setSelectedScenario("legit")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all ${
                    selectedScenario === "legit"
                      ? "bg-[#facc15] text-zinc-950"
                      : "bg-zinc-900 text-zinc-400 hover:text-white"
                  }`}
                >
                  {tr("E-mail legitim", "Legitimate email")}
                </button>
              </div>

              <button
                onClick={() => setInspectorActive(!inspectorActive)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-black transition-all ${
                  inspectorActive ? "bg-red-600 text-white" : "bg-zinc-800 text-zinc-300"
                }`}
              >
                {inspectorActive ? tr("Analiză: ACTIVATĂ", "Inspector: ON") : tr("Analiză: DEZACTIVATĂ", "Inspector: OFF")}
              </button>
            </div>

            {/* CASETA EMAIL INTERACTIVA */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 sm:p-5 space-y-4 font-sans text-xs">
              {/* HEADER EMAIL */}
              <div className="space-y-2 border-b border-zinc-800 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-zinc-500 font-bold w-16 dark:text-zinc-400">{tr("De la:", "From:")}</span>
                  {selectedScenario === "bank" && (
                    <span className={`font-mono ${inspectorActive ? "bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded border border-red-500/40" : "text-zinc-200"}`}>
                      {tr("Securitatea Băncii ", "Bank Security ")}<code className="text-zinc-400">&lt;suport-actualizare@banca-securitate-ro.com&gt;</code>
                    </span>
                  )}
                  {selectedScenario === "package" && (
                    <span className={`font-mono ${inspectorActive ? "bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded border border-red-500/40" : "text-zinc-200"}`}>
                      {tr("Serviciu de livrare ", "Delivery Service ")}<code className="text-zinc-400">&lt;no-reply@post-express-track-update.net&gt;</code>
                    </span>
                  )}
                  {selectedScenario === "legit" && (
                    <span className="font-mono text-emerald-400">
                      {tr("Banca Oficială ", "Official Bank ")}<code className="text-zinc-400">&lt;notificari@bancaofficial.ro&gt;</code>
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-zinc-500 font-bold w-16 dark:text-zinc-400">{tr("Subiect:", "Subject:")}</span>
                  {selectedScenario === "bank" && (
                    <span className={`font-bold ${inspectorActive ? "text-red-400" : "text-zinc-100"}`}>
                      {tr("URGENT: Contul va fi blocat în 24 de ore!", "URGENT: Your account will be locked in 24 hours!")}
                    </span>
                  )}
                  {selectedScenario === "package" && (
                    <span className={`font-bold ${inspectorActive ? "text-red-400" : "text-zinc-100"}`}>
                      {tr("Livrarea a eșuat. Plătiți taxa de 4,99 RON.", "Delivery failed. Pay the 4.99 RON fee.")}
                    </span>
                  )}
                  {selectedScenario === "legit" && (
                    <span className="font-bold text-zinc-100">
                      {tr("Extrasul lunar este disponibil în aplicația oficială", "Your monthly statement is available in the official app")}
                    </span>
                  )}
                </div>
              </div>

              {/* CORP EMAIL */}
              <div className="space-y-3 leading-relaxed text-zinc-300">
                {selectedScenario === "bank" && (
                  <>
                    <p>{tr("Stimate client,", "Dear customer,")}</p>
                    <p>{tr("Am detectat activități neobișnuite pe contul dvs. Confirmați-vă imediat identitatea pentru a evita suspendarea.", "We detected unusual activity on your account. Verify your identity now to avoid suspension.")}</p>
                    <div className="py-2">
                      <span className={`inline-block px-4 py-2 rounded font-bold cursor-pointer ${
                        inspectorActive ? "bg-red-600 text-white ring-2 ring-red-400" : "bg-blue-600 text-white"
                      }`}>
                        {inspectorActive ? tr("LINK FALS ➔ http://banca-securitate-ro.com/login", "FAKE LINK ➔ http://banca-securitate-ro.com/login") : tr("Verifică contul acum", "Verify your account")}
                      </span>
                    </div>
                    <p className="text-zinc-500 text-[11px] dark:text-zinc-400">{tr("Dacă nu acționați în 24 de ore, cardul va fi anulat.", "If you don’t act within 24 hours, your card will be cancelled.")}</p>
                  </>
                )}

                {selectedScenario === "package" && (
                  <>
                    <p>{tr("Coletul #RO-982142 este în depozit, dar adresa de livrare este incompletă.", "Parcel #RO-982142 is at the depot, but the delivery address is incomplete.")}</p>
                    <p>{tr("Plătiți o taxă de re-expediere pentru a evita returnarea coletului.", "Pay a redelivery fee to avoid having the parcel returned.")}</p>
                    <div className="py-2">
                      <span className={`inline-block px-4 py-2 rounded font-bold cursor-pointer ${
                        inspectorActive ? "bg-red-600 text-white ring-2 ring-red-400" : "bg-blue-600 text-white"
                      }`}>
                        {inspectorActive ? tr("LINK FALS ➔ http://post-express-track.net/taxa", "FAKE LINK ➔ http://post-express-track.net/fee") : tr("Actualizează adresa și plătește", "Update address and pay")}
                      </span>
                    </div>
                  </>
                )}

                {selectedScenario === "legit" && (
                  <>
                    <p>{tr("Bună ziua,", "Hello,")}</p>
                    <p>{tr("Extrasul de cont pentru luna trecută este disponibil în aplicația de mobile banking.", "Last month’s statement is ready to view in your mobile banking app.")}</p>
                    <p className="text-zinc-400 italic">{tr("Banca nu îți va cere parola sau codul de verificare printr-un link din e-mail.", "Your bank won’t ask for your password or verification code through an email link.")}</p>
                  </>
                )}
              </div>
            </div>

            {/* EXPLICAȚIA INSPECTORULUI */}
            {inspectorActive && (
              <div className="bg-zinc-900/90 border border-zinc-800 p-4 rounded-xl text-xs space-y-2">
                <div className="text-[10px] font-black text-[#facc15] uppercase tracking-widest">
                  {selectedScenario === "legit" ? tr("REZULTAT: E-MAIL LEGITIM", "RESULT: LEGITIMATE EMAIL") : tr("REZULTAT: POSIBIL ATAC DE PHISHING", "RESULT: POSSIBLE PHISHING ATTEMPT")}
                </div>
                {selectedScenario !== "legit" ? (
                  <ul className="space-y-1.5 text-zinc-300 font-semibold list-disc list-inside">
                    <li><strong className="text-red-400">{tr("Domeniu suspect:", "Suspicious domain:")}</strong> {tr("Adresa nu folosește domeniul oficial și adaugă termeni care par credibili (de exemplu, ", "The address doesn’t use the official domain and adds plausible-sounding terms (for example, ")}<code className="text-[#facc15]">banca-securitate-ro.com</code>).</li>
                    <li><strong className="text-red-400">{tr("Presiune și urgență:", "Pressure and urgency:")}</strong> {tr("Amenință cu blocarea contului sau pierderea coletului pentru a te grăbi.", "Threatens to lock your account or return your parcel to rush you.")}</li>
                    <li><strong className="text-red-400">{tr("Formulare generică:", "Generic greeting:")}</strong> {tr("Folosește „Stimate client” în locul unei comunicări personalizate.", "Uses “Dear customer” instead of a personalized greeting.")}</li>
                  </ul>
                ) : (
                  <p className="text-emerald-400 font-semibold">
                    {tr("Exemplul pare mai puțin suspect, dar nicio singură caracteristică nu dovedește că un e-mail este autentic. Verifică expeditorul și consultă contul doar din aplicația sau site-ul accesat independent.", "This example looks less suspicious, but no single clue proves an email is genuine. Verify the sender and check your account only through the app or website you open independently.")}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* MOC 2: TIPURILE PRINCIPALE DE PHISHING (DICȚIONAR COMPREHENSIV) */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
            <HelpCircle className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
            <h2>{tr("2. Forme de phishing: de la SMS la apeluri", "2. Phishing formats: from texts to phone calls")}</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {tr("Phishing-ul poate veni prin e-mail, SMS, apel sau mesaje directe. Scopul este adesea să obțină informații, acces ori bani.", "Phishing can arrive by email, text, phone call, or direct message. The goal is often to steal information, gain access, or get money.")}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-white/[0.06] pb-2">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-zinc-900 dark:text-zinc-100" />
                  <span className="text-xs font-black text-zinc-950 dark:text-white">Spear Phishing</span>
                </div>
                <span className="text-[10px] font-mono text-zinc-400">{tr("Atac țintit", "Targeted attack")}</span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                {tr("Mesajul este personalizat pentru o persoană sau organizație, folosind detalii publice ori obținute anterior pentru a părea credibil.", "The message is tailored to a person or organization, using public or previously obtained details to appear credible.")}
              </p>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-white/[0.06] pb-2">
                <div className="flex items-center gap-2">
                  <Smartphone className="h-4 w-4 text-zinc-900 dark:text-zinc-100" />
                  <span className="text-xs font-black text-zinc-950 dark:text-white">Smishing (SMS Phishing)</span>
                </div>
                <span className="text-[10px] font-mono text-zinc-400">{tr("SMS și mesaje text", "Text messages")}</span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                {tr("Mesaje care pretind că ai un colet blocat, o plată restantă sau un cont suspendat și te îndeamnă să urmezi un link. Linkurile și afirmațiile trebuie verificate separat.", "Texts claiming you have a held parcel, an overdue payment, or a suspended account and urging you to follow a link. Verify both the claims and links independently.")}
              </p>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-white/[0.06] pb-2">
                <div className="flex items-center gap-2">
                  <PhoneCall className="h-4 w-4 text-zinc-900 dark:text-zinc-100" />
                  <span className="text-xs font-black text-zinc-950 dark:text-white">Vishing (Voice Phishing)</span>
                </div>
                <span className="text-[10px] font-mono text-zinc-400">{tr("Apeluri telefonice", "Phone calls")}</span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                {tr("Apelantul pretinde că reprezintă o bancă, o autoritate sau o companie și încearcă să obțină coduri de verificare ori acces la cont. Închide și contactează organizația folosind un număr verificat independent.", "The caller claims to represent a bank, authority, or company and tries to obtain verification codes or account access. Hang up and contact the organization using a number you verify independently.")}
              </p>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-white/[0.06] pb-2">
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-zinc-900 dark:text-zinc-100" />
                  <span className="text-xs font-black text-zinc-950 dark:text-white">Whaling</span>
                </div>
                <span className="text-[10px] font-mono text-zinc-400">{tr("Atacuri asupra conducerii", "Executive targeting")}</span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                {tr("O formă de phishing țintit care încearcă să convingă persoane cu autoritate financiară să aprobe transferuri sau să divulge date sensibile.", "A form of targeted phishing that tries to persuade people with financial authority to approve transfers or disclose sensitive information.")}
              </p>
            </div>
          </div>
        </div>

        {/* MOC 3: SITUAȚIE REALĂ DIN ROMÂNIA (STUDIU DE CAZ) */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
            <FileWarning className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
            <h2>{tr("3. Studiu de caz: înșelătorii de tip marketplace", "3. Case study: marketplace scams")}</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {tr("Iată un scenariu frecvent de înșelătorie la vânzările online. Verifică întotdeauna fluxul actual direct în aplicația oficială a platformei.", "Here’s a common online marketplace scam pattern. Always check the current process directly in the platform’s official app.")}
          </p>

          <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-5 shadow-2xs space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-center text-xs font-bold">
              <div className="bg-zinc-50 dark:bg-[#18181b] border border-zinc-200/80 dark:border-white/[0.08] p-3 rounded-xl space-y-1">
                <span className="text-[10px] font-black text-zinc-400 block">{tr("PASUL 1", "STEP 1")}</span>
                <span className="block text-zinc-950 dark:text-white">{tr("Mesaj de la cumpărător", "Buyer message")}</span>
                <p className="text-[10px] text-zinc-500 font-medium dark:text-zinc-400">{tr("După publicarea anunțului, cineva te contactează în afara platformei și pretinde că este interesat.", "After you post a listing, someone contacts you outside the platform and claims to be interested.")}</p>
              </div>

              <div className="bg-zinc-50 dark:bg-[#18181b] border border-zinc-200/80 dark:border-white/[0.08] p-3 rounded-xl space-y-1">
  <span className="text-[10px] font-black text-amber-600 bg-amber-100 px-2 py-0.5 rounded-full block w-max mx-auto dark:text-amber-300 dark:bg-amber-950/30 ">
    {tr("PASUL 2", "STEP 2")}
  </span>
  <span className="block text-zinc-950 font-bold dark:text-zinc-100">{tr("Un link către o pagină falsă", "A link to a fake page")}</span>
  <p className="text-[10px] text-zinc-500 font-medium dark:text-zinc-400">
    {tr("Persoana susține că a plătit și îți trimite un link pentru a „încasa” banii sau a confirma livrarea.", "They claim to have paid and send a link to “receive” the money or confirm delivery.")}
  </p>
</div>

              <div className="bg-zinc-50 dark:bg-[#18181b] border border-zinc-200/80 dark:border-white/[0.08] p-3 rounded-xl space-y-1">
                <span className="text-[10px] font-black text-red-500 block">{tr("PASUL 3", "STEP 3")}</span>
                <span className="block text-zinc-950 dark:text-white">{tr("Formular de plată fals", "Fake payment form")}</span>
                <p className="text-[10px] text-zinc-500 font-medium dark:text-zinc-400">{tr("Pagina imită un serviciu cunoscut și cere datele cardului sau coduri de verificare.", "The page imitates a known service and asks for card details or verification codes.")}</p>
              </div>

              <div className="bg-zinc-50 dark:bg-[#18181b] border border-zinc-200/80 dark:border-white/[0.08] p-3 rounded-xl space-y-1">
                <span className="text-[10px] font-black text-red-600 block dark:text-red-300 ">{tr("PASUL 4", "STEP 4")}</span>
                <span className="block text-zinc-950 dark:text-white">{tr("Folosirea abuzivă a datelor", "Misuse of your details")}</span>
                <p className="text-[10px] text-zinc-500 font-medium dark:text-zinc-400">{tr("Datele trimise pot fi folosite pentru tentative de plată sau preluarea contului.", "The information you submit may be used in payment attempts or account takeover.")}</p>
              </div>
            </div>

            <div className="bg-red-50 dark:bg-red-950/20 border border-red-200/80 dark:border-red-500/20 text-red-950 dark:text-red-200 p-4 rounded-xl text-xs font-semibold flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-red-600 shrink-0 mt-0.5 dark:text-red-300 " />
              <div>
                <strong>{tr("Regulă de bază:", "A key rule:")}</strong> {tr("Nu introduce datele cardului sau coduri de verificare într-un link primit de la un cumpărător pentru a „primi” bani. Verifică plățile în aplicația oficială și contactează banca imediat dacă ai divulgat date.", "Don’t enter card details or verification codes in a buyer’s link to “receive” money. Check payments in the official app and contact your bank immediately if you shared sensitive details.")}
              </div>
            </div>
          </div>
        </div>

        {/* MOC 4: CE SĂ FACI DACĂ AI CĂZUT ÎN CAPCANĂ */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
            <ShieldCheck className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
            <h2>{tr("4. Ce faci dacă ai divulgat datele?", "4. What to do if you shared your details")}</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {tr("Dacă ai introdus date pe o pagină suspectă, acționează rapid:", "If you entered information on a suspicious page, act quickly:")}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <span className="text-xs font-black text-[#facc15]">{tr("1. Blochează cardul", "1. Lock your card")}</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                {tr("Folosește aplicația oficială a băncii sau numărul de pe card pentru a-l bloca și a raporta tranzacțiile suspecte.", "Use your bank’s official app or the number on your card to lock it and report suspicious transactions.")}
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <span className="text-xs font-black text-[#facc15]">{tr("2. Schimbă parolele", "2. Change your passwords")}</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                {tr("Schimbă parola folosind site-ul sau aplicația oficială și revocă sesiunile active. Dacă ai reutilizat parola, schimb-o și pe celelalte conturi.", "Change the password through the official site or app and revoke active sessions. If you reused it, change it on your other accounts too.")}
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <span className="text-xs font-black text-[#facc15]">{tr("3. Raportează incidentul", "3. Report the incident")}</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                {tr("Raportează incidentul băncii și platformei implicate. Pentru pași actuali de raportare în România, consultă canalele oficiale ale DNSC și ale autorităților.", "Report the incident to your bank and the platform involved. For current reporting steps in Romania, consult official DNSC and law-enforcement channels.")}
              </p>
            </div>
          </div>
        </div>

        {/* BARA DE NAVIGARE LECȚIE URMĂTOARE */}
        <div className="pt-6 border-t border-zinc-200/80 dark:border-white/[0.08] flex items-center justify-between">
          <Link
            href="/cybersecurity/mitm"
            className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{tr("Lecția 3: Atacurile MITM", "Lesson 3: Man-in-the-middle attacks")}</span>
          </Link>
          
          <Link
            href="/cybersecurity/ddos"
            className="inline-flex items-center gap-2 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 px-5 py-3 rounded-full text-xs font-black hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all shadow-md hover:scale-105"
          >
            <span>{tr("Lecția următoare: atacurile DDoS", "Next lesson: DDoS attacks")}</span>
            <ChevronRight className="h-4 w-4 text-[#facc15]" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
