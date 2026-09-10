"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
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

function ReznexBackgroundLogo() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center select-none">
      <div 
        className="absolute inset-0 opacity-[0.015]" 
        style={{
          backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />
      <motion.div
        animate={{ rotate: [0, 360], scale: [1, 1.04, 1] }}
        transition={{
          rotate: { duration: 140, repeat: Infinity, ease: "linear" },
          scale: { duration: 16, repeat: Infinity, ease: "easeInOut" },
        }}
        className="w-[800px] h-[800px] sm:w-[1000px] sm:h-[1000px] relative opacity-[0.015] grayscale mix-blend-multiply"
      >
        <Image src="/vercel.svg" alt="Reznex Background" fill priority className="object-contain" />
      </motion.div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-[#facc15]/8 blur-[160px] rounded-full" />
    </div>
  );
}

export default function LessonPhishingPage() {
  // Stare pentru simulatorul interactiv de analiza email
  const [inspectorActive, setInspectorActive] = useState(true);
  const [selectedScenario, setSelectedScenario] = useState<"bank" | "package" | "legit">("bank");

  return (
    <div className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans selection:bg-[#facc15] selection:text-black relative flex flex-col justify-between`}>
      <ReznexBackgroundLogo />
      <Navbar />

      <main className="relative z-10 pt-28 pb-20 px-4 sm:px-6 max-w-4xl mx-auto w-full flex-1 space-y-10">
        
        {/* TOP BAR */}
        <Link 
          href="/cybersecurity" 
          className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 hover:text-zinc-950 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Înapoi la toate lecțiile</span>
        </Link>

        {/* HEADER LECȚIE */}
        <div className="space-y-4 border-b border-zinc-200/80 pb-8">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] font-black uppercase tracking-widest bg-red-600 text-white px-3 py-1 rounded-full">
              Lecția 4 • INȘELĂCIUNE & INGINERIE SOCIALĂ
            </span>
            <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-400">
              <Clock className="h-3.5 w-3.5 text-zinc-500" />
              <span>9 min studiu de caz</span>
            </div>
            <span className="text-[10px] font-extrabold text-zinc-600 bg-zinc-100 px-2.5 py-0.5 rounded-full border border-zinc-200/80">
              Cea Mai Veche & Periculoasă Capcană
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 tracking-tight leading-[1.1]">
            Phishing-ul: Arta manipulării psihologice și cum identifici capcanele
          </h1>

          {/* CONCEPTUL CENTRAL */}
          <div className="rounded-2xl bg-[#facc15]/20 border border-[#facc15]/60 p-4 text-xs sm:text-sm font-semibold text-zinc-950 flex items-start gap-3 shadow-2xs">
            <Sparkles className="h-5 w-5 text-zinc-950 shrink-0 mt-0.5" />
            <div>
              <strong className="font-black text-zinc-950 block mb-0.5">Ce este de fapt Phishing-ul?</strong>
              Peste 90% dintre atacurile cibernetice reușite nu sparg sisteme prin cod sofisticat, ci prin păcălirea oamenilor. Phishing-ul este o tehnică de inginerie socială prin care un atacator trimite un mesaj fals (email, SMS, apel) impersonând o entitate de încredere (bancă, curier, coleg) pentru a te determina să transmiți parole, date bancare sau să descarci fișiere infectate.
            </div>
          </div>
        </div>

        {/* MOC 1: SIMULATOR INTERACTIV DE DISSECTIE EMAIL PHISHING */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
              <Search className="h-5 w-5 text-zinc-900" />
              <h2>1. Inspector Interactiv de Email-uri Suspicioase</h2>
            </div>
            <span className="text-xs font-bold text-zinc-400">Analizează elementele</span>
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
                  Capcană Bancară
                </button>
                <button
                  onClick={() => setSelectedScenario("package")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all ${
                    selectedScenario === "package"
                      ? "bg-[#facc15] text-zinc-950"
                      : "bg-zinc-900 text-zinc-400 hover:text-white"
                  }`}
                >
                  Colet Blocat Curier
                </button>
                <button
                  onClick={() => setSelectedScenario("legit")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all ${
                    selectedScenario === "legit"
                      ? "bg-[#facc15] text-zinc-950"
                      : "bg-zinc-900 text-zinc-400 hover:text-white"
                  }`}
                >
                  Email Legitim
                </button>
              </div>

              <button
                onClick={() => setInspectorActive(!inspectorActive)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-black transition-all ${
                  inspectorActive ? "bg-red-500 text-white" : "bg-zinc-800 text-zinc-300"
                }`}
              >
                {inspectorActive ? "Lupă Detecție: ACTIVATĂ" : "Lupă Detecție: DEZACTIVATĂ"}
              </button>
            </div>

            {/* CASETA EMAIL INTERACTIVA */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 sm:p-5 space-y-4 font-sans text-xs">
              {/* HEADER EMAIL */}
              <div className="space-y-2 border-b border-zinc-800 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-zinc-500 font-bold w-16">De la:</span>
                  {selectedScenario === "bank" && (
                    <span className={`font-mono ${inspectorActive ? "bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded border border-red-500/40" : "text-zinc-200"}`}>
                      Securitate Banca <code className="text-zinc-400">&lt;suport-actualizare@banca-securitate-ro.com&gt;</code>
                    </span>
                  )}
                  {selectedScenario === "package" && (
                    <span className={`font-mono ${inspectorActive ? "bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded border border-red-500/40" : "text-zinc-200"}`}>
                      Serviciu Livrări <code className="text-zinc-400">&lt;no-reply@post-express-track-update.net&gt;</code>
                    </span>
                  )}
                  {selectedScenario === "legit" && (
                    <span className="font-mono text-emerald-400">
                      Banca Oficială <code className="text-zinc-400">&lt;notificari@bancaofficial.ro&gt;</code>
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-zinc-500 font-bold w-16">Subiect:</span>
                  {selectedScenario === "bank" && (
                    <span className={`font-bold ${inspectorActive ? "text-red-400" : "text-zinc-100"}`}>
                      URGENT: Contul dumneavoastră va fi blocat în 24 de ore!
                    </span>
                  )}
                  {selectedScenario === "package" && (
                    <span className={`font-bold ${inspectorActive ? "text-red-400" : "text-zinc-100"}`}>
                      Coletul dumneavoastră nu a putut fi livrat. Plătiți taxa de 4.99 RON.
                    </span>
                  )}
                  {selectedScenario === "legit" && (
                    <span className="font-bold text-zinc-100">
                      Extrasul tău de cont lunar este disponibil în aplicație
                    </span>
                  )}
                </div>
              </div>

              {/* CORP EMAIL */}
              <div className="space-y-3 leading-relaxed text-zinc-300">
                {selectedScenario === "bank" && (
                  <>
                    <p>Stimate client,</p>
                    <p>Am detectat activități neobișnuite pe contul dvs. Pentru a evita suspendarea definitivă, trebuie să vă confirmați identitatea imediat.</p>
                    <div className="py-2">
                      <span className={`inline-block px-4 py-2 rounded font-bold cursor-pointer ${
                        inspectorActive ? "bg-red-600 text-white ring-2 ring-red-400" : "bg-blue-600 text-white"
                      }`}>
                        {inspectorActive ? "LINK FALS ➔ http://banca-securitate-ro.com/login" : "Verifică Contul Acum"}
                      </span>
                    </div>
                    <p className="text-zinc-500 text-[11px]">Dacă nu acționați în 24 ore, cardul va fi anulat.</p>
                  </>
                )}

                {selectedScenario === "package" && (
                  <>
                    <p>Coletul #RO-982142 se află în depozit dar adresa de livrare este incompletă.</p>
                    <p>Vă rugăm să achitați re-expedierea pentru a evita returnarea la expeditor.</p>
                    <div className="py-2">
                      <span className={`inline-block px-4 py-2 rounded font-bold cursor-pointer ${
                        inspectorActive ? "bg-red-600 text-white ring-2 ring-red-400" : "bg-blue-600 text-white"
                      }`}>
                        {inspectorActive ? "LINK FALS ➔ http://post-express-track.net/taxa" : "Actualizează Adresa și Plătește"}
                      </span>
                    </div>
                  </>
                )}

                {selectedScenario === "legit" && (
                  <>
                    <p>Buni găsit,</p>
                    <p>Extrasul de cont pentru luna precedentă a fost generat și poate fi consultat în siguranță direct din aplicația de Mobile Banking.</p>
                    <p className="text-zinc-400 italic">Banca nu îți va cere niciodată parola sau codul SMS prin e-mail sau link-uri externe.</p>
                  </>
                )}
              </div>
            </div>

            {/* EXPLICAȚIA INSPECTORULUI */}
            {inspectorActive && (
              <div className="bg-zinc-900/90 border border-zinc-800 p-4 rounded-xl text-xs space-y-2">
                <div className="text-[10px] font-black text-[#facc15] uppercase tracking-widest">
                  {selectedScenario === "legit" ? "REZULTAT ANALIZĂ: EMAIL LEGITIM" : "REZULTAT ANALIZĂ: ATAC PHISHING DETECTAT"}
                </div>
                {selectedScenario !== "legit" ? (
                  <ul className="space-y-1.5 text-zinc-300 font-semibold list-disc list-inside">
                    <li><strong className="text-red-400">Domeniu expeditor suspect:</strong> Adresa nu aparține domeniului oficial. Folosește cuvinte adăugate artificial (ex: <code className="text-[#facc15]">banca-securitate-ro.com</code>).</li>
                    <li><strong className="text-red-400">Urgență artificială:</strong> Te amenință cu blocarea contului sau pierderea pachetului pentru a te panica și a te face să acționezi fără să gândești.</li>
                    <li><strong className="text-red-400">Formulări generice:</strong> "Stimate client" în loc de numele tău real.</li>
                  </ul>
                ) : (
                  <p className="text-emerald-400 font-semibold">
                    Emailul folosește un domeniu oficial, nu conține linkuri suspecte de autentificare și te îndrumă să folosești aplicația oficială în loc să introduci date pe un site web.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* MOC 2: TIPURILE PRINCIPALE DE PHISHING (DICȚIONAR COMPREHENSIV) */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
            <HelpCircle className="h-5 w-5 text-zinc-900" />
            <h2>2. Variantele Atacului: De la SMS la Apeluri telefonice</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 leading-relaxed">
            Phishing-ul a evoluat dincolo de simplul e-mail. Astăzi atacatorii folosesc canale multiple pentru a infecta dispozitive sau a fura bani:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-zinc-900" />
                  <span className="text-xs font-black text-zinc-950">Spear Phishing</span>
                </div>
                <span className="text-[10px] font-mono text-zinc-400">Atac Țintit</span>
              </div>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                Atacul nu este trimis în masă, ci este personalizat pentru o singură persoană sau companie. Atacatorul folosește numele tău, numele șefului tău sau detalii din profilul de LinkedIn pentru a părea extrem de credibil.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                <div className="flex items-center gap-2">
                  <Smartphone className="h-4 w-4 text-zinc-900" />
                  <span className="text-xs font-black text-zinc-950">Smishing (SMS Phishing)</span>
                </div>
                <span className="text-[10px] font-mono text-zinc-400">Mesaje SMS</span>
              </div>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                SMS-uri capcană care pretind că ai un colet blocat la poștă, o plată neefectuată sau un cont de Netflix suspendat. Conțin mereu un link scurt malițios.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                <div className="flex items-center gap-2">
                  <PhoneCall className="h-4 w-4 text-zinc-900" />
                  <span className="text-xs font-black text-zinc-950">Vishing (Voice Phishing)</span>
                </div>
                <span className="text-[10px] font-mono text-zinc-400">Apeluri Telefonice</span>
              </div>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                Hackerii te sună pretinzând că sunt reprezentanți ai băncii, ai poliției sau ai Microsoft. Îți spun că contul tău este atacat și îți cer codurile de securitate primite prin SMS pentru a rezolva problema.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-zinc-900" />
                  <span className="text-xs font-black text-zinc-950">Whaling</span>
                </div>
                <span className="text-[10px] font-mono text-zinc-400">Vânarea Executivilor</span>
              </div>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                Un tip de spear-phishing îndreptat exclusiv către directorii executivi (CEO, CFO) sau contabili, încercând să aprobe transferuri bancare urgente fictive către conturile atacatorilor.
              </p>
            </div>
          </div>
        </div>

        {/* MOC 3: SITUAȚIE REALĂ DIN ROMÂNIA (STUDIU DE CAZ) */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
            <FileWarning className="h-5 w-5 text-zinc-900" />
            <h2>3. Studiu de Caz: Scam-ul OLX & OLX Pay în România</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 leading-relaxed">
            Să analizăm pașii unui atac real care a afectat mii de români pe platformele de vânzări second-hand:
          </p>

          <div className="rounded-2xl bg-white border border-zinc-200 p-5 shadow-2xs space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-center text-xs font-bold">
              <div className="bg-zinc-50 border border-zinc-200/80 p-3 rounded-xl space-y-1">
                <span className="text-[10px] font-black text-zinc-400 block">PASUL 1</span>
                <span className="block text-zinc-950">Contact pe WhatsApp</span>
                <p className="text-[10px] text-zinc-500 font-medium">Cum pui un anunț de vânzare, ești contactat rapid pe WhatsApp de pe un număr străin sau de card preplătit.</p>
              </div>

              <div className="bg-zinc-50 border border-zinc-200/80 p-3 rounded-xl space-y-1">
  <span className="text-[10px] font-black text-amber-600 bg-amber-100 px-2 py-0.5 rounded-full block w-max mx-auto">
    PASUL 2
  </span>
  <span className="block text-zinc-950 font-bold">Propagarea Linkului</span>
  <p className="text-[10px] text-zinc-500 font-medium">
    Cumpărătorul susține că a plătit deja prin OLX Pay și îți trimite un link scurt unde să îți introduci banii.
  </p>
</div>

              <div className="bg-zinc-50 border border-zinc-200/80 p-3 rounded-xl space-y-1">
                <span className="text-[10px] font-black text-red-500 block">PASUL 3</span>
                <span className="block text-zinc-950">Site-ul Clonal</span>
                <p className="text-[10px] text-zinc-500 font-medium">Linkul deschide o pagină care arată identic cu OLX, dar care cere datele cardului tău (număr, dată, CVC) pentru a primi banii.</p>
              </div>

              <div className="bg-zinc-50 border border-zinc-200/80 p-3 rounded-xl space-y-1">
                <span className="text-[10px] font-black text-red-600 block">PASUL 4</span>
                <span className="block text-zinc-950">Golirea Contului</span>
                <p className="text-[10px] text-zinc-500 font-medium">Dacă introduci datele, hackerul efectuează instant plăți online sau retrageri neautorizate din contul tău.</p>
              </div>
            </div>

            <div className="bg-red-50 border border-red-200/80 text-red-950 p-4 rounded-xl text-xs font-semibold flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
              <div>
                <strong>Regulă de Aur:</strong> Cardul bancar este folosit pentru a face plăți, nu pentru a primi bani pe un site intermediar! Pentru a primi bani de la cineva ai nevoie DOAR de codul tău IBAN. Nu introduce niciodată codul CVC (cele 3 cifre de pe spate) sau parolele SMS pentru a primi un transfer.
              </div>
            </div>
          </div>
        </div>

        {/* MOC 4: CE SĂ FACI DACĂ AI CĂZUT ÎN CAPCANĂ */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
            <ShieldCheck className="h-5 w-5 text-zinc-900" />
            <h2>4. Plan de Urgență: Ce faci dacă ai oferit datele?</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 leading-relaxed">
            Dacă realizezi că ai introdus date pe o pagină de phishing, acționează secundă cu secundă folosind acești pași:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <span className="text-xs font-black text-[#facc15]">1. Blochează Cardul</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                Suna imediat la numărul de urgență de pe spatele cardului sau blochează-l direct din aplicația băncii tale pentru a opri tranzacțiile în desfășurare.
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <span className="text-xs font-black text-[#facc15]">2. Schimbă Parolele</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                Schimbă parola contului compromis și deconectează toate sesiunile active din setările de securitate ale contului respectiv.
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <span className="text-xs font-black text-[#facc15]">3. Raportează Atacul</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                Raportează incidentul către Directoratul Național de Securitate Cibernetică (DNSC) la numărul 1911 și depune o plângere la Poliție.
              </p>
            </div>
          </div>
        </div>

        {/* BARA DE NAVIGARE LECȚIE URMĂTOARE */}
        <div className="pt-6 border-t border-zinc-200/80 flex items-center justify-between">
          <Link
            href="/cybersecurity/mitm"
            className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 hover:text-zinc-950 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Lecția 3: Atacul MITM</span>
          </Link>
          
          <Link
            href="/cybersecurity/ddos"
            className="inline-flex items-center gap-2 bg-zinc-950 text-white px-5 py-3 rounded-full text-xs font-black hover:bg-zinc-800 transition-all shadow-md hover:scale-105"
          >
            <span>Următoarea Lecție: Atacul DDoS</span>
            <ChevronRight className="h-4 w-4 text-[#facc15]" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}