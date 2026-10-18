"use client";

import { useState, useEffect } from "react";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import RepeatersInteractiveMap from "@/src/components/RepeatersInteractiveMap";
import { Search, Info, Loader2, ShieldAlert, Radio, MapPin, Scale } from "lucide-react";
import { createClient } from "@supabase/supabase-js";
import { useLocale } from "@/context/LocaleContext";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface Repeater {
  id?: string;
  callsign: string;
  city: string;
  county: string;
  freq_rx: string;
  freq_tx: string | null;
  ctcss: string;
  type: string;
  status: string;
}

export default function CompleteRepeatersPage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const [repeaters, setRepeaters] = useState<Repeater[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectedCounty, setSelectedCounty] = useState("all");

  useEffect(() => {
    async function fetchRepeaters() {
      setLoading(true);
      const { data, error } = await supabase
        .from("repeaters")
        .select("*")
        .order("callsign", { ascending: true });

      if (error) {
        console.error("Eroare la preluarea repetoarelor:", error.message);
      } else if (data) {
        setRepeaters(data);
      }
      setLoading(false);
    }

    fetchRepeaters();
  }, []);

  const getShift = (rx: string, tx: string | null) => {
    if (!tx) return "0.000";
    const diff = (parseFloat(tx) - parseFloat(rx)).toFixed(3);
    return parseFloat(diff) > 0 ? `+${diff}` : diff;
  };

  const filtered = repeaters.filter((rpt) => {
    const search = searchTerm.toLowerCase();
    const matchesSearch =
      rpt.callsign.toLowerCase().includes(search) ||
      rpt.city.toLowerCase().includes(search) ||
      (rpt.county && rpt.county.toLowerCase().includes(search)) ||
      rpt.freq_rx.includes(search);

    const matchesType =
      selectedFilter === "all" || rpt.type.toLowerCase() === selectedFilter.toLowerCase();

    const matchesCounty =
      selectedCounty === "all" ||
      (rpt.county && rpt.county.toLowerCase() === selectedCounty.toLowerCase());

    return matchesSearch && matchesType && matchesCounty;
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#09090b] text-slate-800 dark:text-zinc-100 dark:text-zinc-100 font-sans">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 sm:py-8 space-y-6">
        
        {/* HARTA INTERACTIVĂ SAFE PE REGIUNI & JUDEȚE */}
        <RepeatersInteractiveMap
          repeaters={repeaters}
          selectedCounty={selectedCounty}
          onSelectCounty={setSelectedCounty}
          selectedType={selectedFilter}
          onSelectType={setSelectedFilter}
        />

        {/* HEADER STATISTICI */}
        <div className="bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] sm:text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200 dark:text-purple-300 dark:bg-purple-950/30 dark:border-purple-400/25 ">
                {tr("Registrul Național Radioamatori RO", "Romanian Amateur Radio Repeater Registry")}
              </span>
              <h1 className="text-xl sm:text-3xl font-black text-slate-900 dark:text-white mt-2">
                {tr("Repetoare Radio din România", "Amateur Radio Repeaters in Romania")}
              </h1>
            </div>

            <div className="flex gap-2 sm:gap-3 text-xs font-mono">
              <div className="flex-1 sm:flex-none bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] p-2.5 sm:p-3 rounded-xl sm:rounded-2xl text-center">
                <span className="block text-slate-400 text-[9px] sm:text-[10px] uppercase font-bold">Total</span>
                <span className="text-base sm:text-lg font-black text-purple-700 dark:text-purple-300 ">{repeaters.length}</span>
              </div>
              <div className="flex-1 sm:flex-none bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] p-2.5 sm:p-3 rounded-xl sm:rounded-2xl text-center">
                <span className="block text-slate-400 text-[9px] sm:text-[10px] uppercase font-bold">{tr("Filtrate", "Filtered")}</span>
                <span className="text-base sm:text-lg font-black text-emerald-600 dark:text-emerald-300 ">{filtered.length}</span>
              </div>
            </div>
          </div>
        </div>

        {/* CONTROALE CĂUTARE & FILTRE */}
        <div className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200 dark:border-white/[0.08] shadow-sm flex flex-col md:flex-row gap-3 dark:bg-zinc-900">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder={tr("Caută județ, oraș, indicativ sau frecvență...", "Search by county, city, callsign, or frequency...")}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-xl text-xs outline-none focus:ring-2 focus:ring-purple-400/30"
            />
          </div>

          <div className="flex overflow-x-auto pb-1 md:pb-0 bg-slate-100 p-1 rounded-xl text-xs font-bold shrink-0 no-scrollbar dark:bg-zinc-800">
            {["all", "RoLink", "DMR", "C4FM", "Analog"].map((type) => (
              <button
                key={type}
                onClick={() => setSelectedFilter(type)}
                className={`px-3 py-1.5 rounded-lg capitalize whitespace-nowrap transition ${
                  selectedFilter === type
                    ? "bg-white text-purple-800 shadow-sm dark:bg-zinc-900  dark:text-purple-300 "
                    : "text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100 "
                }`}
              >
                {type === "all" ? tr("Toate", "All") : type}
              </button>
            ))}
          </div>
        </div>

        {/* AVERTISMENT LEGAL conform DECIZIEI ANCOM 245/2017 */}
        <div className="bg-amber-50/90 border border-amber-200 rounded-2xl p-4 sm:p-5 flex gap-3.5 text-xs text-amber-950 shadow-sm dark:bg-amber-950/30 dark:border-amber-400/25 dark:text-amber-300 ">
          <ShieldAlert size={22} className="text-amber-600 shrink-0 mt-0.5 dark:text-amber-300 " />
          <div className="space-y-1.5 leading-relaxed">
            <span className="font-bold text-amber-950 uppercase tracking-wide text-[11px] block dark:text-amber-300 ">
              {tr("Avertisment Legal & Cadru Reglementare ANCOM (Decizia nr. 245/2017)", "Legal notice & ANCOM regulatory framework (Decision No. 245/2017)")}
            </span>
            <p>
              {locale === "en" ? <>Listening to frequencies in the radio spectrum is permitted. However, <strong>transmitting without a licence and an amateur radio station authorization issued by ANCOM is strictly prohibited</strong>.</> : <>Recepția (ascultarea) frecvențelor din spectrul radio este liberă. Cu toate acestea, <strong>emiterea de semnale fără licență și autorizație de stație eliberată de ANCOM este strict interzisă</strong>.</>}
            </p>
            <p className="text-[11px] text-amber-900 dark:text-amber-300 ">
              {tr("Conform Regulamentului Serviciului de Amator din România:", "Under Romania’s Amateur Radio Service Regulations:")}
            </p>
            <ul className="list-disc pl-4 space-y-0.5 text-[11px] text-amber-900 dark:text-amber-300 ">
              <li>{locale === "en" ? <><strong>Repeater stations:</strong> They may operate only under a <em>special repeater/beacon station authorization</em> issued by ANCOM, on assigned input/output frequency pairs. The license holder is responsible for proper operation and for remotely shutting the station down in case of abuse.</> : <><strong>Stațiile repetoare:</strong> Funcționează exclusiv în baza unei <em>Autorizații speciale de stație repetoare/radiobaliză</em> emise de ANCOM, pe perechi de frecvențe dedicate (Input/Output). Titularul răspunde tehnic de funcționarea corectă și de oprirea de la distanță în caz de abuzuri.</>}</li>
              <li>{locale === "en" ? <><strong>Technical requirements:</strong> Transmissions must stay within the power limit for the operator’s licence class, identify using the station callsign (e.g. YO3ABC), stay within the permitted deviation (±7.5 kHz on VHF/UHF), use a dummy load for adjustments, and be recorded in the station log.</> : <><strong>Parametri tehnici:</strong> Emiterea necesită respectarea puterii maxime permise conform clasei de certificat, identificarea obligatorie prin indicativul de apel (ex. YO3ABC), încadrarea în deviația maximă admisă (±7.5 kHz în VHF/UHF), folosirea sarcinii artificiale pentru reglaje și completarea jurnalului de trafic (log).</>}</li>
            </ul>
          </div>
        </div>

        {/* LOADING STATE */}
        {loading && (
          <div className="p-12 text-center text-slate-400 font-bold bg-white dark:bg-[#121215] rounded-2xl border border-slate-200 dark:border-white/[0.08]">
            <div className="flex justify-center items-center gap-2">
              <Loader2 className="animate-spin text-purple-600 dark:text-purple-300 " size={20} />
              {tr("Se încarcă datele din baza de date...", "Loading repeater data...")}
            </div>
          </div>
        )}

        {/* EMPTY STATE */}
        {!loading && filtered.length === 0 && (
          <div className="p-12 text-center text-slate-400 font-bold bg-white dark:bg-[#121215] rounded-2xl border border-slate-200 dark:border-white/[0.08]">
            {tr("Nu s-a găsit niciun repetor conform căutării tale.", "No repeaters match your search.")}
          </div>
        )}

        {/* VIEW PENTRU MOBILE (Card-uri compacte) */}
        {!loading && (
          <div className="grid grid-cols-1 gap-3 md:hidden">
            {filtered.map((rpt, idx) => (
              <div key={rpt.id || idx} className="bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-2xl p-4 space-y-3 shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-mono font-black text-slate-900 dark:text-white text-base block">{rpt.callsign}</span>
                    <span className="text-xs text-slate-500 dark:text-zinc-400 font-medium flex items-center gap-1 mt-0.5">
                      <MapPin size={12} className="text-slate-400" /> {rpt.city} ({rpt.county})
                    </span>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    rpt.type === "RoLink"
                      ? "bg-purple-100 text-purple-800 dark:bg-purple-950/30 dark:text-purple-300 "
                      : rpt.type === "DMR"
                      ? "bg-sky-100 text-sky-800 dark:bg-sky-400/10 dark:text-sky-300"
                      : rpt.type === "C4FM"
                      ? "bg-indigo-100 text-indigo-800 dark:bg-indigo-950/30 dark:text-indigo-300 "
                      : "bg-amber-100 text-amber-800 dark:bg-amber-950/30 dark:text-amber-300 "
                  }`}>
                    {rpt.type}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 bg-slate-50 dark:bg-[#18181b] p-2.5 rounded-xl border border-slate-100 dark:border-white/[0.06] font-mono text-xs">
                  <div>
                      <span className="text-[9px] uppercase font-bold text-slate-400 block">{tr("RX (Asculți)", "RX (Receive)")}</span>
                    <span className="font-bold text-purple-700 dark:text-purple-300 ">{rpt.freq_rx} MHz</span>
                  </div>
                  <div>
                      <span className="text-[9px] uppercase font-bold text-slate-400 block">{tr("TX (Emiți)", "TX (Transmit)")}</span>
                    <span className="font-medium text-slate-700 dark:text-zinc-300">{rpt.freq_tx || rpt.freq_rx} MHz</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-bold text-slate-400 block">Shift</span>
                    <span className="font-medium text-slate-500 dark:text-zinc-400">{getShift(rpt.freq_rx, rpt.freq_tx)} MHz</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-bold text-slate-400 block">{tr("Subton (CTCSS)", "CTCSS tone")}</span>
                    <span className="font-bold text-emerald-700 dark:text-emerald-300 ">
                      {rpt.ctcss && rpt.ctcss !== "None" ? `${rpt.ctcss} Hz` : tr("Fără ton", "No tone")}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* VIEW PENTRU DESKTOP (Tabel complet) */}
        {!loading && (
          <div className="hidden md:block bg-white dark:bg-[#121215] rounded-3xl border border-slate-200 dark:border-white/[0.08] overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-[#18181b] text-slate-400 font-bold uppercase text-[10px] border-b border-slate-100 dark:border-white/[0.06]">
                  <tr>
                    <th className="p-4">{tr("Indicativ", "Callsign")}</th>
                    <th className="p-4">{tr("Locație", "Location")}</th>
                    <th className="p-4">{tr("Frecvență RX", "RX frequency")}</th>
                    <th className="p-4">{tr("Frecvență TX", "TX frequency")}</th>
                    <th className="p-4">Shift</th>
                    <th className="p-4">{tr("Subton (CTCSS)", "CTCSS tone")}</th>
                    <th className="p-4">{tr("Rețea", "Network")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium dark:divide-white/10">
                  {filtered.map((rpt, idx) => (
                    <tr key={rpt.id || idx} className="hover:bg-slate-50 dark:bg-[#18181b]/80 transition dark:hover:bg-zinc-900">
                      <td className="p-4 font-mono font-bold text-slate-900 dark:text-white text-sm">
                        {rpt.callsign}
                      </td>
                      <td className="p-4">
                        <span className="font-bold block text-slate-800 dark:text-zinc-100">{rpt.city}</span>
                        <span className="text-[10px] text-slate-400 uppercase font-bold">{rpt.county}</span>
                      </td>
                      <td className="p-4 font-mono font-bold text-purple-700 text-sm dark:text-purple-300 ">
                        {rpt.freq_rx} <span className="text-[10px] font-normal text-slate-400">MHz</span>
                      </td>
                      <td className="p-4 font-mono text-slate-600 dark:text-zinc-400">
                        {rpt.freq_tx || rpt.freq_rx} <span className="text-[10px] font-normal text-slate-400">MHz</span>
                      </td>
                      <td className="p-4 font-mono text-slate-500 dark:text-zinc-400">
                        {getShift(rpt.freq_rx, rpt.freq_tx)} MHz
                      </td>
                      <td className="p-4 font-mono font-bold text-emerald-700 dark:text-emerald-300 ">
                        {rpt.ctcss && rpt.ctcss !== "None" ? `${rpt.ctcss} Hz` : <span className="text-slate-300">{tr("Fără ton", "No tone")}</span>}
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          rpt.type === "RoLink"
                            ? "bg-purple-100 text-purple-800 dark:bg-purple-950/30 dark:text-purple-300 "
                            : rpt.type === "DMR"
                            ? "bg-sky-100 text-sky-800 dark:bg-sky-400/10 dark:text-sky-300"
                            : rpt.type === "C4FM"
                            ? "bg-indigo-100 text-indigo-800 dark:bg-indigo-950/30 dark:text-indigo-300 "
                            : "bg-amber-100 text-amber-800 dark:bg-amber-950/30 dark:text-amber-300 "
                        }`}>
                          {rpt.type}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* DISCLAIMER DE CULEGERE DATE & SURSE PUBLICE (GDPR & COPYRIGHT COMPLIANT) */}
<div className="bg-slate-100 border border-slate-200 dark:border-white/[0.08] rounded-2xl p-4 flex gap-3 items-start text-[11px] sm:text-xs text-slate-600 dark:text-zinc-400 dark:bg-zinc-800">
  <Info size={18} className="text-slate-400 shrink-0 mt-0.5" />
  <div className="space-y-1">
    <span className="font-bold text-slate-700 dark:text-zinc-300 block">{tr("Sursă Date & Declinare de Răspundere", "Data source & disclaimer")}</span>
    <p className="leading-relaxed">
      {tr("Această platformă afișează date tehnice brute din spectrul public (frecvențe, indicative, subtonuri), centralizate voluntar pentru facilitarea traficului radio de amator din România.", "This platform displays raw public radio-spectrum data (frequencies, callsigns, and CTCSS tones), voluntarily collected to support amateur radio activity in Romania.")}
    </p>
    <p className="leading-relaxed text-slate-500 dark:text-zinc-400">
      {tr("Aplicația respectă normele GDPR (nu colectează și nu stochează date cu caracter personal) și nu copiază elemente de design, text sau cod din sursele externe. Datele sunt verificate și completate parțial via", "The app follows GDPR requirements (it does not collect or store personal data) and does not copy design, text, or code from external sources. Data is checked and partially supplemented using")}{" "}
      <a 
        href="https://www.radioamator.ro" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="text-purple-700 font-bold hover:underline dark:text-purple-300 "
      >
        Radioamator.ro
      </a>{" "}
      {tr("și platforme internaționale precum RepeaterBook.", "and international platforms such as RepeaterBook.")}
    </p>
  </div>
</div>

      </main>

      <Footer />
    </div>
  );
}
