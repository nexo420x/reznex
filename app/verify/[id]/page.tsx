import { createClient } from "@supabase/supabase-js";
import {
  CheckCircle2,
  User,
  Briefcase,
  FolderGit2,
  Key,
  ShieldAlert,
  Building2,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { cookies } from "next/headers";

export const dynamic = "force-dynamic";

// Instanțiere client de server
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabaseServer = createClient(supabaseUrl, supabaseKey);

interface Props {
  params: Promise<{ id: string }> | { id: string };
}

export default async function VerifyPage({ params }: Props) {
  const locale = (await cookies()).get("NEXT_LOCALE")?.value === "en" ? "en" : "ro";
  const isEnglish = locale === "en";
  const tr = (ro: string, en: string) => isEnglish ? en : ro;
  const resolvedParams = await params;
  const rawId = resolvedParams?.id || "";
  const cleanId = decodeURIComponent(rawId).trim();

  // 1. Interogare date profil
  const { data: user, error: userError } = await supabaseServer
    .from("public_profiles")
    .select("id, username, community_role").eq("is_private", false)
    .eq("id", cleanId)
    .maybeSingle();

  // 2. Numărare proiecte
  const { count: projectsCount } = await supabaseServer
    .from("projects")
    .select("id", { count: "exact", head: true })
    .eq("user_id", cleanId);

  const isValid = !!user && !userError;

  const cleanHash = cleanId.replace(/-/g, "").toUpperCase();
  const displayHash =
    cleanHash.length >= 8
      ? `RZX-${cleanHash.slice(0, 4)}-${cleanHash.slice(-4)}`
      : "INVALID";

  const getDisplayName = () => {
    if (!user) return "";
    if (user.username) return user.username.trim();
    return tr("Utilizator Reznex", "Reznex member");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-[#c8f044] selection:text-black flex flex-col justify-between">
      <Navbar />

      <main className="pt-32 pb-20 px-4 sm:px-6 max-w-xl mx-auto w-full flex-1 flex flex-col justify-center">
        {/* TITLU MATUR SI CURAT */}
        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            {tr("Verificare Certificat", "Certificate verification")}
          </h1>
          <p className="text-xs text-slate-500 font-medium mt-1">
            {tr("Validarea autenticității în registrul tehnic Reznex", "Verify this record against the Reznex technical registry")}
          </p>
        </div>

        {/* CARD CERTIFICAT PREMIUM - CULORI DESCHISE */}
        {isValid ? (
          <div className="relative overflow-hidden bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xl shadow-slate-200/50">
            {/* Accent Reznex Sus */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-slate-200 flex">
              <div className="w-20 h-full bg-[#c8f044]" />
            </div>

            {/* Header Certificat */}
            <div className="flex items-start justify-between pb-6 border-b border-slate-100 mt-1">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-emerald-50 border border-emerald-200/80 rounded-2xl text-emerald-600">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-black uppercase tracking-wider text-emerald-700">
                      {tr("Document Autentic & Validat", "Authentic & verified document")}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  </div>
                  <h2 className="text-base sm:text-lg font-mono font-bold text-slate-900 tracking-wide mt-0.5">
                    {displayHash}
                  </h2>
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
                    {getDisplayName()}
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
                    {user.community_role || tr("Inginer / Maker", "Engineer / Maker")}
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
                    {projectsCount || 0}{" "}
                    {projectsCount === 1 ? tr("Proiect", "project") : tr("Proiecte", "projects")}
                  </p>
                </div>
              </div>

              {/* Emitent */}
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex items-center gap-3.5">
                <div className="p-2.5 bg-white border border-slate-200/60 rounded-xl text-slate-600 shadow-sm">
                  <Building2 size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {tr("Sistem Emitent", "Issuing system")}
                  </p>
                  <p className="text-sm font-semibold text-slate-900 truncate mt-0.5">
                    Reznex Network
                  </p>
                </div>
              </div>
            </div>

            {/* Subsol Card / UUID */}
            <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-slate-500 font-mono text-[11px]">
              <div className="flex items-center gap-1.5 min-w-0 w-full sm:w-auto">
                <Key size={14} className="shrink-0 text-slate-400" />
                <span className="truncate">UUID: {user.id}</span>
              </div>
              <span className="text-emerald-700 font-bold shrink-0">
                {tr("STATUS: ACTIV", "STATUS: ACTIVE")}
              </span>
            </div>
          </div>
        ) : (
          /* CARD NEGĂSIT */
          <div className="bg-white border border-rose-200 rounded-3xl p-6 sm:p-8 text-center space-y-3 shadow-lg">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <ShieldAlert size={24} />
            </div>

            <div>
              <h2 className="text-base font-bold text-slate-900 uppercase tracking-wider">
                {tr("Document Negăsit sau Nevalidat", "Record not found or invalid")}
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed max-w-md mx-auto mt-2">
                {tr("ID-ul interogat (", "The requested ID (")}
                <code className="text-slate-900 font-mono bg-rose-50 px-1.5 py-0.5 rounded border border-rose-200 font-semibold">
                  {cleanId}
                </code>
                ) {tr("nu a putut fi identificat în registrul de certitudini Reznex.", "could not be found in the Reznex verification registry.")}
              </p>
            </div>
          </div>
        )}

        {/* NAVEGARE ÎNAPOI */}
        <div className="mt-8 text-center">
          <Link
            href="/verify"
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 transition-colors py-2 px-4 rounded-xl hover:bg-slate-200/50"
          >
            <ArrowLeft size={14} />
            <span>{tr("Înapoi la registrul de căutare", "Back to the verification registry")}</span>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
