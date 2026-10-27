"use client";

import React from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import { useLocale } from "@/context/LocaleContext";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import {
  Wifi,
  ArrowLeft,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Radio,
  Share2,
  Layers,
  ChevronRight,
  Router,
  Zap,
  ShieldCheck,
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

// ─── Animații Smooth ─────────────────────────────────────────────────────────

const fadeInScale: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 120, damping: 18 },
  },
};

const staggerList: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

export default function WifiZigbeeLesson() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  return (
    <div
      className={`${inter.variable} min-h-screen bg-[#fcfcfd] dark:bg-[#09090b] text-zinc-950 dark:text-white font-sans selection:bg-[#facc15] selection:text-black relative flex flex-col justify-between`}
    >
      {/* Background Accent */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#facc15]/10 blur-[140px] rounded-full" />
      </div>

      <Navbar />

      <main className="relative z-10 pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        
        {/* NAVIGARE ÎNAPOI */}
        <motion.div initial="hidden" animate="visible" variants={fadeInScale} className="mb-6">
          <Link
            href="/smarthome"
            className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors bg-white/80 dark:bg-[#121215]/80 border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white px-3.5 py-2 rounded-full shadow-xs"
          >
            <ArrowLeft size={14} />
            <span>{tr('Înapoi la toate ghidurile', 'Back to all guides')}</span>
          </Link>
        </motion.div>

        {/* HERO HEADER LECȚIE */}
        <motion.header
          initial="hidden"
          animate="visible"
          variants={fadeInScale}
          className="space-y-4 mb-10"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-950 text-white px-3 py-1 rounded-full flex items-center gap-1.5">
              <Wifi size={12} className="text-[#facc15]" />
              {tr('Lecția 02 • Concepte de bază', 'Lesson 02 • The basics')}
            </span>
            <span className="text-[11px] font-bold text-zinc-400 flex items-center gap-1">
              <Clock size={13} /> {tr("6 minute de citit", "6 min read")}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white leading-[1.1]">
            {tr("Wi-Fi, Zigbee sau Matter: Cum alegi?", "Wi-Fi, Zigbee, or Matter: which should you choose?")}
          </h1>

          <p className="text-base sm:text-lg font-semibold text-zinc-600 dark:text-zinc-400 dark:text-zinc-300 leading-relaxed max-w-2xl">
            {tr('Află cum comunică dispozitivele între ele și de ce folosirea exclusivă a senzorilor Wi-Fi poate aglomera routerul de acasă.', 'Learn how smart devices communicate—and why relying only on Wi-Fi sensors can overload your home router.')}
          </p>
        </motion.header>

        {/* ANALOGIA DE BAZĂ */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInScale}
          className="mb-12 rounded-3xl bg-amber-500/10 dark:bg-amber-950/20 border border-amber-500/20 dark:border-amber-500/20 p-6 sm:p-8 backdrop-blur-md relative overflow-hidden"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#facc15] text-black rounded-2xl shrink-0 hidden sm:block">
              <Sparkles size={24} />
            </div>
            <div className="space-y-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-amber-900 dark:text-amber-300">
                {tr("Limbajul Dispozitivelor pe Scurt", "How smart devices talk")}
              </span>
              <p className="text-sm sm:text-base font-extrabold text-zinc-900 leading-snug dark:text-zinc-100">
                {tr("\"Wi-Fi este ca un TIR de mare tonaj: transportă streaming 4K și fișiere mari. Zigbee este ca o flotă de scutere electrice: transportă mesaje minuscule (ex: 'ușa s-a deschis') instant, fără să aglomereze șoseaua.\"", "Wi-Fi is like a heavy truck carrying 4K video and large files. Zigbee is like a fleet of electric scooters, quickly carrying small messages such as a door opening without clogging the road.")}
              </p>
            </div>
          </div>
        </motion.div>

        {/* CONȚINUT PRINCIPAL */}
        <motion.article
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerList}
          className="space-y-10 text-zinc-800 dark:text-zinc-200 text-sm sm:text-base leading-relaxed"
        >
          {/* SECTIUNEA 1: WI-FI */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight flex items-center gap-2">
              <Router className="text-zinc-400 stroke-[2.5]" size={22} />
              {tr('1. Dispozitive Wi-Fi (ușor de început, greu de extins)', '1. Wi-Fi devices (easy to start, harder to scale)')}
            </h2>
            <p className="font-medium text-zinc-600 dark:text-zinc-400">
              {tr('Dispozitivele Wi-Fi se conectează direct la routerul de acasă. Sunt ușor de configurat și nu necesită un hub sau gateway separat.', 'Wi-Fi devices connect directly to your home router. They are easy to set up and do not need a separate hub or gateway.')}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 space-y-1">
                <span className="text-xs font-black uppercase text-emerald-900 flex items-center gap-1 dark:text-emerald-300 ">
                  <CheckCircle2 size={14} /> {tr("Avantaje Wi-Fi", "Wi-Fi advantages")}
                </span>
                <p className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                  {tr('Cost redus, configurare rapidă de pe telefon și fără echipamente suplimentare.', 'Low cost, quick phone setup, and no extra hardware.')}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 space-y-1">
                <span className="text-xs font-black uppercase text-rose-900 flex items-center gap-1 dark:text-rose-300 ">
                  <AlertTriangle size={14} /> {tr("Dezavantaje Wi-Fi", "Wi-Fi trade-offs")}
                </span>
                <p className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                  {tr("Când depășești 20-30 de dispozitive, routerul începe să blocheze conexiunea la Netflix sau laptop. Consumă multă energie (nu există senzori pe baterii durabili pe Wi-Fi).", "With more than 20 to 30 devices, your router may become congested and affect streaming or laptop connections. Wi-Fi also uses more power, so battery-powered sensors need more frequent replacements.")}
                </p>
              </div>
            </div>
          </div>

          {/* SECTIUNEA 2: ZIGBEE */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight flex items-center gap-2">
              <Radio className="text-zinc-400 stroke-[2.5]" size={22} />
              {tr("2. Zigbee (Standardul de aur pentru senzori și stabilitate)", "2. Zigbee (a strong choice for sensors and reliability)")}
            </h2>
            <p className="font-medium text-zinc-600 dark:text-zinc-400">
              <>{tr('Zigbee folosește o rețea de tip ', 'Zigbee uses a ')}<strong>{tr('Mesh (plasă)', 'mesh network')}</strong>{tr('. Dispozitivele alimentate de la priză, precum becurile și prizele inteligente, pot retransmite semnalul către hub-ul central.', '. Mains-powered devices such as bulbs and smart plugs can relay signals back to the central hub.')}</>
            </p>

            <div className="p-5 rounded-3xl bg-zinc-950 dark:bg-[#121215] text-white space-y-3 shadow-md border border-zinc-800 dark:border-white/[0.08]">
              <span className="text-xs font-black uppercase tracking-wider text-[#facc15] flex items-center gap-2">
                <Share2 size={16} /> {tr("De ce este Zigbee superior pentru o casă întreagă?", "Why choose Zigbee for a whole home?")}
              </span>
              <ul className="space-y-2 text-xs font-semibold text-zinc-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-[#facc15] shrink-0" />
                  <><strong>{tr('Consum foarte redus:', 'Very low power use:')}</strong> {tr('bateriile senzorilor de mișcare sau de geam pot ține până la 2–3 ani.', 'motion and window sensor batteries can last up to two or three years.')}</>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-[#facc15] shrink-0" />
                  <><strong>{tr('Rețeaua se întărește pe măsură ce adaugi dispozitive:', 'The network gets stronger as you add devices:')}</strong> {tr('dacă un senzor este prea departe de hub, semnalul poate fi retransmis prin cel mai apropiat bec.', 'if a sensor is too far from the hub, its signal can be relayed through the nearest bulb.')}</>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-[#facc15] shrink-0" />
                  <><strong>{tr('Nu aglomerează Wi-Fi-ul:', 'Keeps Wi-Fi free:')}</strong> {tr('routerul rămâne disponibil pentru telefoane, televizor și lucru.', 'your router stays available for phones, TVs, and work.')}</>
                </li>
              </ul>
            </div>
          </div>

          {/* SECTIUNEA 3: MATTER & THREAD */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight flex items-center gap-2">
              <Layers className="text-zinc-400 stroke-[2.5]" size={22} />
              {tr("3. Matter & Thread (Viitorul universului Smart Home)", "3. Matter & Thread (the future of smart homes)")}
            </h2>
            <p className="font-medium text-zinc-600 dark:text-zinc-400">
              <>{tr('Până acum, brandurile vorbeau „limbi diferite” (un bec Apple nu funcționa direct cu o priză Google sau Tuya). ', 'Until recently, brands spoke different “languages”: an Apple bulb might not work directly with a Google or Tuya plug. ')}<strong>Matter</strong>{tr(' este un standard comun dezvoltat de Apple, Google, Amazon și Samsung, astfel încât dispozitivele să poată funcționa împreună.', ' is a shared standard developed by Apple, Google, Amazon, and Samsung so devices can work together across ecosystems.')}</>
            </p>
          </div>

          {/* COMPARAȚIE TABELĂ STRUCTURATĂ */}
          <div className="space-y-4">
            <h3 className="text-lg font-black text-zinc-950 dark:text-white">{tr("Ghid Rapid de Decizie", "Quick decision guide")}</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-medium border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-white/[0.08] text-zinc-400 font-extrabold uppercase">
                    <th className="py-3 px-2">{tr("Protocol", "Protocol")}</th>
                    <th className="py-3 px-2">{tr("Nivel Energie", "Power use")}</th>
                    <th className="py-3 px-2">{tr('Necesită hub?', 'Hub required?')}</th>
                    <th className="py-3 px-2">{tr("Ideal Pentru", "Best for")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-zinc-700 dark:text-zinc-300 dark:divide-white/10">
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950 dark:text-white">Wi-Fi</td>
                    <td className="py-3 px-2 text-rose-600 font-bold dark:text-rose-300 ">{tr('Mare', 'High')}</td>
                    <td className="py-3 px-2 font-bold text-emerald-600 dark:text-emerald-300 ">{tr('NU', 'No')}</td>
                    <td className="py-3 px-2">{tr("Camere video, prize unice, TV", "Cameras, a single smart plug, and TVs")}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950 dark:text-white">Zigbee</td>
                    <td className="py-3 px-2 text-emerald-600 font-bold dark:text-emerald-300 ">{tr("Mici (Baterii)", "Low (battery-powered)")}</td>
                    <td className="py-3 px-2 font-bold text-amber-600 dark:text-amber-300 ">{tr("DA (Hub Zigbee)", "Yes (Zigbee hub)")}</td>
                    <td className="py-3 px-2">{tr("Senzori, întrerupătoare, becuri multe", "Sensors, switches, and multiple bulbs")}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950 dark:text-white">Matter / Thread</td>
                    <td className="py-3 px-2 text-emerald-600 font-bold dark:text-emerald-300 ">{tr("Foarte Mic", "Very low")}</td>
                    <td className="py-3 px-2 font-bold text-amber-600 dark:text-amber-300 ">{tr("DA (Border Router)", "Yes (border router)")}</td>
                    <td className="py-3 px-2">{tr("Echipamente de generație nouă cross-platform", "New cross-platform devices")}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* RECOMANDARE FINALA */}
          <div className="p-6 rounded-3xl bg-amber-500/10 border border-amber-500/20 text-amber-950 space-y-3 dark:text-amber-300 ">
            <h3 className="text-base font-black flex items-center gap-2">
              <Zap className="text-amber-600 shrink-0 dark:text-amber-300 " size={18} />
              {tr("Recomandarea Reznex pentru Început:", "Reznex recommendation for getting started:")}
            </h3>
            <p className="text-xs sm:text-sm font-semibold leading-relaxed">
              <>{tr('Dacă vrei doar o priză sau un bec, alege varianta ', 'If you only need one smart plug or bulb, choose ')}<strong>Wi-Fi</strong>{tr('. Dacă amenajezi o casă întreagă cu senzori pentru uși și mișcare și întrerupătoare rapide, începe cu un ', '. If you are building a whole-home setup with door and motion sensors and responsive switches, start with a ')}<strong>Hub Zigbee</strong>{tr(' sau un sistem compatibil ', ' or a ')}<strong>Matter</strong>.</>
            </p>
          </div>

          <section className="p-6 sm:p-8 rounded-3xl bg-white border border-zinc-200 dark:bg-zinc-900 dark:border-white/10 space-y-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white">
                {tr("Cum configurezi Zigbee în Home Assistant cu ZHA", "How to set up Zigbee in Home Assistant with ZHA")}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {tr("Pentru o rețea Zigbee controlată local, ZHA conectează Home Assistant la un coordinator Zigbee compatibil. Ai nevoie de un singur coordinator pentru fiecare rețea.", "For a locally managed Zigbee network, ZHA connects Home Assistant to a compatible Zigbee coordinator. Use one coordinator for each network.")}
              </p>
            </div>
            <ol className="list-decimal space-y-3 pl-5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              <li>{tr("Conectează un coordinator Zigbee compatibil la dispozitivul care rulează Home Assistant și repornește Home Assistant dacă adaptorul nu este detectat.", "Connect a compatible Zigbee coordinator to the device running Home Assistant. Restart Home Assistant if the adapter is not detected.")}</li>
              <li>{tr("Deschide Setări → Dispozitive și servicii → Adaugă integrare și caută «Zigbee Home Automation» (ZHA). Dacă integrarea este descoperită automat, o poți configura de acolo.", "Open Settings → Devices & services → Add integration and search for “Zigbee Home Automation” (ZHA). If Home Assistant discovers it automatically, you can set it up from there.")}</li>
              <li>{tr("Selectează portul serial al coordinatorului și urmează pașii de configurare. Dacă detectarea automată eșuează, verifică tipul radio și calea dispozitivului în documentația adaptorului.", "Select the coordinator’s serial device path and follow the setup prompts. If automatic detection fails, check the radio type and device path against the adapter documentation.")}</li>
              <li>{tr("Adaugă dispozitivele din interfața ZHA și activează modul de asociere pe fiecare senzor, bec sau priză. Resetează-le conform instrucțiunilor producătorului dacă au fost conectate la altă rețea Zigbee.", "Add devices from the ZHA interface and enable pairing mode on each sensor, bulb, or plug. Reset a device using its manufacturer instructions if it was joined to another Zigbee network.")}</li>
              <li>{tr("Așază dispozitivele alimentate permanent (de exemplu, prizele) astfel încât să extindă rețeaua mesh; senzorii pe baterie sunt de obicei dispozitive finale și nu retransmit semnalul.", "Place mains-powered devices (such as plugs) to extend the mesh; battery-powered sensors are usually end devices and do not relay messages.")}</li>
            </ol>
            <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
              {tr("Păstrează canalul implicit la început și schimbă-l doar dacă ai o problemă concretă de interferență. Compatibilitatea și pașii pot diferi în funcție de coordinator și dispozitive.", "Keep the default channel initially and change it only to address a specific interference problem. Compatibility and setup details vary by coordinator and device.")} {tr("Consultă", "See the")} <a href="https://www.home-assistant.io/integrations/zha/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{tr("documentația oficială Home Assistant ZHA", "official Home Assistant ZHA documentation")}</a>.
            </p>
          </section>

        </motion.article>

        {/* BOTTOM NAVIGATION */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInScale}
          className="mt-12 pt-8 border-t border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <Link
            href="/smarthome/introducere"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 font-bold text-xs hover:bg-zinc-100 transition-all dark:bg-zinc-900 dark:hover:bg-zinc-800"
          >
            <ArrowLeft size={14} />
            <span>{tr('Lecția anterioară', 'Previous lesson')}</span>
          </Link>

          <div className="text-center sm:text-right">
            <span className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">{tr('Lecția următoare', 'Next lesson')}</span>
            <h4 className="text-sm font-extrabold text-zinc-950 dark:text-zinc-100">{tr("Becuri, Benzi LED și Întrerupătoare Smart", "Smart Bulbs, LED Strips & Switches")}</h4>
          </div>

          <Link
            href="/smarthome/iluminat-inteligent"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-zinc-950 text-white font-black text-xs hover:bg-zinc-800 transition-all shadow-md group"
          >
            <span>{tr('Treci la Lecția 03', 'Go to Lesson 03')}</span>
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform text-[#facc15]" />
          </Link>
        </motion.div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
