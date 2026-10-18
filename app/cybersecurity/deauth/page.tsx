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
  Wifi,
  ShieldCheck,
  Clock,
  Sparkles,
  ChevronRight,
  Radio,
  Cpu,
  HelpCircle,
  ShieldAlert,
  Terminal,
  Layers,
  Activity,
  AlertTriangle,
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});



export default function LessonDeauthPage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const [attackSimActive, setAttackSimActive] = useState(false);
  const [pmfProtected, setPmfProtected] = useState(false);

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
          <span>{tr('Înapoi la toate lecțiile', 'Back to all lessons')}</span>
        </Link>

        {/* HEADER LECȚIE */}
        <div className="space-y-4 border-b border-zinc-200/80 dark:border-white/[0.08] pb-8">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] font-black uppercase tracking-widest bg-red-600 text-white px-3 py-1 rounded-full">
              {tr('Lecția 6 • Securitate wireless', 'Lesson 6 • Wireless security')}
            </span>
            <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-400">
              <Clock className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
              <span>{tr('10 min analiză de protocol', '10 min protocol analysis')}</span>
            </div>
            <span className="text-[10px] font-extrabold text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-white/[0.06] px-2.5 py-0.5 rounded-full border border-zinc-200/80 dark:border-white/[0.08]">
              {tr('Vulnerabilități ale cadrelor de administrare 802.11', '802.11 management frame vulnerabilities')}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 dark:text-white tracking-tight leading-[1.1]">
            {tr('Atacul de deautentificare Wi-Fi: cum funcționează și cum te aperi', 'Wi-Fi deauthentication attacks: how they work and how to defend against them')}
          </h1>

          {/* CONCEPTUL CENTRAL */}
          <div className="rounded-2xl bg-[#facc15]/20 border border-[#facc15]/60 p-4 text-xs sm:text-sm font-semibold text-zinc-950 flex items-start gap-3 shadow-2xs dark:text-zinc-100">
            <Sparkles className="h-5 w-5 text-zinc-950 shrink-0 mt-0.5 dark:text-zinc-100" />
            <div>
              <strong className="font-black text-zinc-950 block mb-0.5 dark:text-zinc-100">{tr('Ce este un atac de deautentificare (deauth)?', 'What is a deauthentication (deauth) attack?')}</strong>
              {tr('Atacul de deautentificare nu bruiază semnalul radio; este un atac de tip denial of service la nivelul protocolului Wi-Fi. Atacatorul falsifică adresa MAC a routerului și trimite dispozitivului un cadru de deconectare. Deoarece cadrele vechi de administrare 802.11 nu sunt criptate, dispozitivul poate crede că ordinul vine de la router și se poate deconecta.', 'A deauthentication attack does not jam the radio signal. It is a denial-of-service attack against the Wi-Fi protocol. An attacker spoofs the router’s MAC address and sends a disconnection frame to a device. Because older 802.11 management frames are not encrypted, the device may mistake the frame for a legitimate router command and disconnect.')}
            </div>
          </div>
        </div>

        {/* MOC 1: SIMULATOR VIZUAL INTERACTIV PROTOCOL DEAUTH */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
              <Activity className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
              <h2>{tr('1. Simulator de interceptare și injectare a cadrelor 802.11', '1. 802.11 frame interception and injection simulator')}</h2>
            </div>
            <span className="text-xs font-bold text-zinc-400">{tr('Testarea stărilor rețelei', 'Network state simulator')}</span>
          </div>

          <div className="rounded-2xl bg-zinc-950 text-white p-5 sm:p-6 space-y-6 shadow-xl border border-zinc-800">
            {/* CONTROALE SIMULATOR */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => setAttackSimActive(!attackSimActive)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-black transition-all ${
                    attackSimActive
                      ? "bg-red-600 text-white animate-pulse"
                      : "bg-zinc-800 text-zinc-300 hover:text-white"
                  }`}
                >
                  {attackSimActive ? tr('Injectare de pachete: activă', 'Packet injection: active') : tr('Simulează un cadru deauth', 'Simulate a deauth frame')}
                </button>

                <button
                  onClick={() => setPmfProtected(!pmfProtected)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-black transition-all ${
                    pmfProtected
                      ? "bg-emerald-500 text-zinc-950"
                      : "bg-zinc-800 text-zinc-400 hover:text-white"
                  }`}
                >
                  {pmfProtected ? tr('Protecție 802.11w (PMF): activă', '802.11w (PMF) protection: on') : tr('Activează protecția 802.11w (PMF)', 'Enable 802.11w (PMF) protection')}
                </button>
              </div>
            </div>

            {/* FLUXUL DE PACHETE */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center items-center">
              <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl space-y-2">
                <Cpu className="h-6 w-6 text-[#facc15] mx-auto" />
                <strong className="text-xs font-black text-white block">{tr('Dispozitivul atacatorului (ESP32)', 'Attacker device (ESP32)')}</strong>
                <span className="text-[10px] text-zinc-400 font-mono block">{tr('MAC falsificat: BSSID-ul routerului', 'Spoofed MAC: router BSSID')}</span>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl space-y-2">
                <Radio className={`h-6 w-6 mx-auto ${attackSimActive ? "text-red-500 animate-ping" : "text-zinc-600 dark:text-zinc-400 "}`} />
                <strong className="text-xs font-black text-white block">{tr('Cadru de administrare 802.11', '802.11 management frame')}</strong>
                <span className="text-[10px] text-zinc-400 font-mono block">Reason Code: 7 (Class 3 Error)</span>
              </div>

              <div className={`bg-zinc-900 border p-4 rounded-xl space-y-2 transition-all ${
                attackSimActive && !pmfProtected ? "border-red-600 bg-red-950/20" : "border-zinc-800"
              }`}>
                <Wifi className={`h-6 w-6 mx-auto ${
                  attackSimActive && !pmfProtected ? "text-red-500" : "text-emerald-400"
                }`} />
                <strong className="text-xs font-black text-white block">{tr('Telefonul sau laptopul țintă', 'Target phone or laptop')}</strong>
                <span className={`text-[10px] font-mono font-bold block ${
                  attackSimActive && !pmfProtected ? "text-red-400" : "text-emerald-400"
                }`}>
                  {attackSimActive && !pmfProtected ? tr('DECONECTAT DE LA WI-FI', 'DISCONNECTED FROM WI-FI') : tr('CONECTAT (CONEXIUNE STABILĂ)', 'CONNECTED (STABLE CONNECTION)')}
                </span>
              </div>
            </div>

            {/* JURNAL TEHNIC */}
            <div className="bg-zinc-900/90 border border-zinc-800 p-4 rounded-xl font-mono text-xs">
              <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1 dark:text-zinc-400">{tr('Jurnal trafic de rețea', 'Network traffic log')}</div>
              {!attackSimActive && (
                <span className="text-zinc-400">{tr('Canalul 6 este liber. Se transmit pachete standard WPA2/WPA3.', 'Channel 6 is clear. Standard WPA2/WPA3 data packets are being transmitted.')}</span>
              )}
              {attackSimActive && !pmfProtected && (
                <div className="text-red-400 space-y-1">
                  <p className="font-bold">{tr("DEAUTHENTICATION DETECTED: Dispozitivul a acceptat cadrul falsificat!", "DEAUTHENTICATION DETECTED: The device accepted the forged frame!")}</p>
                  <p className="text-zinc-400 text-[11px]">{tr('Rețeaua folosește WPA2 fără PMF, așa că nu verifică semnătura criptografică a cadrelor de deautentificare.', 'This network uses WPA2 without PMF, so it does not cryptographically verify deauthentication frames.')}</p>
                </div>
              )}
              {attackSimActive && pmfProtected && (
                <div className="text-emerald-400 space-y-1">
                  <p className="font-bold">{tr("ATTACK BLOCKED: Cadrul fals a fost respins de client!", "ATTACK BLOCKED: The client rejected the forged frame!")}</p>
                  <p className="text-zinc-300 text-[11px]">{tr('Cu 802.11w (PMF), clientul a verificat semnătura criptografică și a ignorat pachetul neautorizat.', 'With 802.11w (PMF), the client verified the cryptographic signature and ignored the unauthorized packet.')}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* MOC 2: DE CE ESTE POSIBIL ATACUL? (EXPLICAȚIA MECANISMULUI) */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
            <HelpCircle className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
            <h2>{tr('2. Deficiența de proiectare a protocolului IEEE 802.11', '2. The IEEE 802.11 design flaw')}</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {tr('Spre deosebire de datele obișnuite (web, video), criptate cu parola Wi-Fi, cadrele de administrare ale rețelei au fost proiectate inițial astfel încât orice dispozitiv să le poată citi:', 'Unlike regular web and video data, which are encrypted with your Wi-Fi password, network management frames were originally designed to be readable by any device:')}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-4 space-y-2 shadow-2xs">
              <div className="flex items-center gap-2 border-b border-zinc-100 dark:border-white/[0.06] pb-2">
                <Layers className="h-4 w-4 text-zinc-900 dark:text-zinc-100" />
                <span className="text-xs font-black text-zinc-950 dark:text-white">{tr("Cadre Necriptate", "Unencrypted frames")}</span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                {tr('În standardele vechi (802.11a/b/g/n), cadrele Beacon, Association și Deauthentication sunt transmise prin aer în text clar, fără criptare.', 'In older standards (802.11a/b/g/n), Beacon, Association, and Deauthentication frames are sent over the air in plain text.')}
              </p>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-4 space-y-2 shadow-2xs">
              <div className="flex items-center gap-2 border-b border-zinc-100 dark:border-white/[0.06] pb-2">
                <Terminal className="h-4 w-4 text-zinc-900 dark:text-zinc-100" />
                <span className="text-xs font-black text-zinc-950 dark:text-white">{tr('Lipsa verificării identității', 'No identity verification')}</span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                {tr('Routerul nu semnează digital aceste mesaje. Oricine poate trimite un pachet care spune „Sunt routerul X, te deconectez”, iar dispozitivul țintă poate executa comanda.', 'The router does not digitally sign these messages. Anyone can send a packet saying “I am router X; disconnect,” and the target device may execute the command.')}
              </p>
            </div>
          </div>
        </div>

        {/* MOC 3: HARDWARE-UL FOLOSIT PENTRU AUDIT WIRELESS */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
            <Cpu className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
            <h2>{tr("3. Dispozitive Hardware Capabile de Injectare de Pachete", "3. Hardware that can inject packets")}</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {tr("Pentru a putea trimite pachete brute în aer, hardware-ul Wi-Fi trebuie să suporte Modul Monitor și Injectarea de Cadre (Packet Injection):", "To send raw packets over the air, Wi-Fi hardware needs to support monitor mode and frame injection:")}
          </p>

          <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-5 shadow-2xs space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-bold">
              <div className="bg-zinc-50 dark:bg-[#18181b] border border-zinc-200/80 dark:border-white/[0.08] p-3 rounded-xl space-y-1">
                <span className="text-[10px] font-black text-zinc-400 block">{tr("MICROCONTROLER", "MICROCONTROLLER")}</span>
                <span className="block text-zinc-950 dark:text-white">{tr("Microcontrollere ESP32 / ESP8266", "ESP32 / ESP8266 microcontrollers")}</span>
                <p className="text-[10px] text-zinc-500 font-medium dark:text-zinc-400">{tr("Cipuri ieftine folosite în proiecte IoT care, prin setări specifice în SDK, pot intra în mod promiscuu și pot genera pachete brute pe frecvența de 2.4 GHz.", "In IoT projects, these low-cost chips can enter promiscuous mode and generate raw packets on the 2.4 GHz band when configured through the SDK.")}</p>
              </div>

              <div className="bg-zinc-50 dark:bg-[#18181b] border border-zinc-200/80 dark:border-white/[0.08] p-3 rounded-xl space-y-1">
                <span className="text-[10px] font-black text-zinc-400 block">{tr("ADAPTOR USB", "USB ADAPTER")}</span>
                <span className="block text-zinc-950 dark:text-white">{tr('Adaptoare Wi-Fi USB (Atheros / Realtek)', 'USB Wi-Fi adapters (Atheros / Realtek)')}</span>
                <p className="text-[10px] text-zinc-500 font-medium dark:text-zinc-400">{tr('Adaptoare Wi-Fi speciale folosite pe Linux (de exemplu, Kali Linux) împreună cu Aircrack-ng pentru audituri de securitate.', 'Specialized Wi-Fi adapters used on Linux systems such as Kali Linux with Aircrack-ng for security auditing.')}</p>
              </div>

              <div className="bg-zinc-50 dark:bg-[#18181b] border border-zinc-200/80 dark:border-white/[0.08] p-3 rounded-xl space-y-1">
                <span className="text-[10px] font-black text-zinc-400 block">{tr('PLATFORMĂ DE AUDIT', 'AUDIT PLATFORM')}</span>
                <span className="block text-zinc-950 dark:text-white">Wi-Fi Deauther & Flipper Zero</span>
                <p className="text-[10px] text-zinc-500 font-medium dark:text-zinc-400">{tr('Unelte portabile folosite în audituri autorizate pentru a testa rezistența rețelelor la atacuri de tip denial of service.', 'Portable tools used in authorized security audits to test how well networks withstand denial-of-service attacks.')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* MOC 4: CUM TE APERI (802.11w PMF SI WPA3) */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
            <ShieldCheck className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
            <h2>{tr('4. Soluția definitivă: cadre de administrare protejate (802.11w)', '4. The definitive fix: Protected Management Frames (802.11w)')}</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {tr('Metodele eficiente de protecție elimină vulnerabilitatea la nivel de protocol:', 'Effective protections address the vulnerability at the protocol level:')}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <ShieldCheck className="h-4 w-4 text-[#facc15]" />
                <span className="text-xs font-black text-white">{tr('Activează PMF (802.11w) pe router', 'Enable PMF (802.11w) on your router')}</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                {tr('Cadrele de administrare protejate adaugă o semnătură criptografică pachetelor de deconectare. Dispozitivele ignoră orice pachet care nu este semnat cu cheia privată a routerului.', 'Protected management frames add a cryptographic signature to disconnection packets. Devices ignore any packet that is not signed with the router’s private key.')}
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <ShieldAlert className="h-4 w-4 text-[#facc15]" />
                <span className="text-xs font-black text-white">{tr('Treci la standardul WPA3', 'Upgrade to WPA3')}</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                {tr("Standardul modern WPA3 obligă prin specificație tehnică activarea protecției PMF. O rețea configurată pe WPA3 este complet imună la atacurile clasice de deautentificare.", "The WPA3 standard requires PMF protection. A WPA3 network is protected against classic deauthentication attacks.")}
              </p>
            </div>
          </div>

          <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-500/20 text-amber-950 dark:text-amber-200 p-4 rounded-xl text-xs font-semibold flex items-start gap-3 shadow-2xs">
            <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5 dark:text-amber-300 " />
            <div>
              <strong>{tr('Notă de securitate:', 'Security note:')}</strong> {tr('Rularea atacurilor de deautentificare pe rețele care nu îți aparțin sau fără acordul explicit al proprietarului este ilegală și poate atrage răspunderea penală pentru acces neautorizat la sisteme informatice.', 'Running deauthentication attacks on networks you do not own, or without the owner’s explicit permission, is illegal and may be prosecuted as unauthorized access to computer systems.')}
            </div>
          </div>
        </div>

        {/* BARA DE NAVIGARE LECȚIE URMĂTOARE */}
        <div className="pt-6 border-t border-zinc-200/80 dark:border-white/[0.08] flex items-center justify-between">
          <Link
            href="/cybersecurity/ddos"
            className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{tr('Lecția 5: atacul DDoS', 'Lesson 5: DDoS attacks')}</span>
          </Link>

          <Link
            href="/cybersecurity/badusb"
            className="inline-flex items-center gap-2 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 px-5 py-3 rounded-full text-xs font-black hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all shadow-md hover:scale-105"
          >
            <span>{tr('Lecția următoare: BadUSB', 'Next lesson: BadUSB')}</span>
            <ChevronRight className="h-4 w-4 text-[#facc15]" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
