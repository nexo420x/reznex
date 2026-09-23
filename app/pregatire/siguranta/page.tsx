"use client";

import React, { useState } from "react";
import Link from "next/link";
import  Navbar  from "@/src/components/Navbar";
import  Footer  from "@/components/Footer";
import { useTranslations } from "@/context/LocaleContext";
import {
  ArrowLeft,
  ShieldCheck,
  Zap,
  CloudLightning,
  HardHat,
  Radio,
  HeartPulse,
  AlertTriangle,
  CheckCircle2,
  Info,
  Sliders,
  Flame,
  Activity
} from "lucide-react";

export default function SigurantaProtectiaMunciiPage() {
  const t = useTranslations();
  const [activeTab, setActiveTab] = useState<"impamantare" | "trasnet" | "inaltime" | "rf-primajutor">("impamantare");

  // State-uri pentru Calculator Distanță Siguranță LEA
  const [pilonHeight, setPilonHeight] = useState<number>(10);

  // State-uri pentru Calculator Evaluare Calcul SAR & RCD
  const [powerWatts, setPowerWatts] = useState<number>(100);
  const [isVhfUhf, setIsVhfUhf] = useState<boolean>(false);

  // Calcul Distanță LEA: Înălțime + 3m
  const safetyDistanceLEA = pilonHeight + 3;

  // Calcul orientativ distanță minimă recomandată antena directivă
  const recommendedDistanceRF = Math.max(
    1.5,
    Math.sqrt(powerWatts) * (isVhfUhf ? 0.35 : 0.15)
  ).toFixed(2);

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col font-sans text-slate-800">
      <Navbar />

      <main className="max-w-5xl w-full mx-auto px-4 py-6 sm:py-10 space-y-6 flex-grow">
        {/* Buton Înapoi */}
        <div>
          <Link
            href="/radio/licenta-ancom"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {t("pregatire.backToStudy", "Înapoi la Centrul de Învățare")}
          </Link>
        </div>

        {/* Header Modul */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -z-0 pointer-events-none" />
          
          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              {t("pregatire.moduleLabel", "Programa Examen ANCOM • SSM & Protecție")}
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {t("pregatire.safetyTitle", "Siguranță & Protecția Muncii în Radioamatorism")}
            </h1>

            <p className="text-slate-600 text-base sm:text-lg max-w-3xl leading-relaxed">
              {t("pregatire.safetyDescription", "Ghidul normativ complet privind protecția electrică, lucrul la înălțime, securitatea împotriva descărcărilor atmosferice și expunerea la câmpuri electromagnetice RF.")}
            </p>

            {/* Cadrul Legislativ Compact */}
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80 text-xs sm:text-sm text-slate-600 space-y-2">
              <span className="font-semibold text-slate-800 block mb-1">Cadrul Legislativ de Referință:</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Legea nr. 319/2006 (SSM)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Normativele I7 & I20 (Instalații & Paratrăsnet)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Ord. MMPS 607/1996 & HG 1146/2006 (Înălțime)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Ord. MS 1193/2006 (Câmpuri CEM: 0Hz–300GHz)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Meniu Navigare Sub-Secțiuni (Tab-uri) */}
        <div className="flex overflow-x-auto p-1 bg-slate-200/70 rounded-2xl gap-1 no-scrollbar">
          <button
            onClick={() => setActiveTab("impamantare")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === "impamantare"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
            }`}
          >
            <Zap className="w-4 h-4 text-amber-500" />
            1. Împământare & Securitate Electrică
          </button>

          <button
            onClick={() => setActiveTab("trasnet")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === "trasnet"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
            }`}
          >
            <CloudLightning className="w-4 h-4 text-blue-500" />
            2. Protecție la Trăsnet
          </button>

          <button
            onClick={() => setActiveTab("inaltime")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === "inaltime"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
            }`}
          >
            <HardHat className="w-4 h-4 text-orange-500" />
            3. Lucrul la Înălțime
          </button>

          <button
            onClick={() => setActiveTab("rf-primajutor")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === "rf-primajutor"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
            }`}
          >
            <HeartPulse className="w-4 h-4 text-rose-500" />
            4. Radiații RF & Prim Ajutor
          </button>
        </div>

        {/* TAB 1: ÎMPĂMÂNTARE */}
        {activeTab === "impamantare" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-amber-100 text-amber-600 rounded-2xl">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    1. Împământarea Echipamentelor & Securitate Electrică
                  </h2>
                  <p className="text-sm text-slate-500">
                    Dublu rol: Protecția împotriva electrocutării și asigurarea masei RF (RF Ground).
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <span className="font-bold text-slate-900 block text-base">
                    Reguli de Legare la Pământ
                  </span>
                  <ul className="space-y-3 text-sm text-slate-600">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                      <span>
                        <strong>Conectare Busbar:</strong> Toate carcasele metalice (transceiver, linie de putere, sursă, tuner, comutatoare) se leagă la o bară principală de egalizare a potențialelor în stație.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                      <span>
                        <strong>Conductor Carcasă-Bara:</strong> Conductor scurt, flexibil, de secțiune mare (tresă împletită sau conductor multifilar de cel puțin <strong>4 – 6 mm²</strong>).
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                      <span>
                        <strong>Bara-Priza de Pământ Exterior:</strong> Conductor masiv din cupru (minimum <strong>16 mm²</strong>) sau bandă din oțel zincat (<strong>25 × 4 mm</strong>).
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <span className="font-bold text-slate-900 block text-base">
                    Rezistența de Dispersie ($R_p$) & Protecția Diferențială
                  </span>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 text-sm">
                    <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                      <span className="text-slate-600">Priză comună (Protecție + Paratrăsnet):</span>
                      <span className="font-bold text-slate-900">R_p ≤ 4 Ω</span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                      <span className="text-slate-600">Priză exclusivă de protecție:</span>
                      <span className="font-bold text-slate-900">R_p ≤ 10 Ω</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">Întrerupător diferențial (RCD):</span>
                      <span className="font-bold text-emerald-600">I_Δn ≤ 30 mA</span>
                    </div>
                  </div>

                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-xs text-amber-900 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <strong>Atenție! Separarea Maselor:</strong> Este strict interzisă folosirea conductelor de apă, gaz sau a radiatoarelor (caloriferelor) pe post de priză de pământ de protecție.
                    </div>
                  </div>
                </div>
              </div>

              {/* Tensiuni Periculoase */}
              <div className="border-t border-slate-100 pt-4">
                <span className="font-bold text-slate-900 block mb-3 text-sm">
                  Praguri de Tensiune Periculoasă (Conform SSM)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center text-xs">
                  <div className="p-3 bg-slate-100 rounded-xl">
                    <div className="text-slate-500 mb-1">Curent Alternativ (Mediu Uscat)</div>
                    <div className="text-base font-extrabold text-slate-900">&gt; 50 V AC</div>
                  </div>
                  <div className="p-3 bg-slate-100 rounded-xl">
                    <div className="text-slate-500 mb-1">Curent Continuu (Mediu Uscat)</div>
                    <div className="text-base font-extrabold text-slate-900">&gt; 120 V DC</div>
                  </div>
                  <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl text-rose-900">
                    <div className="text-rose-600 mb-1">Medii Umede / Periculoase</div>
                    <div className="text-base font-extrabold text-rose-700">&gt; 24 V</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PROTECȚIE LA TRĂSNET */}
        {activeTab === "trasnet" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl">
                  <CloudLightning className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    2. Protecția la Trăsnet (Descărcări Atmosferice)
                  </h2>
                  <p className="text-sm text-slate-500">
                    Normativul I20 și bunele practici de protecție coaxială &amp; paratrăsnet.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <span className="font-bold text-slate-900 block text-base">
                    Sistemul de Paratrăsnet (LPS)
                  </span>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Pilonii metalici și suporturile antenelor montate pe clădiri sunt captatoare naturale de trăsnet și trebuie legate direct la instalația de protecție a clădirii.
                  </p>
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-700 space-y-2">
                    <div className="font-semibold text-slate-900">Traseul Conductoarelor de Coborâre:</div>
                    <p>
                      Trebuie să fie cât mai drepte posibile, fără coturi strânse (<strong>raza de curbură &gt; 20 cm</strong>), pentru a preveni arcurile electrice create de inductanța parazită.
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <span className="font-bold text-slate-900 block text-base">
                    Descărcătoare de Supratensiune (GDT)
                  </span>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Pe fiecare linie coaxială se montează descărcătoare cu tub cu gaz (<em>Gas Discharge Tube</em>) la punctul unic de intrare în clădire (<strong>Single Point Ground - SPG</strong>).
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Carcasa descărcătorului coaxial se conectează ferm la priza de pământ exterioară pe cea mai scurtă cale posibilă.
                  </p>
                </div>
              </div>

              {/* Box Atenționare Procedură Furtună */}
              <div className="p-5 bg-blue-50/80 border border-blue-200 rounded-2xl space-y-3">
                <div className="flex items-center gap-2 font-bold text-blue-900 text-sm">
                  <AlertTriangle className="w-5 h-5 text-blue-600" />
                  Procedura Obligatorie pe Timp de Furtună
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-blue-950">
                  <div className="bg-white/80 p-3 rounded-xl border border-blue-100">
                    <strong className="block mb-1 text-slate-900">1. Deconectare Cabluri</strong>
                    Deconectați fizic toate cablurile coaxiale și liniile de alimentare din echipamente.
                  </div>
                  <div className="bg-white/80 p-3 rounded-xl border border-blue-100">
                    <strong className="block mb-1 text-slate-900">2. Scurtcircuitare la Exterior</strong>
                    Plasați conectorii coaxiali afară sau legați miezul direct la bara de pământ exterioară.
                  </div>
                  <div className="bg-white/80 p-3 rounded-xl border border-blue-100">
                    <strong className="block mb-1 text-slate-900">3. Izolare Rețea 230V</strong>
                    Deconectați toate sursele de alimentare ale stației de la priza de 230 V AC.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: LUCRUL LA ÎNĂLȚIME */}
        {activeTab === "inaltime" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-orange-100 text-orange-600 rounded-2xl">
                  <HardHat className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    3. Montarea și Lucrul la Înălțime (Antene &amp; Piloni)
                  </h2>
                  <p className="text-sm text-slate-500">
                    Conform Ord. MMPS 607/1996 &amp; HG 1146/2006: Înălțimea minimă este de <strong>2 metri</strong>.
                  </p>
                </div>
              </div>

              {/* Sub-secțiuni EIP & Reguli */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                  <span className="font-bold text-slate-900 block text-sm">
                    Echipamentul Individual de Protecție (EIP)
                  </span>
                  <ul className="space-y-2 text-xs text-slate-600">
                    <li>• <strong>Centură complexă (Ham anticădere):</strong> Obligatorie pe pilon/acoperiș, prevăzută cu lonjă dublă cu absorbitor de șoc și două carabine cu blocare automată.</li>
                    <li>• <strong>Cască de protecție:</strong> Prevăzută obligatoriu cu chinstrap (jugulară) strânsă sub bărbie.</li>
                    <li>• <strong>Încălțăminte &amp; Mănuși:</strong> Mănuși de protecție și încălțăminte antiderapantă cu bombeu mecanic.</li>
                  </ul>
                </div>

                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                  <span className="font-bold text-slate-900 block text-sm">
                    Ancorare Pilon &amp; Condiții Interzise
                  </span>
                  <ul className="space-y-2 text-xs text-slate-600">
                    <li>• <strong>Ancorare:</strong> Minimum 3 direcții (120°) sau 4 direcții (90°), asigurate contra deșurubării provocate de vânt.</li>
                    <li>• <strong>Zona la sol:</strong> Delimitată sub pilon pe o rază egală cu înălțimea pilonului + 20%.</li>
                    <li>• <strong>Vreme Interzisă:</strong> Noapte, vânt &gt; 10 m/s, precipitații, polei, ceață sau furtună.</li>
                    <li>• <strong>Echipă minimă:</strong> Exclusiv 2 persoane (un executant pe pilon, un supraveghetor la sol).</li>
                  </ul>
                </div>
              </div>

              {/* Calculator Distanță LEA Interactive */}
              <div className="bg-orange-50/60 border border-orange-200 rounded-2xl p-5 space-y-4">
                <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                  <Sliders className="w-4 h-4 text-orange-600" />
                  Calculator Distanță Minimă față de Linii Electrice Aeriene (LEA)
                </div>
                <p className="text-xs text-slate-600">
                  Conform normelor, zona de protecție împotriva prăbușirii pilonului trebuie să depășească înălțimea acestuia cu cel puțin 3 metri față de LEA.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center pt-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Înălțime Pilon/Antenă (metri):
                    </label>
                    <input
                      type="number"
                      value={pilonHeight}
                      onChange={(e) => setPilonHeight(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                      min={1}
                      max={100}
                    />
                  </div>

                  <div className="p-3 bg-white rounded-xl border border-orange-200 text-center">
                    <span className="text-xs text-slate-500 block">Distanța Minimă Admisă față de LEA:</span>
                    <span className="text-xl font-extrabold text-orange-600">
                      {safetyDistanceLEA} metri
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      (Înălțime pilon + 3m)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: RADIAȚII RF & PRIM AJUTOR */}
        {activeTab === "rf-primajutor" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-rose-100 text-rose-600 rounded-2xl">
                  <HeartPulse className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    4. Expunerea la Radiații RF &amp; Prim Ajutor
                  </h2>
                  <p className="text-sm text-slate-500">
                    Efecte termice, protecția populației (Ord. MS 1193/2006) și intervenția rapidă la urgențe.
                  </p>
                </div>
              </div>

              {/* Detalii RF & SAR */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <span className="font-bold text-slate-900 block text-base">
                    Efecte Termice &amp; Limitări SAR
                  </span>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Radiația electromagnetică din RF este <strong>neionizantă</strong>. Principala problemă este efectul termic (încălzirea țesuturilor), cuantificat prin Rata Specifică de Absorbție (<strong>SAR</strong>, exprimată în W/kg).
                  </p>
                  <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl text-xs text-rose-900 flex items-start gap-2">
                    <Flame className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <strong>Arsura RF:</strong> Atingerea antenelor sau liniilor simetrice în emisie provoacă arsuri profunde și foarte dureroase ale pielii din cauza densității mari de curent.
                    </div>
                  </div>
                </div>

                {/* Calculator RF Estimativ */}
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                  <span className="font-semibold text-slate-900 block text-sm flex items-center gap-1.5">
                    <Radio className="w-4 h-4 text-rose-500" />
                    Estimator Orientativ Distanță Siguranță RF
                  </span>
                  
                  <div className="space-y-2 text-xs">
                    <div>
                      <label className="block text-slate-600 mb-1">Putere Emisie (Watt PEP):</label>
                      <input
                        type="number"
                        value={powerWatts}
                        onChange={(e) => setPowerWatts(Number(e.target.value))}
                        className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm"
                      />
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      <input
                        type="checkbox"
                        id="vhfCheck"
                        checked={isVhfUhf}
                        onChange={(e) => setIsVhfUhf(e.target.checked)}
                        className="rounded border-slate-300 text-rose-600 focus:ring-rose-500"
                      />
                      <label htmlFor="vhfCheck" className="text-slate-700 cursor-pointer">
                        Frecvență înaltă / directivă (VHF / UHF / SHF)
                      </label>
                    </div>

                    <div className="p-2 bg-white rounded-lg border border-slate-200 text-center mt-2">
                      <span className="text-[11px] text-slate-500 block">Distanță minimă sugerată față de lobul antenei:</span>
                      <span className="text-base font-bold text-rose-600">{recommendedDistanceRF} metri</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tabel Algoritm Prim Ajutor */}
              <div className="space-y-3 border-t border-slate-100 pt-4">
                <span className="font-bold text-slate-900 block text-base flex items-center gap-2">
                  <Activity className="w-4 h-4 text-rose-600" />
                  Algoritm Prim Ajutor în Caz de Urgență
                </span>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-700 border-collapse">
                    <thead>
                      <tr className="bg-slate-100 border-b border-slate-200 text-slate-900">
                        <th className="p-3 font-semibold rounded-l-xl">Tip Urgență</th>
                        <th className="p-3 font-semibold rounded-r-xl">Pași Imediați de Acțiune</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <tr className="hover:bg-slate-50">
                        <td className="p-3 font-bold text-slate-900 align-top whitespace-nowrap">
                          Electrocutare<br />(Șoc Electric)
                        </td>
                        <td className="p-3 space-y-1">
                          <p>1. <strong>Siguranța salvatorului:</strong> Nu atingeți victima neizolat!</p>
                          <p>2. <strong>Scoaterea de sub tensiune:</strong> Deconectați sursa sau îndepărtați conductorul cu un obiect electroizolant uscat (lemn/plastic).</p>
                          <p>3. <strong>Apelați 112 imediat.</strong></p>
                          <p>4. <strong>Evaluare &amp; Resuscitare:</strong> În caz de stop respirator, executați resuscitarea cardio-pulmonară (30 compresii : 2 respirații). Dacă respiră, treceți în poziția laterală de siguranță.</p>
                        </td>
                      </tr>

                      <tr className="hover:bg-slate-50">
                        <td className="p-3 font-bold text-slate-900 align-top whitespace-nowrap">
                          Arsuri RF<br />(Contact Antenă)
                        </td>
                        <td className="p-3 space-y-1">
                          <p>1. Întrerupeți imediat emisia radio.</p>
                          <p>2. Răciți zona arsă sub jet de apă curată, călduță/rece timp de 10–15 minute (fără gheață directă).</p>
                          <p>3. Nu aplicați unguente, uleiuri sau pulberi pe rană.</p>
                          <p>4. Acoperiți cu pansament steril și transportați victima la spital.</p>
                        </td>
                      </tr>

                      <tr className="hover:bg-slate-50">
                        <td className="p-3 font-bold text-slate-900 align-top whitespace-nowrap">
                          Traumatism Cădere<br />(De la Înălțime)
                        </td>
                        <td className="p-3 space-y-1">
                          <p>1. <strong>Nu mișcați victima</strong> din poziția găsită (risc crescut de leziuni ale coloanei).</p>
                          <p>2. Apelați 112 și specificați natura accidentului.</p>
                          <p>3. Monitorizați respirația și opriți eventualele hemoragii externe prin compresie directă sterilă.</p>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Banner CTA Final */}
        <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="text-lg sm:text-xl font-bold">
              Pregătit pentru Verificarea Cunoștințelor?
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm">
              Testează-ți cunoștințele din Capitolul SSM &amp; Protecția Muncii prin simulatoarele de examen ANCOM.
            </p>
          </div>
          <Link
            href="/chestionare"
            className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-2xl text-sm transition-all whitespace-nowrap shrink-0 shadow-lg shadow-emerald-500/20"
          >
            Rezolvă Chestionare ANCOM
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}