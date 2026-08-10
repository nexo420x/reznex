import { createClient } from "@supabase/supabase-js";
import { CheckCircle2, XCircle, ShieldCheck } from "lucide-react";
import Link from "next/link";

// Instanțiem un client cu cheia de serviciu/anon strict pentru citiri Server Component
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabaseServer = createClient(supabaseUrl, supabaseKey);

interface Props {
  params: Promise<{ id: string }> | { id: string };
}

export default async function VerifyPage({ params }: Props) {
  // Rezolvăm params indiferent dacă este Promise (Next.js mai nou) sau obiect simplu
  const resolvedParams = await params;
  const rawId = resolvedParams?.id || "";

  // Curățăm ID-ul primit din URL
  const cleanId = decodeURIComponent(rawId).trim();

  // 1. Căutăm utilizatorul fără a arunca excepții cu .maybeSingle()
  const { data: user, error: userError } = await supabaseServer
    .from("profiles")
    .select("id, full_name, role")
    .eq("id", cleanId)
    .maybeSingle();

  // 2. Numărăm proiectele legate de utilizator
  const { count: projectsCount } = await supabaseServer
    .from("projects")
    .select("id", { count: "exact", head: true })
    .eq("user_id", cleanId);

  const isValid = !!user && !userError;

  // Formatăm Hash-ul vizual
  const hashString = cleanId.replace(/-/g, "").toUpperCase();
  const displayHash = hashString.length >= 8 
    ? `RZX-${hashString.slice(0, 4)}-${hashString.slice(-4)}` 
    : "INVALID";

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-4">
      <div className="max-w-lg w-full bg-zinc-900/90 border border-zinc-800 rounded-3xl p-8 shadow-2xl backdrop-blur-sm">
        
        {/* Antet Verificare */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="p-4 bg-zinc-800/80 rounded-2xl border border-zinc-700/50 mb-4 shadow-inner">
            <ShieldCheck className="w-10 h-10 text-[#c8f044]" />
          </div>
          <h1 className="text-xl font-black uppercase tracking-wider text-white">
            Registru Oficial Reznex
          </h1>
          <p className="text-xs text-zinc-400 mt-1">Sistem Public de Verificare Documente</p>
        </div>

        {/* Casetă Rezultat */}
        {isValid ? (
          <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-2xl p-6 text-left space-y-4">
            <div className="flex items-center gap-3 text-emerald-400 font-bold border-b border-emerald-900/60 pb-3">
              <CheckCircle2 size={22} className="shrink-0" />
              <div>
                <p className="text-sm">Document Autentic & Validat</p>
                <p className="text-[10px] text-emerald-500/80 font-mono">HASH: {displayHash}</p>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-zinc-300 pt-1">
              <div className="flex justify-between py-1 border-b border-zinc-800/60">
                <span className="text-zinc-500">Titular Portofoliu:</span>
                <span className="font-bold text-white">{user.full_name || "Utilizator Reznex"}</span>
              </div>

              <div className="flex justify-between py-1 border-b border-zinc-800/60">
                <span className="text-zinc-500">Specializare / Rol:</span>
                <span className="font-semibold text-zinc-200">{user.role || "Inginer / Maker"}</span>
              </div>

              <div className="flex justify-between py-1 border-b border-zinc-800/60">
                <span className="text-zinc-500">Proiecte Înregistrate:</span>
                <span className="font-bold text-[#c8f044]">{projectsCount || 0} Proiecte</span>
              </div>

              <div className="flex justify-between py-1">
                <span className="text-zinc-500">Emitent:</span>
                <span className="font-semibold text-zinc-300">Reznex Network SRL</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-red-950/30 border border-red-500/40 rounded-2xl p-6 text-left space-y-3">
            <div className="flex items-center gap-3 text-red-400 font-bold">
              <XCircle size={22} className="shrink-0" />
              <p className="text-sm">Document Negăsit sau Nevalidat</p>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              ID-ul interogat (<code className="text-zinc-200 font-mono">{cleanId || "LIPSĂ"}</code>) nu corespunde niciunui portofoliu activ din baza de date Reznex.
            </p>
          </div>
        )}

        {/* Footer Subsol */}
        <div className="mt-8 pt-6 border-t border-zinc-800 text-center space-y-2">
          <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">
            REZNEX HARDWARE & ENGINEERING NETWORK
          </p>
          <Link href="/" className="inline-block text-xs text-zinc-400 hover:text-white transition-colors">
            ← Înapoi la platformă
          </Link>
        </div>

      </div>
    </div>
  );
}