import { createClient } from "@supabase/supabase-js";
import { CheckCircle2, XCircle, ShieldCheck, ArrowLeft } from "lucide-react";
import Link from "next/link";

// Forțăm Next.js să nu salveze în cache interogările pe această pagină
export const dynamic = "force-dynamic";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabaseServer = createClient(supabaseUrl, supabaseKey);

interface Props {
  params: Promise<{ id: string }> | { id: string };
}

export default async function VerifyPage({ params }: Props) {
  const resolvedParams = await params;
  const rawId = resolvedParams?.id || "";
  const cleanId = decodeURIComponent(rawId).trim();

  // 1. Preluare profil din Supabase
  const { data: user, error: userError } = await supabaseServer
    .from("profiles")
    .select("id, full_name, role")
    .eq("id", cleanId)
    .maybeSingle();

  // 2. Numarare proiecte
  const { count: projectsCount } = await supabaseServer
    .from("projects")
    .select("id", { count: "exact", head: true })
    .eq("user_id", cleanId);

  const isValid = !!user && !userError;

  const cleanHash = cleanId.replace(/-/g, "").toUpperCase();
  const displayHash = cleanHash.length >= 8 
    ? `RZX-${cleanHash.slice(0, 4)}-${cleanHash.slice(-4)}` 
    : "INVALID";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col items-center justify-center p-4 selection:bg-[#c8f044] selection:text-black">
      <div className="max-w-lg w-full bg-white border border-slate-200/80 rounded-3xl p-8 shadow-xl shadow-slate-200/50">
        
        {/* Antet */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="p-4 bg-[#c8f044]/20 rounded-2xl border border-[#c8f044]/40 mb-4 shadow-sm">
            <ShieldCheck className="w-10 h-10 text-slate-900" />
          </div>
          <h1 className="text-xl font-black uppercase tracking-wider text-slate-900">
            Registru Oficial Reznex
          </h1>
          <p className="text-xs text-slate-500 font-medium mt-1">Sistem Public de Verificare Documente</p>
        </div>

        {/* Casetă Rezultat */}
        {isValid ? (
          <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-6 text-left space-y-4">
            <div className="flex items-center gap-3 text-emerald-800 font-bold border-b border-emerald-200/80 pb-3">
              <CheckCircle2 size={22} className="shrink-0 text-emerald-600" />
              <div>
                <p className="text-sm font-black">Document Autentic & Validat</p>
                <p className="text-[11px] text-emerald-700 font-mono tracking-wide">HASH: {displayHash}</p>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-slate-700 pt-1">
              <div className="flex justify-between py-1.5 border-b border-emerald-100">
                <span className="text-slate-500">Titular Portofoliu:</span>
                <span className="font-bold text-slate-900">{user.full_name || "Utilizator Reznex"}</span>
              </div>

              <div className="flex justify-between py-1.5 border-b border-emerald-100">
                <span className="text-slate-500">Specializare / Rol:</span>
                <span className="font-semibold text-slate-800">{user.role || "Inginer / Maker"}</span>
              </div>

              <div className="flex justify-between py-1.5 border-b border-emerald-100">
                <span className="text-slate-500">Proiecte Înregistrate:</span>
                <span className="font-bold text-slate-900">{projectsCount || 0} Proiecte</span>
              </div>

              <div className="flex justify-between py-1.5">
                <span className="text-slate-500">Emitent:</span>
                <span className="font-semibold text-slate-800">Reznex Network SRL</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-rose-50/70 border border-rose-200 rounded-2xl p-6 text-left space-y-3">
            <div className="flex items-center gap-3 text-rose-800 font-bold">
              <XCircle size={22} className="shrink-0 text-rose-600" />
              <p className="text-sm font-black">Document Negăsit sau Nevalidat</p>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              ID-ul interogat (<code className="text-slate-900 font-mono bg-rose-100/60 px-1.5 py-0.5 rounded border border-rose-200">{cleanId}</code>) nu a returnat date din Supabase.
            </p>
            {userError && (
              <p className="text-[10px] text-rose-700 font-mono bg-rose-100 p-2 rounded">
                Eroare Supabase: {userError.message}
              </p>
            )}
          </div>
        )}

        {/* Buton Înapoi */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col items-center gap-4">
          <Link 
            href="/" 
            className="w-full py-3 px-6 rounded-2xl bg-[#c8f044] hover:bg-[#b8e232] text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md shadow-[#c8f044]/30 hover:scale-[1.02] active:scale-[0.98]"
          >
            <ArrowLeft size={16} strokeWidth={2.5} />
            <span>Înapoi la Reznex</span>
          </Link>

          <p className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">
            REZNEX HARDWARE & ENGINEERING NETWORK
          </p>
        </div>

      </div>
    </div>
  );
}