"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { 
  BookOpen, 
  HelpCircle, 
  FileText, 
  Radio, 
  Award, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Globe 
} from "lucide-react";

export default function ExamPreparationPage() {
  const [activeTab, setActiveTab] = useState("overview");

  const modules = [
    {
      id: "legislation",
      title: "Legislație & Reglementări",
      desc: "Reglementări ANCOM, benzi de frecvență alocate, puteri maxime admise și drepturi de emisie.",
      icon: FileText,
      href: "/pregatire/legislatie",
      badge: "Obligatoriu"
    },
    {
      id: "traffic",
      title: "Codul Q & Proceduri Trafic",
      desc: "Codul Q, alfabetul fonetic internațional, indicatoare de apel și reguli de conduită pe bandă.",
      icon: Radio,
      href: "/pregatire/cod-q",
      badge: "Practic"
    },
    {
      id: "technical",
      title: "Radiotehnică & Antene",
      desc: "Noțiuni de electronică, legea lui Ohm, propagarea undelor, antene și modulații (SSB, FM, AM).",
      icon: Zap,
      href: "/pregatire/radiotehnica",
      badge: "Teorie"
    },
    {
      id: "safety",
      title: "Siguranță & Protecția Muncii",
      desc: "Împământarea echipamentelor, protecția la trăsnet, montarea antenelor și radiații RF.",
      icon: ShieldCheck,
      href: "/pregatire/siguranta",
      badge: "Esențial"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8 sm:py-12 space-y-8">
        
        {/* HERO SECTION */}
        <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-block text-xs font-semibold text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
                Pregătire Examen ANCOM • Clasa III & IV
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Ghidul Tău pentru Licența de Radioamator
              </h1>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Parcurge modulele teoretice sau testează-ți cunoștințele prin simulări de chestionare optimizate conform normelor ANCOM.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0">
              <Link 
                href="/pregatire/simulare"
                className="bg-purple-700 hover:bg-purple-800 text-white font-semibold text-sm px-6 py-3.5 rounded-2xl transition flex items-center justify-center gap-2 shadow-md hover:shadow-purple-200"
              >
                <Radio size={18} /> Începe Simulare Examen
              </Link>
            </div>
          </div>
        </section>

        {/* BARA DE NAVIGARE RAPIDĂ */}
        <nav className="flex overflow-x-auto p-1.5 bg-slate-200/70 rounded-2xl text-xs font-semibold gap-1 no-scrollbar">
          {[
            { id: "overview", label: "Prezentare Generală", icon: BookOpen },
            { id: "quiz", label: "Chestionare Grilă", icon: HelpCircle },
            { id: "guide", label: "Ghid Înscriere ANCOM", icon: Award },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl whitespace-nowrap transition ${
                  activeTab === tab.id
                    ? "bg-white text-purple-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* SECTIUNEA PRINCIPALĂ - MODULE DE ÎNVĂȚARE */}
        {activeTab === "overview" && (
          <section className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-lg font-bold text-slate-900">Module de Studiu</h2>
              <span className="text-xs text-slate-500">Alege un modul pentru a începe</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {modules.map((mod) => {
                const Icon = mod.icon;
                return (
                  <div 
                    key={mod.id} 
                    className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:border-purple-300 hover:shadow-md transition flex flex-col justify-between space-y-4 group"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">
                          <Icon size={20} />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md">
                          {mod.badge}
                        </span>
                      </div>
                      
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-purple-700 transition">
                        {mod.title}
                      </h3>
                      
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {mod.desc}
                      </p>
                    </div>

                    <Link 
                      href={mod.href}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-700 hover:text-purple-900 pt-2 border-t border-slate-100"
                    >
                      Aprofundează materia <ArrowRight size={14} />
                    </Link>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* TAB SIMULATOR / CHESTIONARE */}
        {activeTab === "quiz" && (
          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900">Teste și Simulări de Examen</h2>
            <p className="text-xs text-slate-600 leading-relaxed max-w-xl">
              Banca de întrebări conține grile oficiale ANCOM. Poți alege să parcurgi grilele pe domenii de studiu sau să faci o simulare cronometrată în condiții identice cu examenul real.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link 
                href="/pregatire/simulare" 
                className="bg-purple-700 text-white font-semibold text-xs px-4 py-2.5 rounded-xl hover:bg-purple-800 transition"
              >
                Simulare Examen Complet (45 min)
              </Link>
              <Link 
                href="/pregatire/grile-pe-capitole" 
                className="bg-slate-100 text-slate-700 font-semibold text-xs px-4 py-2.5 rounded-xl hover:bg-slate-200 transition"
              >
                Exersează pe Capitole
              </Link>
            </div>
          </section>
        )}

        {/* TAB GHID ÎNSCRIERE ANCOM */}
        {activeTab === "guide" && (
          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900">Cum te înscrii la examenul ANCOM?</h2>
            <ol className="list-decimal list-inside text-xs text-slate-600 space-y-2 leading-relaxed">
              <li>Verifică sesiunile de examen disponibile pe site-ul oficial ANCOM.</li>
              <li>Depune cererea de înscriere online sau la sediul direcției regionale ANCOM.</li>
              <li>Așează-te pe învățat parcurgând modulele noastre dedicate.</li>
            </ol>
            <div className="pt-2">
              <Link 
                href="/pregatire/ghid-ancom" 
                className="inline-flex items-center gap-1 text-xs font-semibold text-purple-700 hover:underline"
              >
                Vezi ghidul detaliat de înscriere <ArrowRight size={14} />
              </Link>
            </div>
          </section>
        )}

      </main>

      <Footer />
    </div>
  );
}