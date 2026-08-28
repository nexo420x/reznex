"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import {
  ArrowLeft,
  Globe,
  Server,
  Lock,
  Clock,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Zap,
  ArrowRight,
  Database,
  Cpu,
  KeyRound,
  Network,
  FileCode,
  Layers,
  HelpCircle,
  CheckCircle2,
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

export default function LessonDnsHttpPage() {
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
            <span className="text-[10px] font-black uppercase tracking-widest bg-zinc-950 text-white px-3 py-1 rounded-full">
              Lecția 2 • Rețele & Web
            </span>
            <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-400">
              <Clock className="h-3.5 w-3.5 text-zinc-500" />
              <span>8 min citire explicită</span>
            </div>
            <span className="text-[10px] font-extrabold text-zinc-600 bg-zinc-100 px-2.5 py-0.5 rounded-full border border-zinc-200/80">
              Dicționar & Arhitectură Web Detaliată
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 tracking-tight leading-[1.1]">
            Cum călătorește un site pe Internet? DNS, TCP, HTTP & HTTPS
          </h1>

          {/* CONCEPTUL CENTRAL */}
          <div className="rounded-2xl bg-[#facc15]/20 border border-[#facc15]/60 p-4 text-xs sm:text-sm font-semibold text-zinc-950 flex items-start gap-3 shadow-2xs">
            <Sparkles className="h-5 w-5 text-zinc-950 shrink-0 mt-0.5" />
            <div>
              <strong className="font-black text-zinc-950 block mb-0.5">Ce se întâmplă exact când scrii o adresă web?</strong>
              Când introduci un nume de site în browser și apeși Enter, calculatorul tău nu știe unde să se conecteze direct. El trebuie mai întâi să afle adresa IP a serverului (prin DNS), să deschidă un canal stabil de date (prin TCP), să securizeze conversația (prin TLS) și abia apoi să ceară paginile web (prin HTTP/HTTPS).
            </div>
          </div>
        </div>

        {/* MOC 1: CE ESTE FIECARE PROTOCOL? (DICȚIONAR COMPLET) */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
            <HelpCircle className="h-5 w-5 text-zinc-900" />
            <h2>1. Dicționarul Termenilor Principali</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 leading-relaxed">
            Un protocol este pur și simplu un set de reguli pe care două calculatoare le respectă pentru a putea comunica corect între ele.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                <span className="text-xs font-black text-zinc-950">DNS</span>
                <span className="text-[10px] font-mono text-zinc-400">Domain Name System</span>
              </div>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                Registrul de telefoane al Internetului. Traduce nume ușor de reținut de oameni (ex: <code className="bg-zinc-100 px-1 py-0.5 rounded text-zinc-900 font-mono">google.com</code>) în adrese numerice unice pe care le înțeleg calculatoarele (ex: <code className="bg-zinc-100 px-1 py-0.5 rounded text-zinc-900 font-mono">142.250.180.206</code>).
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                <span className="text-xs font-black text-zinc-950">IP</span>
                <span className="text-[10px] font-mono text-zinc-400">Internet Protocol</span>
              </div>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                Adresa poștală digitală a oricărui echipament conectat la rețea. Fiecare pachet de date poartă pe el adresa IP a expeditorului și adresa IP a destinației pentru a ajunge unde trebuie.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                <span className="text-xs font-black text-zinc-950">HTTP</span>
                <span className="text-[10px] font-mono text-zinc-400">Hypertext Transfer Protocol</span>
              </div>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                Limbajul prin care browserul tău cere fișierele unui site (text, imagini, cod), iar serverul i le trimite înapoi. Datele călătoresc necriptate, în text clar.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                <span className="text-xs font-black text-zinc-950">HTTPS</span>
                <span className="text-[10px] font-mono text-zinc-400">HTTP Secure (HTTP + TLS)</span>
              </div>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                Varianta securizată a protocolului HTTP. Înainte de trimitere, datele sunt cifrate folosind un certificat de securitate, astfel încât nimeni pe drum să nu poată citi parolele sau cardurile introduse.
              </p>
            </div>
          </div>
        </div>

        {/* MOC 2: DETALIEREA PROCESULUI DNS (PAS CU PAS) */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
            <Database className="h-5 w-5 text-zinc-900" />
            <h2>2. Cum funcționează rezoluția DNS pas cu pas</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 leading-relaxed">
            Traducerea unui nume de domeniu într-o adresă IP implică o ierarhie strictă de 4 servere specializate:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-1.5">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                <span className="text-xs font-black text-[#facc15]">1. DNS Resolver (Intermediarul)</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                Primul server întrebat de browserul tău. De obicei este administrat de furnizorul tău de internet (Digi, Vodafone) sau de servicii publice precum Cloudflare (1.1.1.1). Dacă are adresa salvată în memoria cache, ți-o oferă pe loc.
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-1.5">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                <span className="text-xs font-black text-[#facc15]">2. Root Server (Nivelul Rădăcină)</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                Dacă Resolver-ul nu știe răspunsul, întreabă un Root Server. Există 13 mari grupuri de servere rădăcină la nivel mondial. Ele nu știu IP-ul exact, dar îndrumă cererea către serverul care se ocupă de extensia domeniului tău.
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-1.5">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                <span className="text-xs font-black text-[#facc15]">3. TLD Server (Top Level Domain)</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                Gestionează extensiile finale ale domeniilor (cum sunt <code className="text-[#facc15]">.ro</code>, <code className="text-[#facc15]">.com</code>, <code className="text-[#facc15]">.org</code>). Acest server identifică cine găzduiește domeniul specific și trimite cererea mai departe.
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-1.5">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                <span className="text-xs font-black text-[#facc15]">4. Authoritative Name Server</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                Serverul final care deține registrul oficial de adrese al site-ului. El returnează adresa IP exactă către Resolver, care o trimite înapoi la browserul tău pentru a putea începe conexiunea.
              </p>
            </div>
          </div>
        </div>

        {/* MOC 3: CONEXIUNEA TCP ȘI TRIPLE-HANDSHAKE */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
            <Network className="h-5 w-5 text-zinc-900" />
            <h2>3. Protocolul TCP: Cum se stabilește conexiunea (Handshake)</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 leading-relaxed">
            Dacă IP-ul se ocupă de găsirea adresei, Transmission Control Protocol (TCP) este cel care se asigură că datele ajung complete, reordonate corect și fără pierderi. Înainte de a trimite conținutul site-ului, se execută un salut în 3 pași (TCP 3-Way Handshake):
          </p>

          <div className="rounded-2xl bg-white border border-zinc-200 p-5 shadow-2xs space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center text-xs font-bold">
              <div className="bg-zinc-50 border border-zinc-200/80 p-3 rounded-xl space-y-1">
                <span className="text-[10px] font-black text-zinc-400 block">PASUL 1 • SYN</span>
                <span className="block text-zinc-950">Sincronizare (Client ➔ Server)</span>
                <p className="text-[10px] text-zinc-500 font-medium">Browserul trimite un pachet special numit SYN (Synchronize) prin care spune că dorește să deschidă o conexiune.</p>
              </div>

              <div className="bg-zinc-50 border border-zinc-200/80 p-3 rounded-xl space-y-1">
                <span className="text-[10px] font-black text-zinc-400 block">PASUL 2 • SYN-ACK</span>
                <span className="block text-zinc-950">Confirmare (Server ➔ Client)</span>
                <p className="text-[10px] text-zinc-500 font-medium">Serverul răspunde cu SYN-ACK (Acknowledge) confirmând primirea cererii și disponibilitatea sa.</p>
              </div>

              <div className="bg-zinc-50 border border-zinc-200/80 p-3 rounded-xl space-y-1">
                <span className="text-[10px] font-black text-zinc-400 block">PASUL 3 • ACK</span>
                <span className="block text-zinc-950">Răspuns Final (Client ➔ Server)</span>
                <p className="text-[10px] text-zinc-500 font-medium">Browserul trimite pachetul ACK, iar canalul de comunicare directă este stabilit oficial.</p>
              </div>
            </div>

            <div className="bg-zinc-950 text-white p-3.5 rounded-xl text-xs font-semibold flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-[#facc15] shrink-0" />
              <span>
                <strong>De ce nu folosim UDP?</strong> Spre deosebire de TCP, protocolul UDP trimite datele direct fără a confirma primirea lor (utilizat la apeluri video sau jocuri online unde viteza contează mai mult decât pierderea câtorva pachete). La un site web, pierderea câtorva pachete ar strica tot codul paginii.
              </span>
            </div>
          </div>
        </div>

        {/* MOC 4: CUM CRIPTEAZĂ HTTPS CONVERSAȚIA (TLS HANDSHAKE) */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
            <Lock className="h-5 w-5 text-zinc-900" />
            <h2>4. Securizarea HTTPS: Criptarea Asimetrică vs Simetrică (TLS)</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 leading-relaxed">
            Odată stabilită conexiunea TCP, dacă site-ul folosește HTTPS, urmează negocierea TLS (Transport Layer Security) pentru cifrarea datelor. Aceasta combină două tipuri de criptare:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <KeyRound className="h-4 w-4 text-[#facc15]" />
                <span className="text-xs font-black text-white">Criptarea Asimetrică (Negocierea)</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                Folosește o pereche de chei matematice: o Cheie Publică (pe care o vede oricine) și o Cheie Privată (păstrată secretă pe server). Browserul folosește cheia publică pentru a cripta un secret scurt și a-l trimite serverului. Doar serverul îl poate decripta cu cheia sa privată.
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <Zap className="h-4 w-4 text-[#facc15]" />
                <span className="text-xs font-black text-white">Criptarea Simetrică (Transferul)</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                Deoarece criptarea asimetrică necesită multă putere de calcul, secretul schimbat la pasul anterior devine o Cheie Simetrică Unică. De acum înainte, ambele părți folosesc această singură cheie secretă temporară pentru a cripta și decripta rapid toate datele paginii.
              </p>
            </div>
          </div>
        </div>

        {/* MOC 5: RĂSPUNSUL SERVERULUI ȘI CODURILE DE STARE HTTP */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
            <FileCode className="h-5 w-5 text-zinc-900" />
            <h2>5. Răspunsul Serverului: Ce înseamnă codurile HTTP?</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 leading-relaxed">
            După ce primește cererea HTTP/HTTPS, serverul trimite înapoi fișierele solicitate alături de un cod numeric de stare care indică dacă totul a decurs bine:
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="rounded-xl bg-white border border-zinc-200 p-3 space-y-1 shadow-2xs">
              <span className="text-[9px] font-black text-green-600 uppercase tracking-wider block">2xx Succes</span>
              <strong className="text-xs font-black text-zinc-950 block">200 OK</strong>
              <p className="text-[10px] text-zinc-500 font-medium leading-normal">Serverul a găsit pagina și o trimite cu succes către browser.</p>
            </div>

            <div className="rounded-xl bg-white border border-zinc-200 p-3 space-y-1 shadow-2xs">
              <span className="text-[9px] font-black text-blue-600 uppercase tracking-wider block">3xx Redirecționare</span>
              <strong className="text-xs font-black text-zinc-950 block">301 Moved</strong>
              <p className="text-[10px] text-zinc-500 font-medium leading-normal">Pagina s-a mutat la o altă adresă web. Browserul este trimis acolo automat.</p>
            </div>

            <div className="rounded-xl bg-white border border-zinc-200 p-3 space-y-1 shadow-2xs">
              <span className="text-[9px] font-black text-orange-600 uppercase tracking-wider block">4xx Eroare Client</span>
              <strong className="text-xs font-black text-zinc-950 block">404 Not Found</strong>
              <p className="text-[10px] text-zinc-500 font-medium leading-normal">Adresa cerută nu există pe server (posibil scrisă greșit).</p>
            </div>

            <div className="rounded-xl bg-white border border-zinc-200 p-3 space-y-1 shadow-2xs">
              <span className="text-[9px] font-black text-red-600 uppercase tracking-wider block">5xx Eroare Server</span>
              <strong className="text-xs font-black text-zinc-950 block">500 Server Error</strong>
              <p className="text-[10px] text-zinc-500 font-medium leading-normal">Serverul a întâmpinat o problemă internă de cod și nu poate răspunde.</p>
            </div>
          </div>
        </div>

        {/* MOC 6: CUM RANDAZĂ BROWSERUL SITE-UL SI REȚELELE CDN */}
        <div className="rounded-2xl bg-white border border-zinc-200 p-6 space-y-4 shadow-2xs">
          <div className="flex items-center gap-2 text-xs font-black text-zinc-950 uppercase tracking-wider">
            <Globe className="h-4 w-4 text-zinc-950" />
            Etapa Finală: Ce este un CDN și cum se afișează pagina?
          </div>

          <p className="text-xs font-semibold text-zinc-600 leading-relaxed">
            Pentru ca un site din SUA să se încarce la fel de rapid în România, firmele folosesc o rețea Content Delivery Network (CDN). Un CDN este o rețea globală de servere care stochează o copie a site-ului aproape de locația ta geografică. Când pachetele ajung la tine, browserul execută trei pași pentru a-ți arăta pagina:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-zinc-50 border border-zinc-200/80 p-3.5 rounded-xl space-y-1">
              <strong className="text-xs font-black text-zinc-950 block">1. HTML (Structura)</strong>
              <p className="text-[11px] font-semibold text-zinc-600 leading-normal">
                Browserul citește codul HTML și construiește scheletul paginii (titluri, texte, butoane).
              </p>
            </div>

            <div className="bg-zinc-50 border border-zinc-200/80 p-3.5 rounded-xl space-y-1">
              <strong className="text-xs font-black text-zinc-950 block">2. CSS (Designul)</strong>
              <p className="text-[11px] font-semibold text-zinc-600 leading-normal">
                Descarcă stilurile vizuale și aplică culorile, fonturile, dimensiunile și așezarea în pagină.
              </p>
            </div>

            <div className="bg-zinc-50 border border-zinc-200/80 p-3.5 rounded-xl space-y-1">
              <strong className="text-xs font-black text-zinc-950 block">3. JS (Interactivitatea)</strong>
              <p className="text-[11px] font-semibold text-zinc-600 leading-normal">
                Execută codul JavaScript care activează animațiile, meniurile și funcțiile interactive ale site-ului.
              </p>
            </div>
          </div>
        </div>

        {/* BARA DE NAVIGARE LECȚIE URMĂTOARE */}
        <div className="pt-6 border-t border-zinc-200/80 flex items-center justify-between">
          <Link
            href="/cybersecurity/wifi-router"
            className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 hover:text-zinc-950 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Lecția 1: Wi-Fi & Router</span>
          </Link>
          
          <Link
            href="/cybersecurity/mitm"
            className="inline-flex items-center gap-2 bg-zinc-950 text-white px-5 py-3 rounded-full text-xs font-black hover:bg-zinc-800 transition-all shadow-md hover:scale-105"
          >
            <span>Următoarea Lecție: MITM Attack</span>
            <ChevronRight className="h-4 w-4 text-[#facc15]" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}