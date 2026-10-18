"use client";

import React, { useState } from "react";
import Link from "next/link";
import  Navbar  from "@/src/components/Navbar";
import  Footer  from "@/components/Footer";
import { useLocale, useTranslations } from "@/context/LocaleContext";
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
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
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
    <div className="bg-slate-50 dark:bg-[#09090b] min-h-screen flex flex-col font-sans text-slate-800 dark:text-zinc-100 dark:text-zinc-100">
      <Navbar />

      <main className="max-w-5xl w-full mx-auto px-4 py-6 sm:py-10 space-y-6 flex-grow">
        {/* Buton Înapoi */}
        <div>
          <Link
            href="/radio/licenta-ancom"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-zinc-400 hover:text-emerald-600 transition-colors dark:hover:text-emerald-300 "
          >
            <ArrowLeft className="w-4 h-4" />
            {t("pregatire.backToStudy", "Înapoi la Centrul de Învățare")}
          </Link>
        </div>

        {/* Header Modul */}
        <div className="bg-white dark:bg-[#121215] rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -z-0 pointer-events-none" />
          
          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              {t("pregatire.moduleLabel", "Programa Examen ANCOM • SSM & Protecție")}
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {t("pregatire.safetyTitle", "Siguranță & Protecția Muncii în Radioamatorism")}
            </h1>

            <p className="text-slate-600 dark:text-zinc-400 text-base sm:text-lg max-w-3xl leading-relaxed">
              {t("pregatire.safetyDescription", "Ghidul normativ complet privind protecția electrică, lucrul la înălțime, securitatea împotriva descărcărilor atmosferice și expunerea la câmpuri electromagnetice RF.")}
            </p>

            {/* Cadrul Legislativ Compact */}
            <div className="bg-slate-50 dark:bg-[#18181b] rounded-2xl p-4 border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] text-xs sm:text-sm text-slate-600 dark:text-zinc-400 space-y-2">
              <span className="font-semibold text-slate-800 dark:text-zinc-100 block mb-1">{tr("Cadrul Legislativ de Referință:", "Relevant legislation:")}</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 dark:text-emerald-300 " />
                  <span>Legea nr. 319/2006 (SSM)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 dark:text-emerald-300 " />
                  <span>{tr("Normativele I7 & I20 (Instalații & Paratrăsnet)", "I7 & I20 standards (electrical installations & lightning protection)")}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 dark:text-emerald-300 " />
                  <span>{tr("Ord. MMPS 607/1996 & HG 1146/2006 (Înălțime)", "MMPS Order 607/1996 & Government Decision 1146/2006 (working at height)")}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 dark:text-emerald-300 " />
                  <span>{tr("Ord. MS 1193/2006 (Câmpuri CEM: 0Hz–300GHz)", "Health Ministry Order 1193/2006 (EMF: 0 Hz–300 GHz)")}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Meniu Navigare Sub-Secțiuni (Tab-uri) */}
        <div className="flex overflow-x-auto p-1 bg-slate-200/70 dark:bg-white/[0.06] rounded-2xl gap-1 no-scrollbar">
          <button
            onClick={() => setActiveTab("impamantare")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === "impamantare"
                ? "bg-white text-slate-900 dark:text-white shadow-sm dark:bg-zinc-900 "
                : "text-slate-600 dark:text-zinc-400 dark:text-zinc-400 hover:text-slate-900 dark:text-white dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-zinc-800/50 "
            }`}
          >
            <Zap className="w-4 h-4 text-amber-500" />
            {tr("1. Împământare & Securitate Electrică", "1. Grounding & electrical safety")}
          </button>

          <button
            onClick={() => setActiveTab("trasnet")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === "trasnet"
                ? "bg-white text-slate-900 dark:text-white shadow-sm dark:bg-zinc-900 "
                : "text-slate-600 dark:text-zinc-400 dark:text-zinc-400 hover:text-slate-900 dark:text-white dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-zinc-800/50 "
            }`}
          >
            <CloudLightning className="w-4 h-4 text-blue-500" />
            {tr("2. Protecție la Trăsnet", "2. Lightning protection")}
          </button>

          <button
            onClick={() => setActiveTab("inaltime")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === "inaltime"
                ? "bg-white text-slate-900 dark:text-white shadow-sm dark:bg-zinc-900 "
                : "text-slate-600 dark:text-zinc-400 dark:text-zinc-400 hover:text-slate-900 dark:text-white dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-zinc-800/50 "
            }`}
          >
            <HardHat className="w-4 h-4 text-orange-500" />
            {tr("3. Lucrul la Înălțime", "3. Working at height")}
          </button>

          <button
            onClick={() => setActiveTab("rf-primajutor")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === "rf-primajutor"
                ? "bg-white text-slate-900 dark:text-white shadow-sm dark:bg-zinc-900 "
                : "text-slate-600 dark:text-zinc-400 dark:text-zinc-400 hover:text-slate-900 dark:text-white dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-zinc-800/50 "
            }`}
          >
            <HeartPulse className="w-4 h-4 text-rose-500" />
            {tr("4. Radiații RF & Prim Ajutor", "4. RF exposure & first aid")}
          </button>
        </div>

        {/* TAB 1: ÎMPĂMÂNTARE */}
        {activeTab === "impamantare" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="bg-white dark:bg-[#121215] rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-amber-100 text-amber-600 rounded-2xl dark:bg-amber-950/30 dark:text-amber-300 ">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    {tr("1. Împământarea Echipamentelor & Securitate Electrică", "1. Equipment grounding & electrical safety")}
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-zinc-400">
                    {tr("Dublu rol: Protecția împotriva electrocutării și asigurarea masei RF (RF Ground).", "Grounding serves two purposes: protection against electric shock and an RF ground.")}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <span className="font-bold text-slate-900 dark:text-white block text-base">
                    {tr("Reguli de Legare la Pământ", "Grounding guidelines")}
                  </span>
                  <ul className="space-y-3 text-sm text-slate-600 dark:text-zinc-400">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                      <span>
                        {tr("Conectare Busbar: Toate carcasele metalice (transceiver, linie de putere, sursă, tuner, comutatoare) se leagă la o bară principală de egalizare a potențialelor în stație.", "Bonding bar: Connect all metal enclosures (transceiver, power amplifier, power supply, tuner, and switches) to a single main equipotential bonding bar at the station.")}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                      <span>
                        {tr("Conductor Carcasă-Bara: Conductor scurt, flexibil, de secțiune mare (tresă împletită sau conductor multifilar de cel puțin", "Equipment-to-bar conductor: use a short, flexible, heavy-gauge braided strap or stranded wire with a cross-section of at least")} <strong>4 – 6 mm²</strong>).
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                      <span>
                        {tr("Bara-Priza de Pământ Exterior: Conductor masiv din cupru (minimum", "Bonding bar to external earth electrode: use a solid copper conductor (at least")} <strong>16 mm²</strong>{tr(") sau bandă din oțel zincat (", ") or galvanized steel strip (")}<strong>25 × 4 mm</strong>).
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <span className="font-bold text-slate-900 dark:text-white block text-base">
                    {tr("Rezistența de Dispersie ($R_p$) & Protecția Diferențială", "Earth resistance ($R_p$) & residual-current protection")}
                  </span>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 dark:border-white/[0.08] space-y-3 text-sm dark:bg-zinc-900">
                    <div className="flex justify-between items-center pb-2 border-b border-slate-200 dark:border-white/[0.08]">
                      <span className="text-slate-600 dark:text-zinc-400">{tr("Priză comună (Protecție + Paratrăsnet):", "Shared electrode (protective earth + lightning protection):")}</span>
                      <span className="font-bold text-slate-900 dark:text-white">R_p ≤ 4 Ω</span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-slate-200 dark:border-white/[0.08]">
                      <span className="text-slate-600 dark:text-zinc-400">{tr("Priză exclusivă de protecție:", "Protective-earth electrode only:")}</span>
                      <span className="font-bold text-slate-900 dark:text-white">R_p ≤ 10 Ω</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600 dark:text-zinc-400">{tr("Întrerupător diferențial (RCD):", "Residual-current device (RCD):")}</span>
                      <span className="font-bold text-emerald-600 dark:text-emerald-300 ">I_Δn ≤ 30 mA</span>
                    </div>
                  </div>

                  <div className="p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-500/20 rounded-2xl text-xs text-amber-900 dark:text-amber-300 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5 dark:text-amber-300 " />
                    <div>
                      {tr("Atenție! Separarea Maselor: Este strict interzisă folosirea conductelor de apă, gaz sau a radiatoarelor (caloriferelor) pe post de priză de pământ de protecție.", "Warning — keep bonding separate: Never use water or gas pipes, or radiators, as a protective earth electrode.")}
                    </div>
                  </div>
                </div>
              </div>

              {/* Tensiuni Periculoase */}
              <div className="border-t border-slate-100 dark:border-white/[0.06] pt-4">
                <span className="font-bold text-slate-900 dark:text-white block mb-3 text-sm">
                  {tr("Praguri de Tensiune Periculoasă (Conform SSM)", "Dangerous voltage thresholds (occupational safety)")}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center text-xs">
                  <div className="p-3 bg-slate-100 rounded-xl dark:bg-zinc-800">
                    <div className="text-slate-500 dark:text-zinc-400 mb-1">Curent Alternativ (Mediu Uscat)</div>
                    <div className="text-base font-extrabold text-slate-900 dark:text-white">&gt; 50 V AC</div>
                  </div>
                  <div className="p-3 bg-slate-100 rounded-xl dark:bg-zinc-800">
                    <div className="text-slate-500 dark:text-zinc-400 mb-1">Curent Continuu (Mediu Uscat)</div>
                    <div className="text-base font-extrabold text-slate-900 dark:text-white">&gt; 120 V DC</div>
                  </div>
                  <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl text-rose-900 dark:bg-rose-950/30 dark:border-rose-400/25 dark:text-rose-300 ">
                    <div className="text-rose-600 mb-1 dark:text-rose-300 ">Medii Umede / Periculoase</div>
                    <div className="text-base font-extrabold text-rose-700 dark:text-rose-300 ">&gt; 24 V</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PROTECȚIE LA TRĂSNET */}
        {activeTab === "trasnet" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="bg-white dark:bg-[#121215] rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl dark:bg-blue-950/30 dark:text-blue-300 ">
                  <CloudLightning className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    {tr("2. Protecția la Trăsnet (Descărcări Atmosferice)", "2. Lightning protection")}
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-zinc-400">
                    {tr("Normativul I20 și bunele practici de protecție coaxială & paratrăsnet.", "I20 standard and good practices for coaxial cable and lightning protection.")}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <span className="font-bold text-slate-900 dark:text-white block text-base">
                    {tr("Sistemul de Paratrăsnet (LPS)", "Lightning protection system (LPS)")}
                  </span>
                  <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                    {tr("Pilonii metalici și suporturile antenelor montate pe clădiri sunt captatoare naturale de trăsnet și trebuie legate direct la instalația de protecție a clădirii.", "Metal masts and antenna supports mounted on buildings can attract lightning and must be bonded directly to the building’s lightning protection system.")}
                  </p>
                  <div className="p-4 bg-slate-50 dark:bg-[#18181b] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-2xl text-xs text-slate-700 dark:text-zinc-300 space-y-2">
                    <div className="font-semibold text-slate-900 dark:text-white">{tr("Traseul Conductoarelor de Coborâre:", "Down-conductor routing:")}</div>
                    <p>
                      {tr("Trebuie să fie cât mai drepte posibile, fără coturi strânse (raza de curbură", "Keep the route as straight as possible, with no sharp bends (bend radius")} <strong>&gt; 20 cm</strong>{tr(") pentru a preveni arcurile electrice create de inductanța parazită.", ") to reduce the risk of electrical arcing caused by parasitic inductance.")}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <span className="font-bold text-slate-900 dark:text-white block text-base">
                    {tr("Descărcătoare de Supratensiune (GDT)", "Gas-discharge surge protectors (GDTs)")}
                  </span>
                  <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                    {tr("Pe fiecare linie coaxială se montează descărcătoare cu tub cu gaz (Gas Discharge Tube) la punctul unic de intrare în clădire (Single Point Ground - SPG).", "Install a gas-discharge tube (GDT) on each coaxial line where it enters the building, and bond it to a single-point ground (SPG).")}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                    {tr("Carcasa descărcătorului coaxial se conectează ferm la priza de pământ exterioară pe cea mai scurtă cale posibilă.", "Bond the coaxial surge protector securely to the external earth electrode using the shortest practical route.")}
                  </p>
                </div>
              </div>

              {/* Box Atenționare Procedură Furtună */}
              <div className="p-5 bg-blue-50/80 border border-blue-200 rounded-2xl space-y-3 dark:bg-blue-950/30 dark:border-blue-400/25 ">
                <div className="flex items-center gap-2 font-bold text-blue-900 text-sm dark:text-blue-300 ">
                  <AlertTriangle className="w-5 h-5 text-blue-600 dark:text-blue-300 " />
                  {tr("Procedura Obligatorie pe Timp de Furtună", "What to do during a thunderstorm")}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-blue-950 dark:text-blue-300 ">
                  <div className="bg-white/80 p-3 rounded-xl border border-blue-100 dark:bg-zinc-900/80 dark:border-blue-400/25 ">
                    <strong className="block mb-1 text-slate-900 dark:text-white">{tr("1. Deconectare Cabluri", "1. Disconnect cables")}</strong>
                    {tr("Deconectați fizic toate cablurile coaxiale și liniile de alimentare din echipamente.", "Physically disconnect all coaxial cables and power leads from the equipment.")}
                  </div>
                  <div className="bg-white/80 p-3 rounded-xl border border-blue-100 dark:bg-zinc-900/80 dark:border-blue-400/25 ">
                    <strong className="block mb-1 text-slate-900 dark:text-white">{tr("2. Scurtcircuitare la Exterior", "2. Ground the coax outdoors")}</strong>
                    {tr("Plasați conectorii coaxiali afară sau legați miezul direct la bara de pământ exterioară.", "Keep the coax connectors outside, or bond the center conductor directly to the external grounding bar.")}
                  </div>
                  <div className="bg-white/80 p-3 rounded-xl border border-blue-100 dark:bg-zinc-900/80 dark:border-blue-400/25 ">
                    <strong className="block mb-1 text-slate-900 dark:text-white">{tr("3. Izolare Rețea 230V", "3. Disconnect mains power")}</strong>
                    {tr("Deconectați toate sursele de alimentare ale stației de la priza de 230 V AC.", "Unplug all station power supplies from the 230 V AC mains.")}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: LUCRUL LA ÎNĂLȚIME */}
        {activeTab === "inaltime" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="bg-white dark:bg-[#121215] rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-orange-100 text-orange-600 rounded-2xl dark:bg-orange-950/30 dark:text-orange-300 ">
                  <HardHat className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    {tr("3. Montarea și Lucrul la Înălțime (Antene & Piloni)", "3. Installing antennas and working at height")}
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-zinc-400">
                    {tr("Conform Ord. MMPS 607/1996 & HG 1146/2006: Înălțimea minimă este de", "Under MMPS Order 607/1996 and Government Decision 1146/2006, work at height starts at")} <strong>2 {tr("metri", "metres")}</strong>.
                  </p>
                </div>
              </div>

              {/* Sub-secțiuni EIP & Reguli */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 dark:border-white/[0.08] space-y-3 dark:bg-zinc-900">
                  <span className="font-bold text-slate-900 dark:text-white block text-sm">
                    {tr("Echipamentul Individual de Protecție (EIP)", "Personal protective equipment (PPE)")}
                  </span>
                  <ul className="space-y-2 text-xs text-slate-600 dark:text-zinc-400">
                    <li>• {tr("Centură complexă (Ham anticădere): Obligatorie pe pilon/acoperiș, prevăzută cu lonjă dublă cu absorbitor de șoc și două carabine cu blocare automată.", "Full-body fall-arrest harness: required on masts and roofs; use a double lanyard with a shock absorber and two auto-locking carabiners.")}</li>
                    <li>• {tr("Cască de protecție: Prevăzută obligatoriu cu chinstrap (jugulară) strânsă sub bărbie.", "Safety helmet: wear it with the chin strap fastened securely under your chin.")}</li>
                    <li>• {tr("Încălțăminte & Mănuși: Mănuși de protecție și încălțăminte antiderapantă cu bombeu mecanic.", "Footwear & gloves: wear protective gloves and non-slip safety boots with reinforced toes.")}</li>
                  </ul>
                </div>

                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 dark:border-white/[0.08] space-y-3 dark:bg-zinc-900">
                  <span className="font-bold text-slate-900 dark:text-white block text-sm">
                    {tr("Ancorare Pilon & Condiții Interzise", "Mast anchoring & no-go conditions")}
                  </span>
                  <ul className="space-y-2 text-xs text-slate-600 dark:text-zinc-400">
                    <li>• {tr("Ancorare: Minimum 3 direcții (120°) sau 4 direcții (90°), asigurate contra deșurubării provocate de vânt.", "Guying: use at least three directions (120°) or four (90°), secured against wind-induced loosening.")}</li>
                    <li>• {tr("Zona la sol: Delimitată sub pilon pe o rază egală cu înălțimea pilonului + 20%.", "Ground exclusion zone: mark an area around the mast with a radius of at least the mast height plus 20%.")}</li>
                    <li>• {tr("Vreme Interzisă: Noapte, vânt > 10 m/s, precipitații, polei, ceață sau furtună.", "Do not work in: darkness, winds above 10 m/s, rain, freezing conditions, fog, or thunderstorms.")}</li>
                    <li>• {tr("Echipă minimă: Exclusiv 2 persoane (un executant pe pilon, un supraveghetor la sol).", "Minimum crew: two people—one working on the mast and one supervising from the ground.")}</li>
                  </ul>
                </div>
              </div>

              {/* Calculator Distanță LEA Interactive */}
              <div className="bg-orange-50/60 border border-orange-200 rounded-2xl p-5 space-y-4 dark:bg-orange-950/30 dark:border-orange-400/25 ">
                <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-sm">
                  <Sliders className="w-4 h-4 text-orange-600 dark:text-orange-300 " />
                  {tr("Calculator Distanță Minimă față de Linii Electrice Aeriene (LEA)", "Overhead power-line clearance calculator")}
                </div>
                <p className="text-xs text-slate-600 dark:text-zinc-400">
                  {tr("Conform normelor, zona de protecție împotriva prăbușirii pilonului trebuie să depășească înălțimea acestuia cu cel puțin 3 metri față de LEA.", "As a basic clearance check, keep the mast-fall zone at least 3 metres beyond the mast height from overhead power lines.")}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center pt-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1">
                      {tr("Înălțime Pilon/Antenă (metri):", "Mast / antenna height (metres):")}
                    </label>
                    <input
                      type="number"
                      value={pilonHeight}
                      onChange={(e) => setPilonHeight(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 dark:bg-zinc-900 dark:border-white/10"
                      min={1}
                      max={100}
                    />
                  </div>

                  <div className="p-3 bg-white rounded-xl border border-orange-200 text-center dark:bg-zinc-900 dark:border-orange-400/25 ">
                    <span className="text-xs text-slate-500 dark:text-zinc-400 block">{tr("Distanța Minimă Admisă față de LEA:", "Minimum clearance from overhead lines:")}</span>
                    <span className="text-xl font-extrabold text-orange-600 dark:text-orange-300 ">
                      {safetyDistanceLEA} metri
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      ({tr("Înălțime pilon + 3m", "mast height + 3 m")})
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
            <div className="bg-white dark:bg-[#121215] rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-rose-100 text-rose-600 rounded-2xl dark:bg-rose-950/30 dark:text-rose-300 ">
                  <HeartPulse className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    {tr("4. Expunerea la Radiații RF & Prim Ajutor", "4. RF exposure & first aid")}
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-zinc-400">
                    {tr("Efecte termice, protecția populației (Ord. MS 1193/2006) și intervenția rapidă la urgențe.", "Thermal effects, public exposure limits (Health Ministry Order 1193/2006), and emergency response.")}
                  </p>
                </div>
              </div>

              {/* Detalii RF & SAR */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <span className="font-bold text-slate-900 dark:text-white block text-base">
                    {tr("Efecte Termice & Limitări SAR", "Thermal effects & SAR limits")}
                  </span>
                  <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                    {tr("Radiația electromagnetică din RF este neionizantă. Principala problemă este efectul termic (încălzirea țesuturilor), cuantificat prin Rata Specifică de Absorbție (SAR, exprimată în W/kg).", "RF electromagnetic radiation is non-ionizing. The main concern is heating of body tissue, measured by the Specific Absorption Rate (SAR), expressed in W/kg.")}
                  </p>
                  <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl text-xs text-rose-900 flex items-start gap-2 dark:bg-rose-950/30 dark:border-rose-400/25 dark:text-rose-300 ">
                    <Flame className="w-4 h-4 text-rose-600 shrink-0 mt-0.5 dark:text-rose-300 " />
                    <div>
                      {tr("Arsura RF: Atingerea antenelor sau liniilor simetrice în emisie provoacă arsuri profunde și foarte dureroase ale pielii din cauza densității mari de curent.", "RF burns: touching an antenna or balanced feed line while transmitting can cause deep, painful skin burns because of the high current density.")}
                    </div>
                  </div>
                </div>

                {/* Calculator RF Estimativ */}
                <div className="p-4 bg-slate-50 dark:bg-[#18181b] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-2xl space-y-3">
                  <span className="font-semibold text-slate-900 dark:text-white block text-sm flex items-center gap-1.5">
                    <Radio className="w-4 h-4 text-rose-500" />
                    {tr("Estimator Orientativ Distanță Siguranță RF", "Approximate RF safety-distance estimator")}
                  </span>
                  
                  <div className="space-y-2 text-xs">
                    <div>
                      <label className="block text-slate-600 dark:text-zinc-400 mb-1">{tr("Putere Emisie (Watt PEP):", "Transmit power (PEP watts):")}</label>
                      <input
                        type="number"
                        value={powerWatts}
                        onChange={(e) => setPowerWatts(Number(e.target.value))}
                        className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm dark:bg-zinc-900 dark:border-white/10"
                      />
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      <input
                        type="checkbox"
                        id="vhfCheck"
                        checked={isVhfUhf}
                        onChange={(e) => setIsVhfUhf(e.target.checked)}
                        className="rounded border-slate-300 text-rose-600 focus:ring-rose-500 dark:border-white/10 dark:text-rose-300 "
                      />
                      <label htmlFor="vhfCheck" className="text-slate-700 dark:text-zinc-300 cursor-pointer">
                        {tr("Frecvență înaltă / directivă (VHF / UHF / SHF)", "Higher frequency / directional antenna (VHF / UHF / SHF)")}
                      </label>
                    </div>

                    <div className="p-2 bg-white rounded-lg border border-slate-200 dark:border-white/[0.08] text-center mt-2 dark:bg-zinc-900">
                      <span className="text-[11px] text-slate-500 dark:text-zinc-400 block">{tr("Distanță minimă sugerată față de lobul antenei:", "Suggested minimum distance from the antenna beam:")}</span>
                      <span className="text-base font-bold text-rose-600 dark:text-rose-300 ">{recommendedDistanceRF} {tr("metri", "metres")}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tabel Algoritm Prim Ajutor */}
              <div className="space-y-3 border-t border-slate-100 dark:border-white/[0.06] pt-4">
                <span className="font-bold text-slate-900 dark:text-white block text-base flex items-center gap-2">
                  <Activity className="w-4 h-4 text-rose-600 dark:text-rose-300 " />
                  {tr("Algoritm Prim Ajutor în Caz de Urgență", "Emergency first-aid steps")}
                </span>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-700 dark:text-zinc-300 border-collapse">
                    <thead>
                      <tr className="bg-slate-100 border-b border-slate-200 dark:border-white/[0.08] text-slate-900 dark:text-white dark:bg-zinc-800">
                        <th className="p-3 font-semibold rounded-l-xl">{tr("Tip Urgență", "Emergency")}</th>
                        <th className="p-3 font-semibold rounded-r-xl">{tr("Pași Imediați de Acțiune", "Immediate action")}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-white/10">
                      <tr className="hover:bg-slate-50 dark:hover:bg-zinc-900">
                        <td className="p-3 font-bold text-slate-900 dark:text-white align-top whitespace-nowrap">
                          {tr("Electrocutare", "Electric shock")}<br />
                        </td>
                        <td className="p-3 space-y-1">
                          <p>1. {tr("Siguranța salvatorului: Nu atingeți victima neizolat!", "Rescuer safety: Do not touch the person until you are insulated from the electrical source!")}</p>
                          <p>2. {tr("Scoaterea de sub tensiune: Deconectați sursa sau îndepărtați conductorul cu un obiect electroizolant uscat (lemn/plastic).", "Disconnect the power. If you cannot, move the conductor with a dry, non-conductive object such as wood or plastic.")}</p>
                          <p>3. <strong>{tr("Apelați 112 imediat.", "Call 112 immediately.")}</strong></p>
                          <p>4. {tr("Evaluare & Resuscitare: În caz de stop respirator, executați resuscitarea cardio-pulmonară (30 compresii : 2 respirații). Dacă respiră, treceți în poziția laterală de siguranță.", "Check the person and begin CPR if needed (30 chest compressions followed by 2 rescue breaths). If they are breathing, place them in the recovery position.")}</p>
                        </td>
                      </tr>

                      <tr className="hover:bg-slate-50 dark:hover:bg-zinc-900">
                        <td className="p-3 font-bold text-slate-900 dark:text-white align-top whitespace-nowrap">
                          {tr("Arsuri RF", "RF burns")}<br />{tr("(Contact Antenă)", "(antenna contact)")}
                        </td>
                        <td className="p-3 space-y-1">
                          <p>1. {tr("Întrerupeți imediat emisia radio.", "Stop transmitting immediately.")}</p>
                          <p>2. {tr("Răciți zona arsă sub jet de apă curată, călduță/rece timp de 10–15 minute (fără gheață directă).", "Cool the burn under clean, cool-to-lukewarm running water for 10–15 minutes. Do not apply ice directly.")}</p>
                          <p>3. {tr("Nu aplicați unguente, uleiuri sau pulberi pe rană.", "Do not apply ointments, oils, or powders to the wound.")}</p>
                          <p>4. {tr("Acoperiți cu pansament steril și transportați victima la spital.", "Cover it with a sterile dressing and take the person to hospital.")}</p>
                        </td>
                      </tr>

                      <tr className="hover:bg-slate-50 dark:hover:bg-zinc-900">
                        <td className="p-3 font-bold text-slate-900 dark:text-white align-top whitespace-nowrap">
                          {tr("Traumatism Cădere", "Fall injury")}<br />{tr("(De la Înălțime)", "(from height)")}
                        </td>
                        <td className="p-3 space-y-1">
                          <p>1. {tr("Nu mișcați victima din poziția găsită (risc crescut de leziuni ale coloanei).", "Do not move the person from the position in which you found them; a spinal injury may be present.")}</p>
                          <p>2. {tr("Apelați 112 și specificați natura accidentului.", "Call 112 and describe what happened.")}</p>
                          <p>3. {tr("Monitorizați respirația și opriți eventualele hemoragii externe prin compresie directă sterilă.", "Monitor their breathing and control external bleeding with direct pressure using a sterile dressing.")}</p>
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
              {tr("Pregătit pentru Verificarea Cunoștințelor?", "Ready to check what you’ve learned?")}
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm">
              {tr("Testează-ți cunoștințele din Capitolul SSM & Protecția Muncii prin simulatoarele de examen ANCOM.", "Test your knowledge of workplace health and safety with the ANCOM exam simulators.")}
            </p>
          </div>
          <Link
            href="/chestionare"
            className="px-6 py-3 bg-emerald-500 hover:bg-emerald-700 text-slate-950 font-bold rounded-2xl text-sm transition-all whitespace-nowrap shrink-0 shadow-lg shadow-emerald-500/20 dark:text-slate-950"
          >
            {tr("Rezolvă Chestionare ANCOM", "Take ANCOM practice tests")}
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
