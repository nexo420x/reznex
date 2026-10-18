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
  Radio,
  Router,
  Cpu,
  Clock,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Zap,
  ArrowRight,
  Wifi,
  Key,
  Layers,
  Activity,
  Server,
  Lock,
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});



export default function LessonWifiPage() {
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
          <span>{tr('Înapoi la toate lecțiile', 'Back to all lessons')}</span>
        </Link>

        {/* HEADER LECȚIE */}
        <div className="space-y-4 border-b border-zinc-200/80 dark:border-white/[0.08] pb-8">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] font-black uppercase tracking-widest bg-zinc-950 text-white px-3 py-1 rounded-full">
              {tr('Lecția 1 • Rețele', 'Lesson 1 • Networks')}
            </span>
            <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-400">
              <Clock className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
              <span>{tr('6 min citire schematică', '6 min read')}</span>
            </div>
            <span className="text-[10px] font-extrabold text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-white/[0.06] px-2.5 py-0.5 rounded-full border border-zinc-200/80 dark:border-white/[0.08]">
              {tr("Ghid Complet & Explicații Tehnice", "Complete guide & technical details")}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 dark:text-white tracking-tight leading-[1.1]">
            {tr('Cum funcționează Wi-Fi-ul?', 'How does Wi-Fi work?')}
          </h1>

          {/* CONCEPTUL CENTRAL */}
          <div className="rounded-2xl bg-[#facc15]/20 border border-[#facc15]/60 p-4 text-xs sm:text-sm font-semibold text-zinc-950 flex items-start gap-3 shadow-2xs dark:text-zinc-100">
            <Sparkles className="h-5 w-5 text-zinc-950 shrink-0 mt-0.5 dark:text-zinc-100" />
            <div>
              <strong className="font-black text-zinc-950 block mb-0.5 dark:text-zinc-100">{tr("Ce este de fapt un router?", "So what is a router?")}</strong>
              {tr('Routerul este un calculator specializat care funcționează ca un dispecer radio. El transformă semnalele electrice din cablul de internet în unde radio invizibile și coordonează traficul de date pentru dispozitivele conectate.', 'A router is a specialized computer that works like a radio traffic controller. It turns electrical signals from your internet cable into invisible radio waves and coordinates data traffic for every connected device.')}
            </div>
          </div>
        </div>

        {/* MOC 1: FRECVENȚELE RADIO ȘI CANALELE */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
            <Radio className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
            <h2>{tr('1. Frecvențele radio: mediul de transport', '1. Radio frequencies: the medium')}</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {tr("Semnalul Wi-Fi este o undă radio de înaltă frecvență care transportă date binare prin aer. Frecvențele folosite sunt reglementate strict la nivel mondial pentru a evita interferențele cu comunicațiile militare sau aviatice.", "A Wi-Fi signal is a high-frequency radio wave that carries binary data through the air. The frequencies are carefully regulated worldwide to avoid interference with military and aviation communications.")}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-5 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-zinc-950 dark:text-white flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-950" />
                  {tr("Banda 2.4 GHz", "2.4 GHz band")}
                </span>
<span className="text-[10px] font-mono font-bold text-zinc-400 bg-zinc-100 px-2 py-0.5 rounded-md dark:bg-zinc-800">{tr('11 canale', '11 channels')}</span>
              </div>
              <p className="text-xs font-semibold text-zinc-600 leading-relaxed dark:text-zinc-400">
{tr('Folosește unde radio mai lungi, care trec mai ușor prin pereți de beton și alte obstacole. Oferă acoperire mai mare, dar banda se poate aglomera din cauza aparatelor de uz casnic, precum cuptoarele cu microunde.', 'It uses longer radio waves that pass through concrete walls and other obstacles more easily. It offers wider coverage, but can get congested by household devices such as microwave ovens.')}
              </p>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-5 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-zinc-950 dark:text-white flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#facc15]" />
                  {tr("Banda 5 GHz", "5 GHz band")}
                </span>
<span className="text-[10px] font-mono font-bold text-zinc-400 bg-zinc-100 px-2 py-0.5 rounded-md dark:bg-zinc-800">{tr('Viteză mare', 'High speed')}</span>
              </div>
              <p className="text-xs font-semibold text-zinc-600 leading-relaxed dark:text-zinc-400">
{tr('Folosește unde radio mai scurte, care pot transmite multe date cu latență mică. Este potrivită pentru streaming și jocuri online, dar semnalul slăbește considerabil când trece prin pereți.', 'It uses shorter radio waves that can carry large amounts of data with low latency. It is great for streaming and online gaming, but the signal weakens significantly after passing through walls.')}
              </p>
            </div>
          </div>
        </div>

        {/* MOC 2: DICCIONARUL DE IDENTIFICATORI HARDWARE SI SOFTWARE */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
            <Layers className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
            <h2>{tr("2. Arhitectura de Identificare (SSID, MAC, IP, DHCP)", "2. Network addressing (SSID, MAC, IP, DHCP)")}</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {tr('O rețea fără fir are nevoie de reguli clare de adresare. Fără ele, datele trimise către telefonul tău ar putea ajunge la televizor sau chiar la laptopul vecinului.', 'Wireless networking needs clear addressing rules. Without them, data meant for your phone could end up on your TV or your neighbor’s laptop.')}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                <span className="text-xs font-black text-[#facc15]">SSID</span>
                <span className="text-[10px] font-mono text-zinc-400">Service Set Identifier</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                {tr('Numele rețelei pe care routerul îl transmite. Îl selectezi pe dispozitiv înainte să introduci parola.', 'The network name broadcast by your router. It is the label you select on your device before entering the password.')}
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                <span className="text-xs font-black text-[#facc15]">{tr('Adresa MAC', 'MAC address')}</span>
                <span className="text-[10px] font-mono text-zinc-400">Media Access Control</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                {tr('Identificatorul fizic unic al plăcii de rețea, înscris pe cip din fabrică. Este format din șase perechi de caractere hexazecimale.', 'The unique physical identifier of a network card, written to its chip at the factory. It consists of six pairs of hexadecimal characters.')}
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                <span className="text-xs font-black text-[#facc15]">{tr('Adresa IP privată', 'Private IP address')}</span>
                <span className="text-[10px] font-mono text-zinc-400">Internet Protocol</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                {tr('Adresa logică temporară atribuită dispozitivului tău în rețeaua locală, folosită pentru a direcționa datele către destinația corectă.', 'The temporary logical address assigned to your device on the local network, used to route data to the right destination.')}
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                <span className="text-xs font-black text-[#facc15]">{tr('Protocolul DHCP', 'DHCP protocol')}</span>
                <span className="text-[10px] font-mono text-zinc-400">Dynamic Host Configuration Protocol</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                {tr("Serviciul automat din router care alocă adrese IP dinamice fiecărui dispozitiv nou conectat, eliminând configurările manuale de rețea.", "The router service that automatically assigns dynamic IP addresses to each new device, so you do not have to configure network settings manually.")}
              </p>
            </div>
          </div>
        </div>

        {/* MOC 3: ANATOMIA UNUI PACHET DE DATE */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
            <Activity className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
<h2>{tr('3. Traseul unui pachet de date (de la click la server)', '3. A data packet’s journey (from click to server)')}</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-400 leading-relaxed">
{tr('Informațiile trimise prin Wi-Fi sunt împărțite în bucăți mici, numite pachete de date. Fiecare pachet conține datele propriu-zise și un antet cu informații de rutare.', 'Information sent over Wi-Fi is split into small pieces called data packets. Each packet carries the actual data along with a header containing routing details.')}
          </p>

          <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-5 shadow-2xs space-y-4">
            
            {/* SCHEMA PAS CU PAS */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-center text-xs font-bold">
              <div className="bg-zinc-50 dark:bg-[#18181b] border border-zinc-200/80 dark:border-white/[0.08] p-3 rounded-xl">
<span className="text-[10px] font-black text-zinc-400 block mb-1">{tr('PASUL 1', 'STEP 1')}</span>
                <span>{tr("Generare Cerere", "Request created")}</span>
              </div>
              <div className="bg-zinc-50 dark:bg-[#18181b] border border-zinc-200/80 dark:border-white/[0.08] p-3 rounded-xl">
<span className="text-[10px] font-black text-zinc-400 block mb-1">{tr('PASUL 2', 'STEP 2')}</span>
<span>{tr('Modulație radio', 'Radio modulation')}</span>
              </div>
              <div className="bg-zinc-50 dark:bg-[#18181b] border border-zinc-200/80 dark:border-white/[0.08] p-3 rounded-xl">
<span className="text-[10px] font-black text-zinc-400 block mb-1">{tr('PASUL 3', 'STEP 3')}</span>
                <span>{tr("Decodare Router", "Router decodes data")}</span>
              </div>
              <div className="bg-zinc-50 dark:bg-[#18181b] border border-zinc-200/80 dark:border-white/[0.08] p-3 rounded-xl">
<span className="text-[10px] font-black text-zinc-400 block mb-1">{tr('PASUL 4', 'STEP 4')}</span>
<span>{tr('Tranzit prin fibră', 'Fiber transit')}</span>
              </div>
            </div>

            <div className="bg-zinc-950 text-white p-4 rounded-xl font-mono text-[11px] space-y-1.5 border border-zinc-800">
<div className="text-[#facc15] font-black uppercase text-[9px] tracking-wider mb-1">{tr('STRUCTURA PACHETULUI DE DATE (HEADER + PAYLOAD):', 'DATA PACKET STRUCTURE (HEADER + PAYLOAD):')}</div>
<div>{tr('[ MAC sursă: AA:BB:CC:11:22:33 ] ➔ [ MAC destinație: Router ]', '[ Source MAC: AA:BB:CC:11:22:33 ] ➔ [ Destination MAC: Router ]')}</div>
<div>{tr('[ IP sursă: 192.168.1.105 ] ➔ [ IP destinație, server web: 142.250.180.206 ]', '[ Source IP: 192.168.1.105 ] ➔ [ Destination IP, web server: 142.250.180.206 ]')}</div>
<div className="text-zinc-400 text-[10px] pt-1 border-t border-zinc-800">{tr('Payload: conținut criptat SSL/TLS (HTTPS)', 'Payload: SSL/TLS-encrypted content (HTTPS)')}</div>
            </div>
          </div>
        </div>

        {/* MOC 4: HARDWARE-UL ESP32 ȘI ATACURILE RADIO */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
            <Cpu className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
            <h2>{tr("4. Vulnerabilitatea Undelor Radio și Modulul ESP32", "4. Radio-wave exposure and the ESP32")}</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {tr("Deoarece undele radio se propaga liber prin aer, orice dispozitiv dotat cu o antenă potrivită poate intercepta traficul radio din jur. Microcontrollerul ESP32 este un cip accesibil folosit des în teste de securitate pentru analiza cadrelor de rețea.", "Because radio waves travel freely through the air, any device with a suitable antenna can intercept nearby radio traffic. The ESP32 is an affordable microcontroller often used in authorized security testing to analyze network frames.")}
          </p>

          <div className="rounded-2xl bg-zinc-950 text-white p-5 space-y-4 shadow-md border border-zinc-800">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-[#facc15]" />
<span className="text-xs font-black uppercase tracking-wider text-white">{tr('Cum funcționează atacul de deautentificare (deauth)', 'How a deauthentication (deauth) attack works')}</span>
              </div>
              <span className="text-[10px] font-mono text-zinc-400 bg-zinc-900 px-2 py-1 rounded">Hardware ESP32</span>
            </div>

            <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
              {tr("Standardul Wi-Fi include cadre speciale de administrare necriptate care permit routerului să deconecteze un dispozitiv când semnalul este slab. Un cip ESP32 poate fi programat să genereze pachete radio contrafăcute care imită adresa MAC a routerului tău, determinând dispozitivele din casă să se deconecteze instantaneu fără ca atacatorul să cunoască parola rețelei.", "The Wi-Fi standard includes unencrypted management frames that let a router disconnect a device when its signal is weak. An ESP32 can be programmed to send forged radio packets that imitate the router MAC address, causing nearby devices to disconnect without the attacker knowing the network password.")}
            </p>
          </div>
        </div>

        {/* MOC 5: GHID COMPACT DE SECURIZARE */}
        <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-6 space-y-4 shadow-2xs">
          <div className="flex items-center gap-2 text-xs font-black text-zinc-950 dark:text-white uppercase tracking-wider">
            <Lock className="h-4 w-4 text-zinc-950 dark:text-white" />
          {tr('Măsuri esențiale pentru protejarea rețelei', 'Essential network protections')}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-zinc-50 border border-zinc-200/80 p-3.5 rounded-xl space-y-1 dark:bg-zinc-900 dark:border-white/10">
              <strong className="text-xs font-black text-zinc-950 dark:text-white block">{tr("Standardul WPA3", "WPA3 security")}</strong>
              <p className="text-[11px] font-semibold text-zinc-600 dark:text-zinc-400">
{tr('Folosește cel mai nou standard de criptare Wi-Fi pentru a îngreuna interceptarea parolelor.', 'Use the latest Wi-Fi security standard to make password interception harder.')}
              </p>
            </div>

            <div className="bg-zinc-50 border border-zinc-200/80 p-3.5 rounded-xl space-y-1 dark:bg-zinc-900 dark:border-white/10">
              <strong className="text-xs font-black text-zinc-950 dark:text-white block">{tr("Dezactivare WPS", "Disable WPS")}</strong>
              <p className="text-[11px] font-semibold text-zinc-600 dark:text-zinc-400">
{tr('Dezactivează Wi-Fi Protected Setup pentru a reduce riscul atacurilor brute-force.', 'Turn off Wi-Fi Protected Setup to reduce exposure to brute-force attacks.')}
              </p>
            </div>

            <div className="bg-zinc-50 border border-zinc-200/80 p-3.5 rounded-xl space-y-1 dark:bg-zinc-900 dark:border-white/10">
              <strong className="text-xs font-black text-zinc-950 dark:text-white block">{tr("Izolare Guest", "Guest network isolation")}</strong>
              <p className="text-[11px] font-semibold text-zinc-600 dark:text-zinc-400">
{tr('Creează o rețea separată pentru invitați și dispozitive smart, ca să-ți protejezi echipamentele principale.', 'Create a separate network for guests and smart devices to protect your primary devices.')}
              </p>
            </div>
          </div>
        </div>

        {/* BARA DE NAVIGARE LECȚIE URMĂTOARE */}
        <div className="pt-6 border-t border-zinc-200/80 dark:border-white/[0.08] flex items-center justify-between">
<span className="text-xs font-extrabold text-zinc-400">{tr('Lecția 1 din 9', 'Lesson 1 of 9')}</span>
          
          <Link
            href="/cybersecurity/dns-http"
            className="inline-flex items-center gap-2 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 px-5 py-3 rounded-full text-xs font-black hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all shadow-md hover:scale-105"
          >
<span>{tr('Lecția următoare: DNS și HTTP', 'Next lesson: DNS & HTTP')}</span>
            <ChevronRight className="h-4 w-4 text-[#facc15]" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
