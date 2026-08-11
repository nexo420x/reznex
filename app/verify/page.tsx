"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Search,
  Loader2,
  ArrowRight,
  User,
} from "lucide-react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/lib/supabase";

interface VerifiedUser {
  id: string;
  username: string | null;
  role: string | null;
  email: string | null;
  displayHash: string;
  projectsCount: number;
}

export default function VerifyHashPage() {
  const [hashInput, setHashInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [foundUser, setFoundUser] = useState<VerifiedUser | null>(null);

  const handleVerify = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!hashInput.trim()) return;

    setLoading(true);
    setSearched(true);
    setFoundUser(null);

    // Curățăm inputul (scoatem RZX-, spații și cratime)
    const rawInput = hashInput.trim().toUpperCase();
    const cleanSearch = rawInput.replace(/^RZX-/, "").replace(/-/g, "");

    try {
      // 1. Extragere profiluri din Supabase
      const { data: profiles, error } = await supabase
        .from("profiles")
        .select("id, username, role, email");

      if (error) throw error;

      if (profiles) {
        // Căutăm potrivirea pe baza ID-ului sau a hash-ului derivat (RZX-START4-END4)
        const match = profiles.find((p) => {
          const cleanId = p.id.replace(/-/g, "").toUpperCase();

          // Dacă s-a introdus un ID complet
          if (p.id.toLowerCase() === rawInput.toLowerCase() || cleanId === cleanSearch) {
            return true;
          }

          // Dacă s-a introdus hash-ul de 8 caractere (ex: C542D8F7 sau C542-D8F7)
          const start4 = cleanId.slice(0, 4);
          const end4 = cleanId.slice(-4);
          const shortHash = `${start4}${end4}`;

          return shortHash === cleanSearch || cleanId.includes(cleanSearch);
        });

        if (match) {
          // 2. Numărăm proiectele asociate utilizatorului
          const { count } = await supabase
            .from("projects")
            .select("id", { count: "exact", head: true })
            .eq("user_id", match.id);

          const cleanHash = match.id.replace(/-/g, "").toUpperCase();
          const displayHash =
            cleanHash.length >= 8
              ? `RZX-${cleanHash.slice(0, 4)}-${cleanHash.slice(-4)}`
              : "INVALID";

          setFoundUser({
            id: match.id,
            username: match.username,
            role: match.role,
            email: match.email,
            displayHash,
            projectsCount: count || 0,
          });
        }
      }
    } catch (err) {
      console.error("Eroare la verificare hash:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-[#c8f044] selection:text-black flex flex-col justify-between">
      <Navbar />

      <main className="pt-32 pb-20 px-4 sm:px-6 max-w-xl mx-auto w-full relative z-10">
        {/* ANTET */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="p-4 bg-[#c8f044]/20 rounded-2xl border border-[#c8f044]/40 mb-4 shadow-sm">
            <ShieldCheck className="w-10 h-10 text-slate-900" />
          </div>
          <h1 className="text-2xl font-black uppercase tracking-wider text-slate-900">
            Registru Public Reznex
          </h1>
          <p className="text-xs text-slate-500 font-semibold mt-1">
            Căutare și Validare Hash PDF Portofoliu
          </p>
        </div>

        {/* CASETĂ CĂUTARE */}
        <form onSubmit={handleVerify} className="mb-8">
          <div className="bg-white border border-slate-200 p-2 rounded-2xl shadow-lg flex items-center gap-2">
            <input
              type="text"
              placeholder="Ex: RZX-A1B2-C3D4 sau ID Registru"
              value={hashInput}
              onChange={(e) => setHashInput(e.target.value)}
              className="w-full bg-transparent px-4 py-3 text-xs sm:text-sm font-mono font-bold uppercase text-slate-900 placeholder:text-slate-400 outline-none"
            />
            <button
              type="submit"
              disabled={loading || !hashInput.trim()}
              className="px-6 py-3 rounded-xl bg-[#c8f044] hover:bg-[#b8e232] text-slate-950 font-black text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-md disabled:opacity-50 cursor-pointer shrink-0"
            >
              {loading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <>
                  <Search size={16} />
                  <span>Caută</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* REZULTAT */}
        {searched && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {foundUser ? (
              <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-6 text-left space-y-4 shadow-sm">
                <div className="flex items-center gap-3 text-emerald-800 font-bold border-b border-emerald-200/80 pb-3">
                  <CheckCircle2 size={22} className="shrink-0 text-emerald-600" />
                  <div>
                    <p className="text-sm font-black">Document Autentic & Validat</p>
                    <p className="text-[11px] text-emerald-700 font-mono tracking-wide">
                      HASH: {foundUser.displayHash}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 text-xs text-slate-700 pt-1">
                  <div className="flex justify-between py-1.5 border-b border-emerald-100">
                    <span className="text-slate-500">Titular Portofoliu:</span>
                    <span className="font-bold text-slate-900">
                      {foundUser.username || foundUser.email || "Utilizator Reznex"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1.5 border-b border-emerald-100">
                    <span className="text-slate-500">Specializare / Rol:</span>
                    <span className="font-semibold text-slate-800">
                      {foundUser.role || "Inginer / Maker"}
                    </span>
                  </div>

                  <div className="flex justify-between py-1.5 border-b border-emerald-100">
                    <span className="text-slate-500">Proiecte Înregistrate:</span>
                    <span className="font-bold text-slate-900">
                      {foundUser.projectsCount} Proiecte
                    </span>
                  </div>

                  <div className="flex justify-between py-1.5">
                    <span className="text-slate-500">Status Registru:</span>
                    <span className="font-semibold text-emerald-700">Activ & Certificat</span>
                  </div>
                </div>

                <div className="pt-3">
                  <Link
                    href={`/verify/${foundUser.id}`}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-black text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-sm"
                  >
                    <span>Deschide Pagina Oficială a Documentului</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="bg-rose-50/80 border border-rose-200 rounded-2xl p-6 text-left space-y-2">
                <div className="flex items-center gap-3 text-rose-800 font-bold">
                  <XCircle size={22} className="shrink-0 text-rose-600" />
                  <p className="text-sm font-black">Hash Nevalid sau Negăsit</p>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Codul introdus nu a putut fi asociat niciunui cont înregistrat în registrul Reznex.
                </p>
              </div>
            )}
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
}