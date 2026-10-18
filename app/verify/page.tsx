"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, MotionConfig, type Variants } from "framer-motion";
import { Check, Copy, Search, Loader2, User, Briefcase, FolderGit2, Key, ArrowRight, ShieldAlert, ShieldCheck, WifiOff } from "lucide-react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/lib/supabase";
import { useLocale } from "@/context/LocaleContext";

interface VerifiedUser {
  id: string;
  username: string | null;
  role: string | null;
  displayHash: string;
  projectsCount: number;
}

type Status = "idle" | "found" | "notfound" | "invalid" | "ambiguous" | "error";

/* Tokens: pagină #fbfbfd, suprafețe #f5f5f7, galben doar pentru acțiunea principală. */
const APPLE_EASE: [number, number, number, number] = [0.28, 0.11, 0.32, 1];
const EASE = "ease-[cubic-bezier(0.28,0.11,0.32,1)]";
const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950";
const PRESS = `transition-[transform,background-color,box-shadow,color] duration-200 ${EASE} active:scale-[0.97] active:duration-75`;
const PRIMARY_BTN = `inline-flex items-center justify-center gap-2 rounded-full bg-[#facc15] font-medium tracking-[-0.01em] text-zinc-950 [@media(hover:hover)]:hover:bg-[#eab308] disabled:cursor-not-allowed disabled:opacity-40 ${PRESS} ${FOCUS}`;

const heroContainer: Variants = { hidden: {}, visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } } };
const heroItem: Variants = { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: APPLE_EASE } } };

/* Normalizează ce introduce utilizatorul: scoate RZX-, cratime și spații, trece în majuscule. */
function normalizeInput(raw: string) {
  return raw.trim().toUpperCase().replace(/^RZX-?/, "").replace(/[\s-]/g, "");
}

