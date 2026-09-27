"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  CheckCircle2,
  Search,
  Loader2,
  User,
  Briefcase,
  FolderGit2,
  Key,
  ExternalLink,
  ShieldAlert,
} from "lucide-react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/lib/supabase";
import { useLocale } from "@/context/LocaleContext";

interface VerifiedUser {
  id: string;
  username: string | null;
  role: string | null;
  email: string | null;
  displayHash: string;
  projectsCount: number;
}

export default function VerifyHashPage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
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

    const rawInput = hashInput.trim().toUpperCase();
    const cleanSearch = rawInput.replace(/^RZX-/, "").replace(/-/g, "");

    try {
      const { data: profiles, error } = await supabase
        .from("public_profiles")
        .select("id, username, community_role").eq("is_private", false);

      if (error) throw error;

      if (profiles) {
        const match = profiles.find((p) => {
          const cleanId = p.id.replace(/-/g, "").toUpperCase();

          if (
            p.id.toLowerCase() === rawInput.toLowerCase() ||
            cleanId === cleanSearch
          ) {
            return true;
          }

          const start4 = cleanId.slice(0, 4);
          const end4 = cleanId.slice(-4);
          const shortHash = `${start4}${end4}`;

          return shortHash === cleanSearch || cleanId.includes(cleanSearch);
        });

        if (match) {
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
            username: match.username?.trim() || null,
            role: match.community_role?.trim() || null,
            email: null,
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

  // Helper curat pentru nume (previne ghilimele sau texte fallback rătăcite)
  const getDisplayName = (user: VerifiedUser) => {
    if (user.username) return user.username;
    if (user.email) return user.email.split("@")[0];
    return tr("Utilizator Reznex", "Reznex member");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-[#c8f044] selection:text-black flex flex-col justify-between">
      <Navbar />

      <main className="pt-36 pb-24 px-4 sm:px-6 max-w-2xl mx-auto w-full relative z-10 flex-1 flex flex-col justify-center">
        {/* HEADER / HERO */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#c8f044]/20 border border-[#c8f044]/50 text-slate-900 text-[11px] font-mono font-bold uppercase tracking-widest mb-4 shadow-sm">
            <ShieldCheck size={14} className="text-slate-900" />
            <span>{tr("Registru Public de Autenticitate", "Public authenticity registry")}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-wider text-slate-900 mb-2">
            {tr("Verificare Portofoliu", "Portfolio verification")}
          </h1>

          <p className="text-xs sm:text-sm text-slate-500 font-medium max-w-md leading-relaxed">
            {tr("Validează integritatea documentelor și a fișelor tehnice emise prin rețeaua Reznex.", "Verify the authenticity of documents and technical records issued through the Reznex network.")}
          </p>
        </div>

        {/* SEARCH FORM */}
        <form onSubmit={handleVerify} className="mb-8">
          <div className="bg-white border border-slate-200 focus-within:border-slate-900 p-2 rounded-2xl shadow-xl transition-all duration-300 flex items-center gap-2">
            <div className="pl-3 text-slate-400">
              <Key size={18} />
            </div>

            <input
              type="text"
              placeholder={tr("Ex: RZX-C542-D8F7 sau ID Canonic", "e.g. RZX-C542-D8F7 or canonical ID")}
              value={hashInput}
              onChange={(e) => setHashInput(e.target.value)}
              className="w-full bg-transparent px-2 py-3 text-xs sm:text-sm font-mono font-bold uppercase text-slate-900 placeholder:text-slate-400 outline-none"
            />

            <button
              type="submit"
              disabled={loading || !hashInput.trim()}
              className="px-6 py-3.5 rounded-xl bg-[#c8f044] hover:bg-[#b8e232] text-slate-950 font-black text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-md disabled:opacity-40 cursor-pointer shrink-0"
            >
              {loading ? (
                <Loader2 size={16} className="animate-spin text-slate-950" />
              ) : (
                <>
                  <Search size={16} />
                  <span className="hidden sm:inline">{tr("Caută", "Search")}</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-between px-2 mt-2 text-[11px] text-slate-400 font-mono">
            <span>{tr("FORMAT ACCEPTAT: SHORT CODE (RZX-XXXX-XXXX) SAU UUID CANONIC", "ACCEPTED FORMAT: SHORT CODE (RZX-XXXX-XXXX) OR CANONICAL UUID")}</span>
          </div>
        </form>

        {/* REZULTATE */}
        <AnimatePresence mode="wait">
          {searched && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              {foundUser ? (
                /* CARD VALIDAT PREMIUM (FUNDAL LUMINOS) */
                <div className="relative overflow-hidden bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xl">
                  {/* Dunga de accent Reznex (Negru/Verde) */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-slate-900 flex">
                    <div className="w-16 h-full bg-[#c8f044]" />
                  </div>

                  {/* Header Card */}
                  <div className="flex items-start justify-between pb-6 border-b border-slate-100 mt-1">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-600">
                        <CheckCircle2 size={24} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-black uppercase tracking-wider text-emerald-700">
                            {tr("Document Autentic & Validat", "Authentic & verified document")}
                          </span>
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        </div>
                        <h3 className="text-base sm:text-lg font-mono font-bold text-slate-900 tracking-wide mt-0.5">
                          {foundUser.displayHash}
                        </h3>
                      </div>
                    </div>

                    <span className="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-[10px] font-mono font-bold text-slate-600 uppercase tracking-wider">
                      VERIFIED RECORD
                    </span>
                  </div>

                  {/* Grid Detalii */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 py-6 border-b border-slate-100">
                    {/* Titular */}
                    <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex items-center gap-3.5">
                      <div className="p-2.5 bg-white border border-slate-200/60 rounded-xl text-slate-600 shadow-sm">
                        <User size={18} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          {tr("Titular Portofoliu", "Portfolio owner")}
                        </p>
                        <p className="text-sm font-bold text-slate-900 truncate mt-0.5">
                          {getDisplayName(foundUser)}
                        </p>
                      </div>
                    </div>

                    {/* Rol */}
                    <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex items-center gap-3.5">
                      <div className="p-2.5 bg-white border border-slate-200/60 rounded-xl text-slate-600 shadow-sm">
                        <Briefcase size={18} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          {tr("Specializare / Rol", "Specialty / Role")}
                        </p>
                        <p className="text-sm font-semibold text-slate-800 truncate mt-0.5">
                          {foundUser.role || tr("Inginer / Maker", "Engineer / Maker")}
                        </p>
                      </div>
                    </div>

                    {/* Proiecte */}
                    <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex items-center gap-3.5">
                      <div className="p-2.5 bg-white border border-slate-200/60 rounded-xl text-slate-600 shadow-sm">
                        <FolderGit2 size={18} />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          {tr("Proiecte Înregistrate", "Published projects")}
                        </p>
                        <p className="text-sm font-bold text-slate-900 mt-0.5">
                          {foundUser.projectsCount}{" "}
                          {foundUser.projectsCount === 1 ? tr("Proiect", "project") : tr("Proiecte", "projects")}
                        </p>
                      </div>
                    </div>

                    {/* UUID Canonic */}
                    <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex items-center gap-3.5">
                      <div className="p-2.5 bg-white border border-slate-200/60 rounded-xl text-slate-600 shadow-sm">
                        <Key size={18} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          {tr("ID Registru Canonic", "Canonical registry ID")}
                        </p>
                        <p className="text-[11px] font-mono text-slate-700 truncate mt-0.5">
                          {foundUser.id}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Acțiune / Footer Card */}
                  <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-[11px] text-slate-500 font-mono">
                      {tr("Status Registru:", "Registry status:")} <span className="text-emerald-700 font-bold">{tr("ACTIV & CERTIFICAT", "ACTIVE & VERIFIED")}</span>
                    </p>

                    <Link
                      href={`/verify/${foundUser.id}`}
                      className="w-full sm:w-auto px-5 py-3 rounded-xl bg-slate-900 hover:bg-black text-white font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all shadow-md group"
                    >
                      <span>{tr("Deschide Pagina Oficială", "Open official record")}</span>
                      <ExternalLink size={14} className="group-hover:translate-x-0.5 transition-transform text-[#c8f044]" />
                    </Link>
                  </div>
                </div>
              ) : (
                /* CARD NEGĂSIT */
                <div className="bg-white border border-rose-200 rounded-3xl p-6 sm:p-8 text-center space-y-3 shadow-lg">
                  <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-100 text-rose-600 flex items-center justify-center mx-auto">
                    <ShieldAlert size={24} />
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-900 uppercase tracking-wider">
                      {tr("Identificator Nevalid sau Inexistent", "Invalid or unknown identifier")}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed max-w-md mx-auto mt-1.5">
                      {tr("Codul introdus nu corespunde niciunui record înregistrat în baza de date Reznex. Verifică dacă ai copiat corect codul RZX sau UUID-ul de pe document.", "The code you entered doesn’t match a record in the Reznex database. Check that you copied the RZX code or UUID from the document correctly.")}
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
