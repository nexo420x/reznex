"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useTranslations } from "@/context/LocaleContext";
import { 
  ArrowLeft, 
  FileText, 
  ShieldCheck, 
  Radio, 
  BookOpen, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  HelpCircle,
  ExternalLink
} from "lucide-react";

export default function LegislationPage() {
  const t = useTranslations();
  const [activeTab, setActiveTab] = useState<"framework" | "bands" | "callsigns" | "logbook" | "classes">("framework");

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 sm:py-10 space-y-6">
        
        {/* BARA DE RETUR */}
        <div>
          <Link 
            href="/radio/licenta-ancom" 
            className="inline-flex items-center gap-2 text-xs font-semibold text-purple-700 hover:text-purple-900 bg-purple-50 hover:bg-purple-100 px-3 py-1.5 rounded-lg transition"
          >
            <ArrowLeft size={14} /> {t("pregatire.backToStudy", "Înapoi la Modulele de Studiu")}
          </Link>
        </div>

        {/* HEADER MODUL */}
        <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
                {t("pregatire.moduleLabel", "Modul Obligatoriu • ANCOM")}
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {t("pregatire.legislationTitle", "Legislație & Reglementări Radioamator")}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
                {t("pregatire.legislationDescription", "Sinteza completă a normelor tehnice și legale stabilite de ANCOM pentru serviciul de amator din România.")}
              </p>
            </div>
            <div className="shrink-0">
              <Link
                href="/pregatire/simulare"
                className="w-full sm:w-auto bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs px-5 py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-sm"
              >
                <Radio size={16} /> {t("pregatire.legislationPractice", "Testează Grile Legislație")}
              </Link>
            </div>
          </div>
        </section>

        {/* NAVIGARE INTERNĂ SUB-SECTIUNI (TABS) */}
        <nav className="flex overflow-x-auto p-1 bg-slate-200/70 rounded-2xl text-xs font-bold gap-1 no-scrollbar">
          {[
            { id: "framework", label: "Cadru Reglementar", icon: FileText },
            { id: "bands", label: "Benzi & Puteri", icon: Radio },
            { id: "callsigns", label: "Indicative & Trafic", icon: ShieldCheck },
            { id: "logbook", label: "Jurnal de Trafic", icon: BookOpen },
            { id: "classes", label: "Clase & Licențe", icon: HelpCircle },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl whitespace-nowrap transition ${
                  activeTab === tab.id
                    ? "bg-white text-purple-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Icon size={15} />
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* CONTINUT SUB-SECTIUNI */}

        {/* 1. CADRU REGLEMENTAR */}
        {activeTab === "framework" && (
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <FileText className="text-purple-700" size={18} /> Cadrul Reglementar de Referință (ANCOM)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Cadrul legislativ și normele tehnice privind serviciul de amator din România sunt reglementate exclusiv de Autoritatea Națională pentru Administrare și Reglementare în Comunicații (ANCOM).
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-2">
                  <span className="text-[10px] font-extrabold uppercase text-purple-700 bg-purple-100 px-2 py-0.5 rounded">
                    Decizie de bază
                  </span>
                  <h3 className="text-xs font-bold text-slate-900">Decizia ANCOM nr. 245/2017</h3>
                  <p className="text-xs text-slate-600 leading-normal">
                    Actul normativ principal privind reglementarea completă a serviciului de amator pe teritoriul României.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-2">
                  <span className="text-[10px] font-extrabold uppercase text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                    Formă Consolidată
                  </span>
                  <h3 className="text-xs font-bold text-slate-900">Decizia ANCOM nr. 139/2022</h3>
                  <p className="text-xs text-slate-600 leading-normal">
                    Modifică și completează Decizia 245/2017. A introdus transmiterea și eliberarea electronică a documentelor și actualizări de interoperabilitate.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-2">
                  <span className="text-[10px] font-extrabold uppercase text-blue-700 bg-blue-100 px-2 py-0.5 rounded">
                    Certificare
                  </span>
                  <h3 className="text-xs font-bold text-slate-900">Decizia ANCOM nr. 543/2017</h3>
                  <p className="text-xs text-slate-600 leading-normal">
                    Stabilește normele privind certificarea personalului operator și regulile de examinare pentru obținerea certificatului.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. BENZI SI PUTERI MAXIME */}
        {activeTab === "bands" && (
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Radio className="text-purple-700" size={18} /> Benzi de Frecvență și Puteri Maxime Admise (PEP)
                </h2>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Puterile de emisie sunt exprimate în **PEP** (Putere la Vârf de Modulație) și variază strict în funcție de clasa autorizației deținute.
              </p>

              {/* TABEL RESPONSIVE */}
              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-200 text-slate-700 font-bold">
                      <th className="p-3">Bandă de Frecvență</th>
                      <th className="p-3 text-center">Clasa I</th>
                      <th className="p-3 text-center">Clasa II</th>
                      <th className="p-3 text-center">Clasa III</th>
                      <th className="p-3 text-center">Clasa IV</th>
                      <th className="p-3">Observații / Statut</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700">
                    <tr className="hover:bg-slate-50">
                      <td className="p-3 font-semibold">VLF / LF <br/><span className="text-[10px] text-slate-500 font-normal">135,7–137,8 kHz; 472–479 kHz</span></td>
                      <td className="p-3 text-center font-bold">1 W (PAR)</td>
                      <td className="p-3 text-center font-bold">1 W (PAR)</td>
                      <td className="p-3 text-center font-bold">1 W (PAR)</td>
                      <td className="p-3 text-center font-bold">1 W (PAR)</td>
                      <td className="p-3 text-slate-500">Statut secundar</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="p-3 font-semibold">HF <br/><span className="text-[10px] text-slate-500 font-normal">1,8 MHz – 29,7 MHz</span></td>
                      <td className="p-3 text-center font-bold text-purple-700">400 W *</td>
                      <td className="p-3 text-center font-bold">200 W</td>
                      <td className="p-3 text-center font-bold">100 W</td>
                      <td className="p-3 text-center font-bold">50 W</td>
                      <td className="p-3 text-slate-500">Primară/Secundară <br/><span className="text-[10px]">(ex: 60m / 5,3 MHz – limite ERP)</span></td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="p-3 font-semibold">VHF <br/><span className="text-[10px] text-slate-500 font-normal">50 – 52 MHz</span></td>
                      <td className="p-3 text-center font-bold">400 W</td>
                      <td className="p-3 text-center font-bold">200 W</td>
                      <td className="p-3 text-center font-bold">100 W</td>
                      <td className="p-3 text-center font-bold">50 W</td>
                      <td className="p-3 text-slate-500">Statut secundar</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="p-3 font-semibold">VHF <br/><span className="text-[10px] text-slate-500 font-normal">70 – 70,3 MHz</span></td>
                      <td className="p-3 text-center font-bold">20 W</td>
                      <td className="p-3 text-center font-bold">20 W</td>
                      <td className="p-3 text-center font-bold">20 W</td>
                      <td className="p-3 text-center font-bold">20 W</td>
                      <td className="p-3 text-slate-500">BW max 12.5 kHz, necesită acord prealabil</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="p-3 font-semibold">VHF <br/><span className="text-[10px] text-slate-500 font-normal">144 – 146 MHz</span></td>
                      <td className="p-3 text-center font-bold text-purple-700">400 W *</td>
                      <td className="p-3 text-center font-bold">200 W</td>
                      <td className="p-3 text-center font-bold">100 W</td>
                      <td className="p-3 text-center font-bold">50 W</td>
                      <td className="p-3 text-slate-500">Statut primar <br/><span className="text-[10px]">(144–144,4 MHz puteri speciale)</span></td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="p-3 font-semibold">UHF <br/><span className="text-[10px] text-slate-500 font-normal">430 – 440 MHz</span></td>
                      <td className="p-3 text-center font-bold text-purple-700">200 W *</td>
                      <td className="p-3 text-center font-bold">100 W</td>
                      <td className="p-3 text-center font-bold">50 W</td>
                      <td className="p-3 text-center font-bold">30 W</td>
                      <td className="p-3 text-slate-500">Statut primar/secundar</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="p-3 font-semibold">SHF / EHF <br/><span className="text-[10px] text-slate-500 font-normal">1,2 GHz – 250 GHz</span></td>
                      <td className="p-3 text-center font-bold">200 W</td>
                      <td className="p-3 text-center font-bold">100 W</td>
                      <td className="p-3 text-center font-bold">50 W</td>
                      <td className="p-3 text-center font-bold">30 W</td>
                      <td className="p-3 text-slate-500">Restricții protecție RNSS (Galileo) pe 23 cm (1,2 GHz)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* NOTA DEROGARE */}
              <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex items-start gap-3">
                <AlertCircle className="text-amber-700 shrink-0 mt-0.5" size={18} />
                <p className="text-xs text-amber-900 leading-relaxed">
                  <strong>* Notă Autorizații Speciale:</strong> Titularii de <strong>Clasa I</strong> pot solicita ANCOM autorizări speciale temporare pentru puteri de până la <strong>1 kW PEP</strong> în benzile HF și VHF în cadrul unor concursuri sau experimente radio autorizate.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 3. INDICATIVE DE APEL SI REGULI DE TRAFIC */}
        {activeTab === "callsigns" && (
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6 shadow-sm">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <ShieldCheck className="text-purple-700" size={18} /> Structura Indicativului de Apel (Callsign)
                </h2>
                <p className="text-xs text-slate-600 mt-1">
                  Formatul standard al unui indicativ românesc: <strong className="text-purple-700">Prefix + Cifra Zonei + Sufix</strong>.
                </p>
              </div>

              {/* PREFIXE */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-slate-200 p-4 rounded-xl space-y-2">
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide">Prefixe Oficiale</h3>
                  <ul className="text-xs text-slate-600 space-y-1.5">
                    <li><strong className="text-purple-700">YO</strong> – Indicativ standard permanent pentru stații individuale și radiocluburi.</li>
                    <li><strong className="text-purple-700">YP, YQ, YR</strong> – Indicative speciale sau temporare (concursuri, evenimente, selecționate naționale).</li>
                  </ul>
                </div>

                <div className="border border-slate-200 p-4 rounded-xl space-y-2">
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide">Sufixul și Extensii Temporare</h3>
                  <ul className="text-xs text-slate-600 space-y-1.5">
                    <li><strong>Stații individuale:</strong> 2 sau 3 litere (prima literă nu poate fi K). Sufixele de 2 litere sunt rezervate claselor superioare.</li>
                    <li><strong>Radiocluburi:</strong> Sufix din 3 litere, cu prima literă obligatoriu <strong>K</strong> (ex: <em>YO3KAX</em>).</li>
                    <li><strong>Operare mobilă/portabilă:</strong> Se adaugă <strong>/M</strong> (mobil) sau <strong>/P</strong> (portabil) – ex: <em>YO3XXX/P</em>.</li>
                  </ul>
                </div>
              </div>

              {/* ZONE DE APEL */}
              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide">Repartizarea Zonei de Apel pe Județe (Cifra 1 – 9)</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5 text-xs">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200"><strong className="text-purple-700 block text-sm">YO2</strong> Arad, Caraș-Severin, Hunedoara, Timiș</div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200"><strong className="text-purple-700 block text-sm">YO3</strong> Mun. București, jud. Ilfov</div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200"><strong className="text-purple-700 block text-sm">YO4</strong> Brăila, Constanța, Galați, Tulcea, Vrancea</div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200"><strong className="text-purple-700 block text-sm">YO5</strong> Alba, Bihor, Bistrița-N., Cluj, Maramureș, Satu Mare, Sălaj</div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200"><strong className="text-purple-700 block text-sm">YO6</strong> Brașov, Covasna, Harghita, Mureș, Sibiu</div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200"><strong className="text-purple-700 block text-sm">YO7</strong> Argeș, Dolj, Gorj, Mehedinți, Olt, Vâlcea</div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200"><strong className="text-purple-700 block text-sm">YO8</strong> Bacău, Botoșani, Iași, Neamț, Suceava, Vaslui</div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200"><strong className="text-purple-700 block text-sm">YO9</strong> Buzău, Călărași, Dâmbovița, Giurgiu, Ialomița, Prahova, Teleorman</div>
                </div>
                <p className="text-[11px] text-slate-500 italic">
                  * Zonele <strong>YO0</strong> și <strong>YO1</strong> sunt destinate exclusiv indicativelor administrative sau speciale.
                </p>
              </div>

              {/* REGULĂ TRAFIC */}
              <div className="bg-purple-50 border border-purple-200 p-4 rounded-xl space-y-1">
                <h4 className="text-xs font-bold text-purple-900 flex items-center gap-1.5">
                  <CheckCircle2 size={16} /> Regulă de Identificare în Trafic
                </h4>
                <p className="text-xs text-purple-950 leading-relaxed">
                  Radioamatorul este obligat să își transmită indicativul de apel la **începutul** și la **sfârșitul** fiecărei legături radio, precum și periodic, la intervale de **maximum 10 minute** în timpul emisiilor prelungite.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 4. JURNALUL DE TRAFIC */}
        {activeTab === "logbook" && (
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-sm">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <BookOpen className="text-purple-700" size={18} /> Jurnalul de Trafic (Logbook)
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-slate-200 p-4 rounded-xl space-y-2">
                  <h3 className="text-xs font-bold text-slate-900 uppercase">Obligativitate & Format</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Păstrarea jurnalului este **obligatorie**. Acesta poate fi ținut în format:
                  </p>
                  <ul className="text-xs text-slate-600 list-disc list-inside space-y-1">
                    <li><strong>Fizic:</strong> pe hârtie (registru tipărit).</li>
                    <li><strong>Electronic:</strong> fișiere software specifice (format ADIF, Cabrillo) sau baze de date eLog.</li>
                  </ul>
                </div>

                <div className="border border-slate-200 p-4 rounded-xl space-y-2">
                  <h3 className="text-xs font-bold text-slate-900 uppercase">Date Minime Obligatorii</h3>
                  <ul className="text-xs text-slate-600 space-y-1">
                    <li>• Data (ziua, luna, anul)</li>
                    <li>• Ora <strong>UTC</strong> (Coordinated Universal Time)</li>
                    <li>• Banda de frecvență / frecvența de lucru</li>
                    <li>• Modul de lucru / Clasa de emisie (CW, SSB, FT8, FM)</li>
                    <li>• Indicativul de apel al stației corespondente</li>
                  </ul>
                </div>
              </div>

              {/* TERMEN DE PASTRARE */}
              <div className="bg-slate-100 p-4 rounded-xl space-y-2">
                <h4 className="text-xs font-bold text-slate-900 flex items-center gap-2">
                  <Clock size={16} className="text-purple-700" /> Termen de Păstrare Obligatoriu
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Jurnalul de trafic trebuie păstrat timp de **cel puțin 6 luni** de la data ultimei legături înregistrate. <br/>
                  <em>Excepție:</em> Pentru stațiile operate de la distanță (remote), se păstrează și înregistrările audio sau jurnalele specifice de acces timp de **1 an**.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 5. CLASE DE CERTIFICAT SI LICENTIERE */}
        {activeTab === "classes" && (
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6 shadow-sm">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <HelpCircle className="text-purple-700" size={18} /> Clasificarea Certificatelor și Echivalări CEPT
                </h2>
                <p className="text-xs text-slate-600 mt-1">
                  Certificatul de radioamator atestă pregătirea teoretică și practică și este structurat pe 4 clase de autorizare.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-xs text-purple-900">Clasa I (Avansat)</span>
                    <span className="text-[10px] font-extrabold bg-purple-100 text-purple-700 px-2 py-0.5 rounded">HAREC</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Acces complet în toate benzile, putere maximă (400W). Echivalent internațional **CEPT T/R 61-02**.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-xs text-slate-900">Clasa II (Intermediar)</span>
                    <span className="text-[10px] font-extrabold bg-purple-100 text-purple-700 px-2 py-0.5 rounded">HAREC</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Acces complet în benzi, puteri medii (200W). Echivalent internațional **HAREC**.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-xs text-slate-900">Clasa III (Restrâns / Începător)</span>
                    <span className="text-[10px] font-extrabold bg-blue-100 text-blue-700 px-2 py-0.5 rounded">CEPT NOVICE</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Limite de putere reduse (100W). Echivalent internațional **ECC/REC 05-06**.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-xs text-slate-900">Clasa IV (Debutant)</span>
                    <span className="text-[10px] font-extrabold bg-slate-200 text-slate-700 px-2 py-0.5 rounded">ENTRY-CLASS</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Nivel de intrare, puteri mici (50W/30W). Echivalent **ECC/REC (04)03**.
                  </p>
                </div>
              </div>

              {/* VALABILITATE SI REINNOIRE */}
              <div className="border-t border-slate-100 pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-900">Valabilitatea Autorizației</h4>
                  <p className="text-slate-600 leading-relaxed">
                    Autorizația de radioamator are o valabilitate de <strong>5 ani</strong>.
                  </p>
                </div>

                <div className="space-y-1">
                  <h4 className="font-bold text-slate-900">Procedura de Reînnoire</h4>
                  <p className="text-slate-600 leading-relaxed">
                    Solicitarea de prelungire se depune la ANCOM cu **cel puțin 30 de zile** înainte de expirare (și cu cel mult 6 luni înainte). Cererile și actele se transmit electronic prin portalul ANCOM sau e-mail (ancom@ancom.ro).
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* BOTTOM CALL TO ACTION */}
        <div className="bg-slate-900 text-white p-6 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-base font-bold">Ești pregătit să testezi materia?</h3>
            <p className="text-xs text-slate-400">Exersează grilele oficiale din capitolul Legislație și Reglementări ANCOM.</p>
          </div>
          <Link
            href="/pregatire/simulare"
            className="bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold px-5 py-3 rounded-xl transition shrink-0 flex items-center gap-2"
          >
            Porneste Simulatorul <ExternalLink size={14} />
          </Link>
        </div>

      </main>

      <Footer />
    </div>
  );
}