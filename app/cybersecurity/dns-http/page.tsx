"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import { useLocale } from "@/context/LocaleContext";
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



export default function LessonDnsHttpPage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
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
            <span className="text-[10px] font-black uppercase tracking-widest bg-zinc-950 text-white px-3 py-1 rounded-full">
              {tr('Lecția 2 • Rețele & Web', 'Lesson 2 • Networks & the Web')}
            </span>
            <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-400">
              <Clock className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
              <span>{tr("8 min citire explicită", "8 min read")}</span>
            </div>
            <span className="text-[10px] font-extrabold text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-white/[0.06] px-2.5 py-0.5 rounded-full border border-zinc-200/80 dark:border-white/[0.08]">
              {tr("Dicționar & Arhitectură Web Detaliată", "Web dictionary & architecture")}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 dark:text-white tracking-tight leading-[1.1]">
            {tr("Cum călătorește un site pe Internet? DNS, TCP, HTTP & HTTPS", "How does a website travel across the internet? DNS, TCP, HTTP & HTTPS")}
          </h1>

          {/* CONCEPTUL CENTRAL */}
          <div className="rounded-2xl bg-[#facc15]/20 border border-[#facc15]/60 p-4 text-xs sm:text-sm font-semibold text-zinc-950 flex items-start gap-3 shadow-2xs dark:text-zinc-100">
            <Sparkles className="h-5 w-5 text-zinc-950 shrink-0 mt-0.5 dark:text-zinc-100" />
            <div>
              <strong className="font-black text-zinc-950 block mb-0.5 dark:text-zinc-100">{tr("Ce se întâmplă exact când scrii o adresă web?", "What actually happens when you type a web address?")}</strong>
              {tr("Când introduci un nume de site în browser și apeși Enter, calculatorul tău nu știe unde să se conecteze direct. El trebuie mai întâi să afle adresa IP a serverului (prin DNS), să deschidă un canal stabil de date (prin TCP), să securizeze conversația (prin TLS) și abia apoi să ceară paginile web (prin HTTP/HTTPS).", "When you enter a website name in your browser and press Enter, your computer first needs to find the server IP address (DNS), open a reliable data channel (TCP), secure the connection (TLS), and then request the web pages (HTTP/HTTPS).")}
            </div>
          </div>
        </div>

        {/* MOC 1: CE ESTE FIECARE PROTOCOL? (DICȚIONAR COMPLET) */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
            <HelpCircle className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
            <h2>{tr("1. Dicționarul Termenilor Principali", "1. Key terms, explained")}</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {tr("Un protocol este pur și simplu un set de reguli pe care două calculatoare le respectă pentru a putea comunica corect între ele.", "A protocol is simply a set of rules that two computers follow so they can communicate correctly.")}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-white/[0.06] pb-2">
                <span className="text-xs font-black text-zinc-950 dark:text-white">DNS</span>
                <span className="text-[10px] font-mono text-zinc-400">Domain Name System</span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                {tr('Registrul de telefoane al Internetului. Traduce nume ușor de reținut de oameni (de exemplu, ', 'The internet’s phone book. It translates human-friendly names (for example, ')}<code className="bg-zinc-100 px-1 py-0.5 rounded text-zinc-900 font-mono dark:bg-zinc-800 dark:text-zinc-100">google.com</code>{tr(') în adrese numerice unice pe care le înțeleg calculatoarele (de exemplu, ', ') into unique numeric addresses computers can understand (for example, ')}<code className="bg-zinc-100 px-1 py-0.5 rounded text-zinc-900 font-mono dark:bg-zinc-800 dark:text-zinc-100">142.250.180.206</code>).
              </p>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-white/[0.06] pb-2">
                <span className="text-xs font-black text-zinc-950 dark:text-white">IP</span>
                <span className="text-[10px] font-mono text-zinc-400">Internet Protocol</span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                {tr('Adresa poștală digitală a oricărui echipament conectat la rețea. Fiecare pachet de date poartă adresa IP a expeditorului și a destinației, ca să ajungă unde trebuie.', 'A digital mailing address for any device on a network. Every data packet carries a sender address and a destination address so it reaches the right place.')}
              </p>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-white/[0.06] pb-2">
                <span className="text-xs font-black text-zinc-950 dark:text-white">HTTP</span>
                <span className="text-[10px] font-mono text-zinc-400">Hypertext Transfer Protocol</span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                {tr('Limbajul prin care browserul cere fișierele unui site (text, imagini și cod), iar serverul le trimite înapoi. Datele circulă necriptate, în text clar.', 'The language a browser uses to request a website’s files (text, images, and code), which the server sends back. The data travels in plain text, without encryption.')}
              </p>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-white/[0.06] pb-2">
                <span className="text-xs font-black text-zinc-950 dark:text-white">HTTPS</span>
                <span className="text-[10px] font-mono text-zinc-400">HTTP Secure (HTTP + TLS)</span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                {tr("Varianta securizată a protocolului HTTP. Înainte de trimitere, datele sunt cifrate folosind un certificat de securitate, astfel încât nimeni pe drum să nu poată citi parolele sau cardurile introduse.", "The secure version of HTTP. Before data is sent, it is encrypted using security certificates so others on the way cannot read passwords or payment details.")}
              </p>
            </div>
          </div>
        </div>

        {/* MOC 2: DETALIEREA PROCESULUI DNS (PAS CU PAS) */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
            <Database className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
            <h2>{tr("2. Cum funcționează rezoluția DNS pas cu pas", "2. How DNS resolution works, step by step")}</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {tr("Traducerea unui nume de domeniu într-o adresă IP implică o ierarhie strictă de 4 servere specializate:", "Turning a domain name into an IP address involves a hierarchy of four specialized servers:")}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-1.5">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                <span className="text-xs font-black text-[#facc15]">{tr('1. DNS Resolver (intermediarul)', '1. DNS resolver')}</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                {tr("Primul server întrebat de browserul tău. De obicei este administrat de furnizorul tău de internet (Digi, Vodafone) sau de servicii publice precum Cloudflare (1.1.1.1). Dacă are adresa salvată în memoria cache, ți-o oferă pe loc.", "The first server your browser asks. It is usually run by your internet provider or a public service such as Cloudflare (1.1.1.1). If the address is in its cache, it returns it right away.")}
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-1.5">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                <span className="text-xs font-black text-[#facc15]">{tr('2. Root Server (nivelul rădăcină)', '2. Root server')}</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                {tr("Dacă Resolver-ul nu știe răspunsul, întreabă un Root Server. Există 13 mari grupuri de servere rădăcină la nivel mondial. Ele nu știu IP-ul exact, dar îndrumă cererea către serverul care se ocupă de extensia domeniului tău.", "If the resolver does not know the answer, it asks a root server. There are 13 groups of root servers worldwide. They do not know the exact IP, but point the request to the server responsible for the domain extension.")}
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-1.5">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                <span className="text-xs font-black text-[#facc15]">{tr('3. Server TLD (domeniu de nivel superior)', '3. TLD server (top-level domain)')}</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                {tr('Gestionează extensiile domeniilor, precum ', 'It handles top-level domain extensions such as ')}<code className="text-[#facc15]">.ro</code>{tr(', ', ', ')}<code className="text-[#facc15]">.com</code>{tr(' și ', ' and ')}<code className="text-[#facc15]">.org</code>{tr('. Identifică serverul care găzduiește domeniul și trimite cererea mai departe.', '. It identifies the server hosting the domain and passes the request along.')}
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-1.5">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                <span className="text-xs font-black text-[#facc15]">4. Authoritative Name Server</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                {tr('Serverul final, care deține înregistrările oficiale de adrese ale site-ului. Returnează adresa IP exactă către resolver, iar acesta o trimite browserului pentru a începe conexiunea.', 'The final server holds the website’s official address records. It returns the exact IP address to the resolver, which sends it to your browser so the connection can begin.')}
              </p>
            </div>
          </div>
        </div>

        {/* MOC 3: CONEXIUNEA TCP ȘI TRIPLE-HANDSHAKE */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
            <Network className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
            <h2>{tr("3. Protocolul TCP: Cum se stabilește conexiunea (Handshake)", "3. TCP: how the connection is established (the handshake)")}</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {tr("Dacă IP-ul se ocupă de găsirea adresei, Transmission Control Protocol (TCP) este cel care se asigură că datele ajung complete, reordonate corect și fără pierderi. Înainte de a trimite conținutul site-ului, se execută un salut în 3 pași (TCP 3-Way Handshake):", "The IP address gets you to the right server. Transmission Control Protocol (TCP) makes sure data arrives complete, in the right order, and without loss. Before the site content is sent, TCP performs a three-step handshake:")}
          </p>

          <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-5 shadow-2xs space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center text-xs font-bold">
              <div className="bg-zinc-50 dark:bg-[#18181b] border border-zinc-200/80 dark:border-white/[0.08] p-3 rounded-xl space-y-1">
                <span className="text-[10px] font-black text-zinc-400 block">{tr('PASUL 1 • SYN', 'STEP 1 • SYN')}</span>
                <span className="block text-zinc-950 dark:text-white">{tr('Sincronizare (Client ➔ Server)', 'Synchronize (client ➔ server)')}</span>
                <p className="text-[10px] text-zinc-500 font-medium dark:text-zinc-400">{tr("Browserul trimite un pachet special numit SYN (Synchronize) prin care spune că dorește să deschidă o conexiune.", "The browser sends a special packet called SYN (Synchronize) to request a connection.")}</p>
              </div>

              <div className="bg-zinc-50 dark:bg-[#18181b] border border-zinc-200/80 dark:border-white/[0.08] p-3 rounded-xl space-y-1">
                <span className="text-[10px] font-black text-zinc-400 block">{tr('PASUL 2 • SYN-ACK', 'STEP 2 • SYN-ACK')}</span>
                <span className="block text-zinc-950 dark:text-white">{tr('Confirmare (Server ➔ Client)', 'Acknowledge (server ➔ client)')}</span>
                <p className="text-[10px] text-zinc-500 font-medium dark:text-zinc-400">{tr('Serverul răspunde cu SYN-ACK (Acknowledge), confirmând primirea cererii și faptul că este disponibil.', 'The server replies with SYN-ACK (Acknowledge), confirming it received the request and is ready.')}</p>
              </div>

              <div className="bg-zinc-50 dark:bg-[#18181b] border border-zinc-200/80 dark:border-white/[0.08] p-3 rounded-xl space-y-1">
                <span className="text-[10px] font-black text-zinc-400 block">{tr('PASUL 3 • ACK', 'STEP 3 • ACK')}</span>
                <span className="block text-zinc-950 dark:text-white">{tr('Răspuns final (Client ➔ Server)', 'Final response (client ➔ server)')}</span>
                <p className="text-[10px] text-zinc-500 font-medium dark:text-zinc-400">{tr("Browserul trimite pachetul ACK, iar canalul de comunicare directă este stabilit oficial.", "The browser sends an ACK packet, and the communication channel is established.")}</p>
              </div>
            </div>

            <div className="bg-zinc-950 text-white p-3.5 rounded-xl text-xs font-semibold flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-[#facc15] shrink-0" />
              <span>
                <strong>{tr('De ce nu folosim UDP?', 'Why not use UDP?')}</strong>{tr(' Spre deosebire de TCP, UDP trimite datele fără să confirme primirea lor. Este util la apeluri video și jocuri online, unde viteza contează mai mult decât pierderea câtorva pachete. Pe un site web, pachetele pierdute pot strica pagina.', ' Unlike TCP, UDP sends data without confirming it arrived. This works well for video calls and online games, where speed matters more than losing a few packets. On a website, lost packets could break the page.')}
              </span>
            </div>
          </div>
        </div>

        {/* MOC 4: CUM CRIPTEAZĂ HTTPS CONVERSAȚIA (TLS HANDSHAKE) */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
            <Lock className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
            <h2>{tr('4. Securizarea HTTPS: criptare asimetrică și simetrică (TLS)', '4. HTTPS security: asymmetric and symmetric encryption (TLS)')}</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {tr('După stabilirea conexiunii TCP, un site HTTPS negociază TLS (Transport Layer Security) pentru a cripta datele. TLS combină două tipuri de criptare:', 'Once the TCP connection is established, an HTTPS site negotiates TLS (Transport Layer Security) to encrypt data. TLS combines two types of encryption:')}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <KeyRound className="h-4 w-4 text-[#facc15]" />
                <span className="text-xs font-black text-white">{tr('Criptare asimetrică (negocierea)', 'Asymmetric encryption (the handshake)')}</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                {tr('Folosește o pereche de chei: o cheie publică, pe care o poate vedea oricine, și o cheie privată, păstrată secretă pe server. Browserul folosește cheia publică pentru a cripta un secret scurt și a-l trimite serverului. Doar serverul îl poate decripta cu cheia privată.', 'It uses a key pair: a public key that anyone can see and a private key kept secret on the server. The browser uses the public key to encrypt a short secret and send it to the server. Only the server can decrypt it with the private key.')}
              </p>
            </div>
            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <Zap className="h-4 w-4 text-[#facc15]" />
                <span className="text-xs font-black text-white">{tr('Criptare simetrică (transferul datelor)', 'Symmetric encryption (data transfer)')}</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                {tr('Deoarece criptarea asimetrică necesită multă putere de calcul, secretul schimbat anterior devine o cheie simetrică unică. Apoi, ambele părți folosesc acea cheie temporară pentru a cripta și decripta rapid toate datele paginii.', 'Because asymmetric encryption takes more computing power, the secret exchanged earlier becomes a unique symmetric key. Both sides then use that temporary key to quickly encrypt and decrypt all page data.')}
              </p>
            </div>
          </div>
        </div>

        {/* MOC 5: RĂSPUNSUL SERVERULUI ȘI CODURILE DE STARE HTTP */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
            <FileCode className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
            <h2>{tr('5. Răspunsul serverului: ce înseamnă codurile HTTP?', '5. Server responses: what do HTTP status codes mean?')}</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {tr('După ce primește o cerere HTTP/HTTPS, serverul trimite fișierele solicitate și un cod numeric de stare, care arată dacă totul a decurs bine:', 'After receiving an HTTP/HTTPS request, the server returns the requested files with a numeric status code that tells you whether everything went as expected:')}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="rounded-xl bg-white border border-zinc-200 p-3 space-y-1 shadow-2xs dark:bg-zinc-900 dark:border-white/10">
              <span className="text-[9px] font-black text-green-600 uppercase tracking-wider block dark:text-green-300 ">{tr('2xx Succes', '2xx Success')}</span>
              <strong className="text-xs font-black text-zinc-950 dark:text-white block">200 OK</strong>
              <p className="text-[10px] text-zinc-500 font-medium leading-normal dark:text-zinc-400">{tr('Serverul a găsit pagina și o trimite cu succes către browser.', 'The server found the page and sent it successfully to the browser.')}</p>
            </div>

            <div className="rounded-xl bg-white border border-zinc-200 p-3 space-y-1 shadow-2xs dark:bg-zinc-900 dark:border-white/10">
              <span className="text-[9px] font-black text-blue-600 uppercase tracking-wider block dark:text-blue-300 ">{tr('3xx Redirecționare', '3xx Redirection')}</span>
              <strong className="text-xs font-black text-zinc-950 dark:text-white block">301 Moved</strong>
              <p className="text-[10px] text-zinc-500 font-medium leading-normal dark:text-zinc-400">{tr("Pagina s-a mutat la o altă adresă web. Browserul este trimis acolo automat.", "The page moved to a different web address. The browser is redirected automatically.")}</p>
            </div>

            <div className="rounded-xl bg-white border border-zinc-200 p-3 space-y-1 shadow-2xs dark:bg-zinc-900 dark:border-white/10">
              <span className="text-[9px] font-black text-orange-600 uppercase tracking-wider block dark:text-orange-300 ">{tr('4xx Eroare client', '4xx Client error')}</span>
              <strong className="text-xs font-black text-zinc-950 dark:text-white block">404 Not Found</strong>
              <p className="text-[10px] text-zinc-500 font-medium leading-normal dark:text-zinc-400">{tr('Adresa cerută nu există pe server (este posibil să fi fost scrisă greșit).', 'The requested address does not exist on the server (it may have been typed incorrectly).')}</p>
            </div>

            <div className="rounded-xl bg-white border border-zinc-200 p-3 space-y-1 shadow-2xs dark:bg-zinc-900 dark:border-white/10">
              <span className="text-[9px] font-black text-red-600 uppercase tracking-wider block dark:text-red-300 ">{tr('5xx Eroare server', '5xx Server error')}</span>
              <strong className="text-xs font-black text-zinc-950 dark:text-white block">500 Server Error</strong>
              <p className="text-[10px] text-zinc-500 font-medium leading-normal dark:text-zinc-400">{tr('Serverul a întâmpinat o eroare internă și nu poate răspunde.', 'The server encountered an internal error and cannot respond.')}</p>
            </div>
          </div>
        </div>

        {/* MOC 6: CUM RANDAZĂ BROWSERUL SITE-UL SI REȚELELE CDN */}
        <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-6 space-y-4 shadow-2xs">
          <div className="flex items-center gap-2 text-xs font-black text-zinc-950 dark:text-white uppercase tracking-wider">
            <Globe className="h-4 w-4 text-zinc-950 dark:text-white" />
            {tr('Ultimul pas: ce este un CDN și cum se afișează pagina?', 'Final step: what is a CDN, and how is the page displayed?')}
          </div>

          <p className="text-xs font-semibold text-zinc-600 leading-relaxed dark:text-zinc-400">
            {tr('Pentru ca un site din SUA să se încarce rapid și în România, companiile folosesc o rețea Content Delivery Network (CDN). Aceasta păstrează copii ale site-ului pe servere din apropierea ta. Când datele ajung, browserul face trei pași pentru a afișa pagina:', 'To make a website in the US load quickly in Romania, companies use a Content Delivery Network (CDN). It keeps copies of the site on servers near you. When the data arrives, your browser takes three steps to display the page:')}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-zinc-50 border border-zinc-200/80 p-3.5 rounded-xl space-y-1 dark:bg-zinc-900 dark:border-white/10">
              <strong className="text-xs font-black text-zinc-950 dark:text-white block">{tr("1. HTML (Structura)", "HTML (the structure)")}</strong>
              <p className="text-[11px] font-semibold text-zinc-600 leading-normal dark:text-zinc-400">
                {tr('Browserul citește codul HTML și construiește structura paginii: titluri, texte și butoane.', 'The browser reads the HTML and builds the page structure: headings, text, and buttons.')}
              </p>
            </div>
            <div className="bg-zinc-50 border border-zinc-200/80 p-3.5 rounded-xl space-y-1 dark:bg-zinc-900 dark:border-white/10">
              <strong className="text-xs font-black text-zinc-950 dark:text-white block">{tr("2. CSS (Designul)", "CSS (the design)")}</strong>
              <p className="text-[11px] font-semibold text-zinc-600 leading-normal dark:text-zinc-400">
                {tr('Descarcă stilurile și aplică culorile, fonturile, dimensiunile și aspectul paginii.', 'It downloads the visual styles and applies colors, fonts, sizes, and layout.')}
              </p>
            </div>
            <div className="bg-zinc-50 border border-zinc-200/80 p-3.5 rounded-xl space-y-1 dark:bg-zinc-900 dark:border-white/10">
              <strong className="text-xs font-black text-zinc-950 dark:text-white block">{tr("3. JS (Interactivitatea)", "JavaScript (interactivity)")}</strong>
              <p className="text-[11px] font-semibold text-zinc-600 leading-normal dark:text-zinc-400">
                {tr('Execută JavaScript, care activează animațiile, meniurile și funcțiile interactive ale site-ului.', 'It runs JavaScript to power the site animations, menus, and interactive features.')}
              </p>
            </div>
          </div>
        </div>

        {/* BARA DE NAVIGARE LECȚIE URMĂTOARE */}
        <div className="pt-6 border-t border-zinc-200/80 dark:border-white/[0.08] flex items-center justify-between">
          <Link
            href="/cybersecurity/wifi-router"
            className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{tr('Lecția 1: Wi-Fi și routere', 'Lesson 1: Wi-Fi & routers')}</span>
          </Link>
          
          <Link
            href="/cybersecurity/mitm"
            className="inline-flex items-center gap-2 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 px-5 py-3 rounded-full text-xs font-black hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all shadow-md hover:scale-105"
          >
            <span>{tr('Lecția următoare: atacul MITM', 'Next lesson: MITM attacks')}</span>
            <ChevronRight className="h-4 w-4 text-[#facc15]" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
