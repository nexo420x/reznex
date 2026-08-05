"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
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
  const [activeOS, setActiveOS] = useState<"win" | "mac" | "linux">("win");
  const [activeProject, setActiveProject] = useState<"adsb" | "satellites" | "radio">("adsb");

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-800 font-sans">
      <Navbar />

      {/* AMBIENT LIGHTING GLOWS - LUMINOS */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-b from-purple-100 via-sky-50 to-transparent blur-[120px] pointer-events-none -z-10 rounded-full" />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        
        {/* 1. HERO - INTRODUCERE PE ÎNȚELESUL TOȚILOR */}
        <header className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-semibold">
            <Zap size={14} className="text-amber-500 fill-amber-500" />
            <span>Ghid simplu pentru începători</span>
          </div>

          <div className="space-y-4 max-w-2xl">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Ce este un Radio SDR și cum poți asculta semnale din spațiu cu $30?
            </h1>
            <p className="text-base text-slate-600 leading-relaxed font-normal">
              Pe scurt: un <strong>SDR (Software Defined Radio)</strong> este un mic stick USB (ca un stick de memorie) pe care îl bagi în calculator. În loc să asculți doar muzică la radio FM, cu el poți prinde <strong>semnale de la avioane, poze de la sateliții meteo din spațiu</strong> sau conversații radio.
            </p>
          </div>

          {/* CE AI NEVOIE (RECAPITULARE RAPIDĂ) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-100">
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="p-2 rounded-xl bg-purple-100 text-purple-700 shrink-0">
                <Usb size={18} />
              </div>
              <div>
                <span className="text-xs text-slate-500 font-medium block">1. Echipament</span>
                <span className="text-xs font-bold text-slate-800 block">Stick RTL-SDR (~150 lei)</span>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="p-2 rounded-xl bg-sky-100 text-sky-700 shrink-0">
                <Radio size={18} />
              </div>
              <div>
                <span className="text-xs text-slate-500 font-medium block">2. Antenă</span>
                <span className="text-xs font-bold text-slate-800 block">Cea inclusă în pachet</span>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="p-2 rounded-xl bg-emerald-100 text-emerald-700 shrink-0">
                <Download size={18} />
              </div>
              <div>
                <span className="text-xs text-slate-500 font-medium block">3. Software</span>
                <span className="text-xs font-bold text-slate-800 block">Program gratuit pe PC</span>
              </div>
            </div>
          </div>
        </header>

        {/* 2. PASUL 1: CUM CONECTEZI STICK-UL (CONFIGURARE SIMPLĂ) */}
        <section className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-bold text-purple-600 uppercase tracking-wider block">Pasul 1</span>
              <h2 className="text-xl font-bold text-slate-900">Cum instalezi stick-ul pe calculator</h2>
            </div>

            {/* Selector Sistem de Operare */}
            <div className="flex bg-slate-100 p-1 rounded-xl self-start sm:self-auto">
              <button
                onClick={() => setActiveOS("win")}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
                  activeOS === "win" ? "bg-white text-purple-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Windows
              </button>
              <button
                onClick={() => setActiveOS("mac")}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
                  activeOS === "mac" ? "bg-white text-purple-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Mac
              </button>
              <button
                onClick={() => setActiveOS("linux")}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
                  activeOS === "linux" ? "bg-white text-purple-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Linux / Raspberry Pi
              </button>
            </div>
          </div>

          {/* Explicat pe limba tuturor */}
          {activeOS === "win" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
                <div className="w-7 h-7 rounded-full bg-purple-100 text-purple-700 font-bold text-xs flex items-center justify-center">1</div>
                <h3 className="font-bold text-sm text-slate-900">Introdu stick-ul USB</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Conectează stick-ul RTL-SDR la PC și înșurubează antena mică pe care ai primit-o cu el.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
                <div className="w-7 h-7 rounded-full bg-purple-100 text-purple-700 font-bold text-xs flex items-center justify-center">2</div>
                <h3 className="font-bold text-sm text-slate-900">Instalează Driverul (Zadig)</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Windows va încerca să-l vadă ca pe un TV Tuner. Descarcă programul gratuit <strong>Zadig</strong>, selectează stick-ul și apasă <em>"Replace Driver"</em>.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
                <div className="w-7 h-7 rounded-full bg-purple-100 text-purple-700 font-bold text-xs flex items-center justify-center">3</div>
                <h3 className="font-bold text-sm text-slate-900">Pornește aplicația</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Descarcă <strong>SDR++</strong> (un program gratuit cu ecran intuitiv). Apasă pe butonul "Play" și vei vedea undele radio în direct!
                </p>
              </div>
            </div>
          )}

          {activeOS === "mac" && (
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2 text-xs text-slate-600 leading-relaxed">
              <p>Pe macOS nu ai nevoie de programe complicate de drivere. Doar descarci aplicația <strong>SDR++ pentru Mac</strong> sau <strong>CubicSDR</strong>, bagi stick-ul în portul USB și funcționează direct.</p>
            </div>
          )}

          {activeOS === "linux" && (
            <div className="p-5 rounded-2xl bg-slate-900 text-slate-200 space-y-3 font-mono text-xs">
              <span className="text-emerald-400 font-bold block">Comandă rapidă instalare:</span>
              <code>sudo apt update && sudo apt install rtl-sdr sdrpp</code>
            </div>
          )}
        </section>

        {/* 3. PASUL 2: CE POȚI FACE CU EL (3 PROIECTE INTERESANTE) */}
        <section className="space-y-6">
          <div>
            <span className="text-xs font-bold text-purple-600 uppercase tracking-wider block">Pasul 2</span>
            <h2 className="text-2xl font-bold text-slate-900">Alege primul tău proiect</h2>
            <p className="text-xs text-slate-500">Apasă pe unul dintre carduri pentru a vedea cum funcționează:</p>
          </div>

          {/* BUTOANE PROIECTE */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button
              onClick={() => setActiveProject("adsb")}
              className={`p-5 rounded-2xl border text-left transition-all space-y-2 ${
                activeProject === "adsb"
                  ? "bg-amber-50/60 border-amber-300 ring-2 ring-amber-400/20 shadow-sm"
                  : "bg-white border-slate-200/80 hover:bg-slate-50"
              }`}
            >
              <div className="p-2.5 rounded-xl bg-amber-100 text-amber-700 w-fit">
                <Plane size={20} />
              </div>
              <h3 className="font-bold text-sm text-slate-900">1. Radar de Avioane</h3>
              <p className="text-xs text-slate-500 leading-relaxed">Vezi pe hartă avioanele din zona ta în timp real.</p>
            </button>

            <button
              onClick={() => setActiveProject("satellites")}
              className={`p-5 rounded-2xl border text-left transition-all space-y-2 ${
                activeProject === "satellites"
                  ? "bg-purple-50/60 border-purple-300 ring-2 ring-purple-400/20 shadow-sm"
                  : "bg-white border-slate-200/80 hover:bg-slate-50"
              }`}
            >
              <div className="p-2.5 rounded-xl bg-purple-100 text-purple-700 w-fit">
                <Satellite size={20} />
              </div>
              <h3 className="font-bold text-sm text-slate-900">2. Poze de la Sateliți</h3>
              <p className="text-xs text-slate-500 leading-relaxed">Prinde poze cu norii făcute de sateliții NOAA din spațiu.</p>
            </button>

            <button
              onClick={() => setActiveProject("radio")}
              className={`p-5 rounded-2xl border text-left transition-all space-y-2 ${
                activeProject === "radio"
                  ? "bg-sky-50/60 border-sky-300 ring-2 ring-sky-400/20 shadow-sm"
                  : "bg-white border-slate-200/80 hover:bg-slate-50"
              }`}
            >
              <div className="p-2.5 rounded-xl bg-sky-100 text-sky-700 w-fit">
                <Radio size={20} />
              </div>
              <h3 className="font-bold text-sm text-slate-900">3. Ascultă Comunicații</h3>
              <p className="text-xs text-slate-500 leading-relaxed">Ascultă radioamatori, stații walkie-talkie sau meteo.</p>
            </button>
          </div>

          {/* DETALII PROIECT SELECTAT */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-sm">
            {activeProject === "adsb" && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-amber-700 font-bold text-sm">
                  <Plane size={18} />
                  <span>Cum funcționează radarul de avioane:</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Avioanele comerciale emit fără oprire un semnal radio pe frecvența <strong>1090 MHz</strong> care conține poziția lor exactă GPS, viteza și unde merg. Cu un program numit <strong>Readsb</strong> sau <strong>dump1090</strong>, calculatorul tău transformă aceste semnale într-o hartă interactivă (la fel ca Flightradar24, dar complet transmisă direct în antena ta!).
                </p>
                <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200/60 text-xs text-amber-900 font-medium">
                  💡 <strong>Sfat util:</strong> Pune antena la geam! Semnalele de la avioane sunt slabe și nu trec prin ziduri groase de beton.
                </div>
              </div>
            )}

            {activeProject === "satellites" && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-purple-700 font-bold text-sm">
                  <Satellite size={18} />
                  <span>Cum prinzi imagini din spațiu:</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Sateliții meteo americani (NOAA) trec pe deasupra României de câteva ori pe zi. În timp ce zboară, ei trimit prin undele radio poza pe care o fac Pământului. Dacă folosești un program numit <strong>SatDump</strong>, acesta va converti sunetul ciudat transmis de satelit într-o poză color cu norii de deasupra Europei.
                </p>
                <div className="p-4 rounded-2xl bg-purple-50/50 border border-purple-200/60 text-xs text-purple-900 font-medium">
                  💡 <strong>Sfat util:</strong> Folosește o aplicație pe telefon (precum <em>Look4Sat</em>) ca să știi exact la ce oră trece satelitul deasupra casei tale.
                </div>
              </div>
            )}

            {activeProject === "radio" && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sky-700 font-bold text-sm">
                  <Radio size={18} />
                  <span>Ce alte semnale mai poți asculta:</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Punctul forte al unui SDR este că poți schimba frecvența dintr-un singur click. Poți asculta banda de radioamatori (frecvența 145.600 MHz), semnalul de la senzorii meteo ai vecinilor (433 MHz) sau transmisii de urgență.
                </p>
                <div className="p-4 rounded-2xl bg-sky-50/50 border border-sky-200/60 text-xs text-sky-900 font-medium">
                  💡 <strong>Important:</strong> În România este legal să asculți orice semnal radio liber din aer, dar este ilegal să transmiți (să emiți) fără o licență de radioamator.
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 4. INTREBĂRI FRECVENTE / TROUBLESHOOTING */}
        <section className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-base pb-2 border-b border-slate-100">
            <HelpCircle size={18} className="text-purple-600" />
            <h2>Răspunsuri la cele mai comune probleme</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
              <span className="font-bold text-slate-900 block">De ce nu se aude niciun sunet?</span>
              <p className="text-slate-600 leading-relaxed">
                Asigură-te că ai crescut volumul numit <strong>"GAIN"</strong> din program. Când este pe 0, antena nu captează aproape nimic. Setează-l pe la 30-40 dB.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
              <span className="font-bold text-slate-900 block">Care este cel mai bun stick de cumpărat?</span>
              <p className="text-slate-600 leading-relaxed">
                Caută pe internet <strong>RTL-SDR Blog v4</strong> sau <strong>NooElec</strong>. Costă în jur de 150-200 lei și au carcasă de aluminiu care nu se încinge tare.
              </p>
            </div>
          </div>
        </section>

        {/* 5. FOOTER COMMUNITY CTA */}
        <section className="rounded-3xl bg-gradient-to-r from-purple-700 to-indigo-800 text-white p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-2">
            <span className="text-xs font-bold text-purple-200 uppercase tracking-wider block">Comunitatea Reznex</span>
            <h3 className="text-xl sm:text-2xl font-black">Ai reușit să prinzi primul tău semnal?</h3>
            <p className="text-xs sm:text-sm text-purple-100 max-w-lg leading-relaxed font-normal">
              Trimite-ne o poză cu captura ta sau cu harta ta de avioane și o vom publica în secțiunea comunității Reznex!
            </p>
          </div>

          <Link
            href="/contact"
            className="px-6 py-3 rounded-full bg-white text-purple-900 font-bold text-xs hover:bg-purple-50 transition shadow-sm shrink-0 flex items-center gap-2"
          >
            <span>Trimite Poză</span>
            <ArrowRight size={14} />
          </Link>
        </section>

      </main>

      <Footer />
    </div>
  );
}