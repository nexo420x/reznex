"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import { useLocale } from "@/context/LocaleContext";
import Footer from "@/components/Footer";
import {
  Radio,
  Plane,
  Satellite,
  Waves,
  Usb,
  ChevronRight,
  Zap,
  CheckCircle2,
  HelpCircle,
  ArrowRight,
  Download,
  Terminal,
  Tv,
  Compass,
  AlertCircle
} from "lucide-react";

export default function SDRGuidePage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const [activeOS, setActiveOS] = useState<"win" | "mac" | "linux">("win");
  const [activeProject, setActiveProject] = useState<"adsb" | "satellites" | "radio">("adsb");

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#09090b] text-slate-800 dark:text-zinc-100 dark:text-zinc-100 font-sans">
      <Navbar />

      {/* AMBIENT LIGHTING GLOWS - LUMINOS */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-b from-purple-100 via-sky-50 to-transparent blur-[120px] pointer-events-none -z-10 rounded-full" />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        
        {/* 1. HERO - INTRODUCERE PE ÎNȚELESUL TOȚILOR */}
        <header className="bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-semibold dark:bg-purple-950/30 dark:border-purple-400/25 dark:text-purple-300 ">
            <Zap size={14} className="text-amber-500 fill-amber-500" />
            <span>{tr("Ghid simplu pentru începători", "A beginner-friendly guide")}</span>
          </div>

          <div className="space-y-4 max-w-2xl">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              {tr("Ce este un radio SDR și ce poți recepționa cu un dispozitiv accesibil?", "What is an SDR, and what can you receive with an affordable setup?")}
            </h1>
            <p className="text-base text-slate-600 dark:text-zinc-400 leading-relaxed font-normal">
              {tr("Pe scurt, un ", "In short, an ")}<strong>SDR (Software-Defined Radio)</strong>{tr(" este un receptor radio USB controlat prin software. În funcție de hardware, antenă și programe, poți explora transmisii precum ADS-B, unele transmisii ale sateliților meteo și emisiuni radio permise.", " is a USB radio receiver controlled by software. Depending on your hardware, antenna, and software, you can explore transmissions such as ADS-B, some weather-satellite signals, and permitted radio broadcasts.")}
            </p>
          </div>

          {/* WHAT YOU NEED */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-100 dark:border-white/[0.06]">
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-100 dark:border-white/[0.06] dark:border-white/[0.08]">
              <div className="p-2 rounded-xl bg-purple-100 text-purple-700 shrink-0 dark:bg-purple-950/30 dark:text-purple-300 ">
                <Usb size={18} />
              </div>
              <div>
                <span className="text-xs text-slate-500 dark:text-zinc-400 font-medium block">{tr("1. Receptor", "1. Receiver")}</span>
                <span className="text-xs font-bold text-slate-800 dark:text-zinc-100 block">{tr("Receptor RTL-SDR (prețul variază)", "RTL-SDR receiver (prices vary)")}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-100 dark:border-white/[0.06] dark:border-white/[0.08]">
              <div className="p-2 rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-400/10 dark:text-sky-300 shrink-0">
                <Radio size={18} />
              </div>
              <div>
                <span className="text-xs text-slate-500 dark:text-zinc-400 font-medium block">{tr("2. Antenă", "2. Antenna")}</span>
                <span className="text-xs font-bold text-slate-800 dark:text-zinc-100 block">{tr("Compatibilă cu banda vizată", "Suitable for the band you want to receive")}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-100 dark:border-white/[0.06] dark:border-white/[0.08]">
              <div className="p-2 rounded-xl bg-emerald-100 text-emerald-700 shrink-0 dark:bg-emerald-950/30 dark:text-emerald-300 ">
                <Download size={18} />
              </div>
              <div>
                <span className="text-xs text-slate-500 dark:text-zinc-400 font-medium block">{tr("3. Software", "3. Software")}</span>
                <span className="text-xs font-bold text-slate-800 dark:text-zinc-100 block">{tr("O aplicație compatibilă", "Compatible software")}</span>
              </div>
            </div>
          </div>
        </header>

        {/* 2. PASUL 1: CUM CONECTEZI STICK-UL (CONFIGURARE SIMPLĂ) */}
        <section className="bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-white/[0.06] pb-4">
            <div>
              <span className="text-xs font-bold text-purple-600 uppercase tracking-wider block dark:text-purple-300 ">{tr("Pasul 1", "Step 1")}</span>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">{tr("Conectează receptorul la calculator", "Connect the receiver to your computer")}</h2>
            </div>

            {/* Selector Sistem de Operare */}
            <div className="flex bg-slate-100 p-1 rounded-xl self-start sm:self-auto dark:bg-zinc-800">
              <button
                onClick={() => setActiveOS("win")}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
                  activeOS === "win" ? "bg-white text-purple-700 shadow-sm dark:bg-zinc-900  dark:text-purple-300 " : "text-slate-600 dark:text-zinc-400 dark:text-zinc-400 hover:text-slate-900 dark:text-white dark:hover:text-white"
                }`}
              >
                Windows
              </button>
              <button
                onClick={() => setActiveOS("mac")}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
                  activeOS === "mac" ? "bg-white text-purple-700 shadow-sm dark:bg-zinc-900  dark:text-purple-300 " : "text-slate-600 dark:text-zinc-400 dark:text-zinc-400 hover:text-slate-900 dark:text-white dark:hover:text-white"
                }`}
              >
                Mac
              </button>
              <button
                onClick={() => setActiveOS("linux")}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
                  activeOS === "linux" ? "bg-white text-purple-700 shadow-sm dark:bg-zinc-900  dark:text-purple-300 " : "text-slate-600 dark:text-zinc-400 dark:text-zinc-400 hover:text-slate-900 dark:text-white dark:hover:text-white"
                }`}
              >
                Linux / Raspberry Pi
              </button>
            </div>
          </div>

          {/* Explicat pe limba tuturor */}
          {activeOS === "win" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-100 dark:border-white/[0.06] dark:border-white/[0.08] space-y-2">
                <div className="w-7 h-7 rounded-full bg-purple-100 text-purple-700 font-bold text-xs flex items-center justify-center dark:bg-purple-950/30 dark:text-purple-300 ">1</div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{tr("Introdu stick-ul USB", "Plug in the USB receiver")}</h3>
              <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {tr("Conectează receptorul RTL-SDR și atașează antena potrivită conform instrucțiunilor producătorului.", "Connect the RTL-SDR receiver and attach a suitable antenna according to the manufacturer’s instructions.")}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-100 dark:border-white/[0.06] dark:border-white/[0.08] space-y-2">
                <div className="w-7 h-7 rounded-full bg-purple-100 text-purple-700 font-bold text-xs flex items-center justify-center dark:bg-purple-950/30 dark:text-purple-300 ">2</div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{tr("Configurează driverul (Windows)", "Set up the driver (Windows)")}</h3>
                <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {tr("Unele receptoare necesită un driver compatibil cu aplicația SDR folosită. Urmează documentația receptorului și a programului; schimbarea unui driver poate afecta utilizarea lui în alte aplicații.", "Some receivers need a driver compatible with your SDR software. Follow the receiver and application documentation; changing a driver may affect use in other apps.")}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-100 dark:border-white/[0.06] dark:border-white/[0.08] space-y-2">
                <div className="w-7 h-7 rounded-full bg-purple-100 text-purple-700 font-bold text-xs flex items-center justify-center dark:bg-purple-950/30 dark:text-purple-300 ">3</div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{tr("Deschide aplicația SDR", "Open your SDR app")}</h3>
                <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {tr("Instalează o aplicație compatibilă, precum ", "Install a compatible application such as ")}<strong>SDR++</strong>{tr(" și selectează receptorul din setări. Consultă ghidul aplicației pentru primii pași.", " and select your receiver in its settings. Check the application guide to get started.")}
                </p>
              </div>
            </div>
          )}

          {activeOS === "mac" && (
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-100 dark:border-white/[0.06] dark:border-white/[0.08] space-y-2 text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
              <p>{tr("Pe macOS, suportul depinde de modelul receptorului și de versiunea aplicației. Verifică documentația actuală pentru SDR++ sau CubicSDR, apoi conectează dispozitivul conform instrucțiunilor.", "On macOS, support depends on your receiver model and software version. Check the current SDR++ or CubicSDR documentation, then connect the device as instructed.")}</p>
            </div>
          )}

          {activeOS === "linux" && (
            <div className="p-5 rounded-2xl bg-slate-900 text-slate-200 space-y-3 font-mono text-xs">
              <span className="text-emerald-400 font-bold block">{tr("Exemplu de comandă de instalare:", "Example installation command:")}</span>
              <code>sudo apt update && sudo apt install rtl-sdr sdrpp</code>
            </div>
          )}
        </section>

        {/* 3. PASUL 2: CE POȚI FACE CU EL (3 PROIECTE INTERESANTE) */}
        <section className="space-y-6">
          <div>
            <span className="text-xs font-bold text-purple-600 uppercase tracking-wider block dark:text-purple-300 ">{tr("Pasul 2", "Step 2")}</span>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{tr("Alege un proiect de început", "Choose a starter project")}</h2>
            <p className="text-xs text-slate-500 dark:text-zinc-400">{tr("Selectează un card pentru a vedea o prezentare generală:", "Select a card for an overview:")}</p>
          </div>

          {/* BUTOANE PROIECTE */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button
              onClick={() => setActiveProject("adsb")}
              className={`p-5 rounded-2xl border text-left transition-all space-y-2 ${
                activeProject === "adsb"
                  ? "bg-amber-50/60 border-amber-300 ring-2 ring-amber-400/20 shadow-sm dark:bg-amber-950/30 dark:border-amber-400/25 "
                  : "bg-white border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] hover:bg-slate-50 dark:bg-[#18181b] dark:hover:bg-zinc-900 "
              }`}
            >
              <div className="p-2.5 rounded-xl bg-amber-100 text-amber-700 w-fit dark:bg-amber-950/30 dark:text-amber-300 ">
                <Plane size={20} />
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">{tr("1. Recepție ADS-B", "1. ADS-B reception")}</h3>
              <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">{tr("Vizualizează pe hartă aeronavele ale căror transmisii le recepționezi.", "Plot aircraft whose transmissions you receive on a map.")}</p>
            </button>

            <button
              onClick={() => setActiveProject("satellites")}
              className={`p-5 rounded-2xl border text-left transition-all space-y-2 ${
                activeProject === "satellites"
                  ? "bg-purple-50/60 border-purple-300 ring-2 ring-purple-400/20 shadow-sm dark:bg-purple-950/30 dark:border-purple-400/25 "
                  : "bg-white border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] hover:bg-slate-50 dark:bg-[#18181b] dark:hover:bg-zinc-900 "
              }`}
            >
              <div className="p-2.5 rounded-xl bg-purple-100 text-purple-700 w-fit dark:bg-purple-950/30 dark:text-purple-300 ">
                <Satellite size={20} />
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">{tr("2. Imagini de la sateliți meteo", "2. Weather-satellite imagery")}</h3>
              <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">{tr("Explorează recepția unor transmisii ale sateliților meteo NOAA, în funcție de acoperire și echipament.", "Explore receiving some NOAA weather-satellite transmissions, depending on coverage and equipment.")}</p>
            </button>

            <button
              onClick={() => setActiveProject("radio")}
              className={`p-5 rounded-2xl border text-left transition-all space-y-2 ${
                activeProject === "radio"
                  ? "bg-sky-50/60 border-sky-300 ring-2 ring-sky-400/20 shadow-sm dark:bg-sky-400/10 dark:border-sky-400/40"
                  : "bg-white border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] hover:bg-slate-50 dark:bg-[#18181b] dark:hover:bg-zinc-900 "
              }`}
            >
              <div className="p-2.5 rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-400/10 dark:text-sky-300 w-fit">
                <Radio size={20} />
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">{tr("3. Explorează benzile radio", "3. Explore radio bands")}</h3>
              <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">{tr("Recepționează emisii autorizate și transmisii publice, respectând legislația aplicabilă.", "Receive authorized broadcasts and public transmissions, subject to applicable laws.")}</p>
            </button>
          </div>

          {/* DETALII PROIECT SELECTAT */}
          <div className="bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-3xl p-6 sm:p-8 shadow-sm">
            {activeProject === "adsb" && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-amber-700 font-bold text-sm dark:text-amber-300 ">
                  <Plane size={18} />
                  <span>{tr("Cum funcționează recepția ADS-B:", "How ADS-B reception works:")}</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {tr("Multe aeronave transmit mesaje ADS-B pe 1090 MHz, care pot include poziție și alte date. Un receptor și programe precum ", "Many aircraft broadcast ADS-B messages on 1090 MHz, which may include position and other data. A receiver and software such as ")}<strong>Readsb</strong>{tr(" sau ", " or ")}<strong>dump1090</strong>{tr(" pot decoda semnalele recepționate și le pot afișa pe o hartă. Recepția depinde de antenă, amplasare și vizibilitatea radio.", " can decode received signals and display them on a map. Reception depends on your antenna, location, and radio line of sight.")}
                </p>
                <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200/60 text-xs text-amber-900 font-medium dark:bg-amber-950/30 dark:border-amber-400/25 dark:text-amber-300 ">
                  💡 <strong>{tr("Sfat:", "Tip:")}</strong> {tr("O amplasare cu vizibilitate bună spre cer poate îmbunătăți recepția. Clădirile și obstacolele pot atenua semnalele.", "A location with a clear view of the sky can improve reception. Buildings and other obstacles may weaken signals.")}
                </div>
              </div>
            )}

            {activeProject === "satellites" && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-purple-700 font-bold text-sm dark:text-purple-300 ">
                  <Satellite size={18} />
                  <span>{tr("Cum recepționezi transmisii de la sateliți:", "How to receive satellite transmissions:")}</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {tr("Sateliții meteo transmit date radio în timpul trecerilor vizibile. În funcție de satelit, frecvență și echipament, aplicații precum ", "Weather satellites transmit radio data during visible passes. Depending on the satellite, frequency, and equipment, software such as ")}<strong>SatDump</strong>{tr(" poate decoda unele transmisii în imagini. Verifică documentația pentru formatul acceptat.", " can decode some transmissions into images. Check its documentation for supported formats.")}
                </p>
                <div className="p-4 rounded-2xl bg-purple-50/50 border border-purple-200/60 text-xs text-purple-900 font-medium dark:bg-purple-950/30 dark:border-purple-400/25 dark:text-purple-300 ">
                  💡 <strong>{tr("Sfat:", "Tip:")}</strong> {tr("O aplicație de urmărire a sateliților, precum ", "A satellite-tracking app such as ")}<em>Look4Sat</em>{tr(" te poate ajuta să estimezi orele de trecere.", " can help estimate pass times.")}
                </div>
              </div>
            )}

            {activeProject === "radio" && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sky-700 dark:text-sky-300 font-bold text-sm">
                  <Radio size={18} />
                  <span>{tr("Ce alte transmisii poți explora:", "Other transmissions to explore:")}</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {tr("Un SDR permite explorarea mai multor frecvențe în limitele hardware-ului. Recepționează numai comunicații pe care ai dreptul să le asculți; nu intercepta comunicații private sau protejate.", "An SDR lets you explore frequencies within your hardware’s range. Receive only communications you’re allowed to monitor; don’t intercept private or protected communications.")}
                </p>
                <div className="p-4 rounded-2xl bg-sky-50/50 border border-sky-200/60 text-xs text-sky-900 font-medium dark:bg-sky-400/10 dark:border-sky-400/25 dark:text-sky-200">
                  💡 <strong>{tr("Notă despre reguli:", "Regulatory note:")}</strong> {tr("Regulile privind recepția, divulgarea și transmiterea diferă în funcție de comunicație și autorizație. Consultă legislația română actuală și autoritatea competentă înainte de a monitoriza sau transmite; emisia poate necesita drepturi ori licențe specifice.", "Rules for receiving, disclosing, and transmitting communications depend on the service and authorization. Check current Romanian law and the relevant authority before monitoring or transmitting; transmission may require specific rights or a licence.")}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 4. INTREBĂRI FRECVENTE / TROUBLESHOOTING */}
        <section className="bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-base pb-2 border-b border-slate-100 dark:border-white/[0.06]">
            <HelpCircle size={18} className="text-purple-600 dark:text-purple-300 " />
            <h2>{tr("Depanare: probleme frecvente", "Troubleshooting: common issues")}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-100 dark:border-white/[0.06] dark:border-white/[0.08] space-y-1">
              <span className="font-bold text-slate-900 dark:text-white block">{tr("De ce nu recepționez niciun semnal?", "Why can’t I receive a signal?")}</span>
              <p className="text-slate-600 dark:text-zinc-400 leading-relaxed">
                {tr("Verifică dacă aplicația a selectat receptorul corect, apoi ajustează câștigul (", "Check that the application selected the correct receiver, then adjust gain (")}<strong>GAIN</strong>{tr("). Prea puțin câștig poate ascunde semnale slabe, iar prea mult poate suprasatura receptorul; ajustează gradual și verifică documentația.", "). Too little gain can hide weak signals, while too much can overload the receiver; adjust gradually and check the documentation.")}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-100 dark:border-white/[0.06] dark:border-white/[0.08] space-y-1">
              <span className="font-bold text-slate-900 dark:text-white block">{tr("Ce receptor RTL-SDR să aleg?", "Which RTL-SDR receiver should I choose?")}</span>
              <p className="text-slate-600 dark:text-zinc-400 leading-relaxed">
                {tr("Compară receptoare precum ", "Compare receivers such as ")}<strong>RTL-SDR Blog V4</strong>{tr(" și modelele ", " and ")}<strong>NooElec</strong>{tr(" după benzile acceptate, stabilitate, accesorii și compatibilitatea cu sistemul tău. Prețurile se schimbă; verifică specificațiile și recenziile actuale.", " models by supported bands, stability, accessories, and operating-system compatibility. Prices change; check current specifications and reviews.")}
              </p>
            </div>
          </div>
        </section>

        {/* 5. FOOTER COMMUNITY CTA */}
        <section className="rounded-3xl bg-gradient-to-r from-purple-700 to-indigo-800 text-white p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-2">
            <span className="text-xs font-bold text-purple-200 uppercase tracking-wider block">{tr("Comunitatea Reznex", "The Reznex community")}</span>
            <h3 className="text-xl sm:text-2xl font-black">{tr("Ai recepționat primul tău semnal?", "Received your first signal?")}</h3>
            <p className="text-xs sm:text-sm text-purple-100 max-w-lg leading-relaxed font-normal">
              {tr("Trimite-ne o captură de ecran cu proiectul tău prin formularul de contact. Nu include date personale sau comunicații private.", "Share a screenshot of your project through the contact form. Don’t include personal data or private communications.")}
            </p>
          </div>

          <Link
            href="/contact"
            className="px-6 py-3 rounded-full bg-white text-purple-900 font-bold text-xs hover:bg-purple-50 transition shadow-sm shrink-0 flex items-center gap-2 dark:bg-zinc-900 dark:text-purple-300 dark:hover:bg-purple-950/30 "
          >
            <span>{tr("Trimite o captură", "Share a screenshot")}</span>
            <ArrowRight size={14} />
          </Link>
        </section>

      </main>

      <Footer />
    </div>
  );
}