export default function VerifyHashPage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => (locale === "en" ? en : ro);
  const [hashInput, setHashInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [foundUser, setFoundUser] = useState<VerifiedUser | null>(null);
  const [copied, setCopied] = useState(false);
  const requestId = useRef(0);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleVerify = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!hashInput.trim()) return;

    const clean = normalizeInput(hashInput);
    const isShort = /^[0-9A-F]{8}$/.test(clean);
    const isFull = /^[0-9A-F]{32}$/.test(clean);

    setFoundUser(null);

    /* Acceptăm doar cod scurt complet (8 caractere) sau UUID complet (32). Fără potriviri parțiale. */
    if (!isShort && !isFull) {
      setStatus("invalid");
      return;
    }

    const current = ++requestId.current;
    setLoading(true);
    setStatus("idle");

    try {
      const { data: profiles, error } = await supabase
        .from("public_profiles")
        .select("id, username, community_role")
        .eq("is_private", false);

      if (error) throw error;
      if (current !== requestId.current) return;

      const matches = (profiles || []).filter((p) => {
        const cleanId = p.id.replace(/-/g, "").toUpperCase();
        if (isFull) return cleanId === clean;
        return `${cleanId.slice(0, 4)}${cleanId.slice(-4)}` === clean;
      });

      if (matches.length === 0) {
        setStatus("notfound");
      } else if (matches.length > 1) {
        // Codul scurt are doar 8 caractere: dacă două înregistrări îl împart, cerem UUID-ul complet
        setStatus("ambiguous");
      } else {
        const match = matches[0];
        const { count } = await supabase
          .from("projects")
          .select("id", { count: "exact", head: true })
          .eq("user_id", match.id);

        if (current !== requestId.current) return;

        const cleanHash = match.id.replace(/-/g, "").toUpperCase();
        setFoundUser({
          id: match.id,
          username: match.username?.trim() || null,
          role: match.community_role?.trim() || null,
          displayHash: cleanHash.length >= 8 ? `RZX-${cleanHash.slice(0, 4)}-${cleanHash.slice(-4)}` : "INVALID",
          projectsCount: count || 0,
        });
        setStatus("found");
      }
    } catch (err) {
      console.error("Eroare la verificare hash:", err);
      if (current === requestId.current) setStatus("error");
    } finally {
      if (current === requestId.current) setLoading(false);
    }
  };

  const copyId = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard indisponibil: ID-ul rămâne selectabil */
    }
  };

  const getDisplayName = (user: VerifiedUser) => user.username || tr("Utilizator Reznex", "Reznex member");

  const messages: Record<Exclude<Status, "idle" | "found">, { Icon: typeof ShieldAlert; title: string; text: string }> = {
    notfound: {
      Icon: ShieldAlert,
      title: tr("Identificator nevalid sau inexistent", "Invalid or unknown identifier"),
      text: tr(
        "Codul introdus nu corespunde niciunui record înregistrat în baza de date Reznex. Verifică dacă ai copiat corect codul RZX sau UUID-ul de pe document.",
        "The code you entered doesn’t match a record in the Reznex database. Check that you copied the RZX code or UUID from the document correctly."
      ),
    },
    invalid: {
      Icon: ShieldAlert,
      title: tr("Format necunoscut", "Unrecognized format"),
      text: tr(
        "Introdu codul scurt complet (RZX-XXXX-XXXX) sau UUID-ul canonic de pe document. Nu acceptăm părți din cod.",
        "Enter the full short code (RZX-XXXX-XXXX) or the canonical UUID from the document. Partial codes aren’t accepted."
      ),
    },
    ambiguous: {
      Icon: ShieldAlert,
      title: tr("Codul scurt nu este suficient", "The short code isn’t enough"),
      text: tr(
        "Acest cod scurt corespunde mai multor înregistrări. Introdu UUID-ul canonic complet de pe document pentru o verificare exactă.",
        "This short code matches more than one record. Enter the full canonical UUID from the document for an exact check."
      ),
    },
    error: {
      Icon: WifiOff,
      title: tr("Nu am putut contacta registrul", "Couldn’t reach the registry"),
      text: tr(
        "A apărut o problemă de conexiune. Documentul nu a fost invalidat; încearcă din nou în câteva momente.",
        "There was a connection problem. Your document wasn’t marked invalid; please try again in a moment."
      ),
    },
  };

  const details = foundUser
    ? [
        { Icon: User, label: tr("Titular portofoliu", "Portfolio owner"), value: getDisplayName(foundUser) },
        { Icon: Briefcase, label: tr("Specializare / rol", "Specialty / role"), value: foundUser.role || tr("Inginer / Maker", "Engineer / Maker") },
        {
          Icon: FolderGit2,
          label: tr("Proiecte înregistrate", "Published projects"),
          value: `${foundUser.projectsCount} ${foundUser.projectsCount === 1 ? tr("proiect", "project") : tr("proiecte", "projects")}`,
        },
      ]
    : [];

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="flex min-h-screen flex-col justify-between bg-[#fbfbfd] dark:bg-[#09090b] text-zinc-950 dark:text-zinc-100 antialiased selection:bg-[#facc15] selection:text-black"
        style={{ fontFamily: "-apple-system, BlinkMacSystemFont, var(--font-sans), 'Segoe UI', system-ui, sans-serif" }}
      >
        <Navbar />

        <main className="relative z-10 mx-auto flex w-full max-w-[680px] flex-1 flex-col justify-center px-5 pb-24 pt-32 sm:px-8 sm:pt-44">
          {/* Hero */}
          <motion.div variants={heroContainer} initial="hidden" animate="visible" className="flex flex-col items-center text-center">
            <motion.p variants={heroItem} className="inline-flex items-center gap-1.5 text-[15px] font-semibold tracking-[-0.01em] text-zinc-500 dark:text-zinc-400">
              <ShieldCheck size={16} strokeWidth={2} aria-hidden="true" />
              {tr("Registru public de autenticitate", "Public authenticity registry")}
            </motion.p>

            <motion.h1 variants={heroItem} className="mt-3 [font-size:clamp(2.5rem,7vw,4.25rem)] font-semibold leading-[1.04] tracking-[-0.04em] [text-wrap:balance]">
              {tr("Verificare portofoliu", "Portfolio verification")}
            </motion.h1>

            <motion.p variants={heroItem} className="mt-5 max-w-[30rem] text-[17px] leading-[1.5] text-zinc-600 sm:text-[19px] [text-wrap:pretty] dark:text-zinc-400">
              {tr(
                "Validează integritatea documentelor și a fișelor tehnice emise prin rețeaua Reznex.",
                "Verify the authenticity of documents and technical records issued through the Reznex network."
              )}
            </motion.p>

            {/* Căutare */}
            <motion.form variants={heroItem} onSubmit={handleVerify} className="mt-10 w-full" noValidate>
              <label htmlFor="verify-input" className="sr-only">
                {tr("Cod de verificare", "Verification code")}
              </label>
              <div className="flex items-center gap-2 rounded-full bg-[#f5f5f7] dark:bg-[#18181b] dark:border dark:border-white/[0.08] p-1.5 pl-5 transition-[background-color,box-shadow] duration-200 focus-within:bg-white focus-within:ring-2 focus-within:ring-zinc-950">
                <Key size={18} strokeWidth={1.75} className="shrink-0 text-zinc-400" aria-hidden="true" />
                <input
                  id="verify-input"
                  type="text"
                  inputMode="text"
                  autoCapitalize="characters"
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                  placeholder={tr("RZX-C542-D8F7 sau UUID canonic", "RZX-C542-D8F7 or canonical UUID")}
                  value={hashInput}
                  onChange={(e) => {
                    setHashInput(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  className="min-w-0 flex-1 bg-transparent px-1 py-3 font-mono text-[16px] font-medium uppercase tracking-[0.02em] text-zinc-950 dark:text-white outline-none placeholder:font-sans placeholder:normal-case placeholder:tracking-normal placeholder:text-zinc-400 dark:placeholder:text-zinc-500"
                />
                <button type="submit" disabled={loading || !hashInput.trim()} className={`${PRIMARY_BTN} h-11 shrink-0 px-4 text-[15px] sm:px-6`} aria-label={tr("Caută", "Search")}>
                  {loading ? <Loader2 size={17} className="animate-spin" aria-hidden="true" /> : <Search size={17} strokeWidth={2} aria-hidden="true" />}
                  <span className="hidden sm:inline">{tr("Verifică", "Verify")}</span>
                </button>
              </div>

              <p className="mt-3 px-4 text-[13px] leading-[1.5] text-zinc-500 dark:text-zinc-400">
                {tr("Format acceptat: codul scurt ", "Accepted format: the short code ")}
                <span className="font-mono">RZX-XXXX-XXXX</span>
                {tr(" sau UUID-ul canonic de pe document.", " or the canonical UUID from the document.")}
              </p>
            </motion.form>
          </motion.div>

          {/* Rezultate */}
          <div role="status" aria-live="polite" className="mt-10">
            <AnimatePresence mode="wait">
              {status === "found" && foundUser && !loading && (
                <motion.section
                  key={`found-${foundUser.id}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.5, ease: APPLE_EASE }}
                  aria-label={tr("Rezultat verificare", "Verification result")}
                  className="overflow-hidden rounded-[32px] bg-white dark:bg-[#121215] p-6 shadow-[0_30px_80px_-50px_rgba(24,24,27,0.3)] ring-1 ring-black/[0.06] dark:ring-white/[0.08] sm:rounded-[40px] sm:p-10"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-300 ">
                      <Check size={24} strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <span className="inline-flex h-8 items-center gap-2 rounded-full bg-[#f5f5f7] dark:bg-white/[0.06] px-3.5 text-[13px] font-medium text-zinc-700 dark:text-zinc-300">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#facc15]" />
                      {tr("Înregistrare verificată", "Verified record")}
                    </span>
                  </div>

                  <p className="mt-6 text-[15px] font-semibold tracking-[-0.01em] text-emerald-700 dark:text-emerald-300 ">
                    {tr("Document autentic și validat", "Authentic & verified document")}
                  </p>
                  <h2 className="mt-1 break-all font-mono text-[clamp(1.75rem,6vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em]">{foundUser.displayHash}</h2>

                  <dl className="mt-8 divide-y divide-zinc-200/80 dark:divide-white/[0.08] border-y border-zinc-200/80 dark:border-white/[0.08]">
                    {details.map(({ Icon, label, value }) => (
                      <div key={label} className="flex items-center gap-4 py-4">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] bg-[#f5f5f7] dark:bg-white/10 text-zinc-700 dark:text-zinc-300">
                          <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <dt className="text-[13px] text-zinc-500 dark:text-zinc-400">{label}</dt>
                          <dd className="mt-0.5 truncate text-[17px] font-medium tracking-[-0.01em] text-zinc-950 dark:text-white">{value}</dd>
                        </div>
                      </div>
                    ))}

                    <div className="flex items-center gap-4 py-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] bg-[#f5f5f7] dark:bg-white/10 text-zinc-700 dark:text-zinc-300">
                        <Key size={18} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <dt className="text-[13px] text-zinc-500 dark:text-zinc-400">{tr("ID registru canonic", "Canonical registry ID")}</dt>
                        <dd className="mt-0.5 break-all font-mono text-[13px] text-zinc-800 dark:text-zinc-200">{foundUser.id}</dd>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyId(foundUser.id)}
                        aria-label={tr("Copiază ID-ul canonic", "Copy canonical ID")}
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f5f5f7] dark:bg-white/10 text-zinc-700 dark:text-zinc-300 [@media(hover:hover)]:hover:bg-[#ebebef]  dark:[@media(hover:hover)]:hover:bg-zinc-800 ${PRESS} ${FOCUS}`}
                      >
                        {copied ? <Check size={16} className="text-emerald-600 dark:text-emerald-300 " aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                      </button>
                    </div>
                  </dl>

                  <p className="mt-5 text-[13px] leading-[1.5] text-zinc-500 dark:text-zinc-400">
                    {tr(
                      "Compară numele și numărul de proiecte de mai sus cu cele din documentul tău. Dacă nu coincid, nu te baza pe document.",
                      "Compare the name and project count above with your document. If they don’t match, don’t rely on the document."
                    )}
                  </p>

                  <div className="mt-6 flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
                    <p className="text-[14px] text-zinc-600 dark:text-zinc-400">
                      {tr("Status registru: ", "Registry status: ")}
                      <span className="font-semibold text-emerald-700 dark:text-emerald-300 ">{tr("activ și verificat", "active & verified")}</span>
                    </p>

                    <Link href={`/verify/${foundUser.id}`} className={`${PRIMARY_BTN} h-12 px-6 text-[15px]`}>
                      {tr("Deschide pagina oficială", "Open official record")}
                      <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                    </Link>
                  </div>
                </motion.section>
              )}

              {status !== "idle" && status !== "found" && !loading && (
                <motion.section
                  key={status}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.5, ease: APPLE_EASE }}
                  className="rounded-[32px] bg-[#f5f5f7] px-6 py-10 text-center sm:rounded-[40px] sm:px-10 sm:py-12 dark:bg-zinc-900"
                >
                  {(() => {
                    const { Icon, title, text } = messages[status];
                    return (
                      <>
                        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-rose-600 shadow-[0_1px_2px_rgba(0,0,0,0.06)] dark:bg-zinc-900 dark:text-rose-300 ">
                          <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <h2 className="mt-5 text-[1.375rem] font-semibold leading-[1.2] tracking-[-0.025em] [text-wrap:balance]">{title}</h2>
                        <p className="mx-auto mt-2 max-w-md text-[16px] leading-[1.5] text-zinc-600 [text-wrap:pretty] dark:text-zinc-400">{text}</p>
                      </>
                    );
                  })()}
                </motion.section>
              )}
            </AnimatePresence>
          </div>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}