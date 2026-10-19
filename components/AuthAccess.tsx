"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Bookmark, CircuitBoard, Fingerprint, LoaderCircle, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { FaGithub as Github } from "react-icons/fa";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import styles from "./AuthAccess.module.css";
import { supabase } from "@/lib/supabase";
import { safeNextPath } from "@/lib/auth-navigation";
import { ensureUserProfile } from "@/lib/ensure-user-profile";
import { useAuth } from "@/context/AuthContext";
import { useLocale } from "@/context/LocaleContext";

const inter = Inter({ subsets: ["latin"], display: "swap" });

const field = "w-full rounded-2xl border border-zinc-200 dark:border-white/[0.1] bg-zinc-50 dark:bg-[#18181b] px-4 py-3.5 text-base font-normal text-zinc-950 dark:text-white placeholder:text-zinc-500 dark:placeholder:text-zinc-500 outline-none transition-[border-color,box-shadow,background-color] duration-200 focus:border-zinc-950 dark:focus:border-white/30 focus:ring-4 focus:ring-[#facc15]/25 disabled:opacity-50";
const button = "flex min-h-12 w-full items-center justify-center gap-3 rounded-full px-5 py-3.5 text-[15px] font-medium transition-[background-color,transform] duration-200 active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:focus-visible:outline-zinc-100 disabled:pointer-events-none disabled:opacity-50";
const benefits = [
  { Icon: Bookmark, title: "Ideile bune rămân cu tine.", description: "Salvează resursele și lecțiile preferate." },
  { Icon: CircuitBoard, title: "Dă un loc proiectelor tale.", description: "Publică ce construiești și schimbă idei cu makerii." },
  { Icon: Sparkles, title: "Crește-ți portofoliul.", description: "Adună proiectele tale într-un portofoliu PDF." },
];

const EN: Record<string, string> = Object.fromEntries([
  ["Comunitatea Reznex", "The Reznex community"],
  ["Intră gratuit.", "Join for free."],
  ["Construiește", "Build"],
  ["mai departe.", "what's next."],
  ["Ideile bune rămân cu tine.", "Keep your best ideas close."],
  ["Salvează resursele și lecțiile preferate.", "Save your favorite resources and lessons."],
  ["Dă un loc proiectelor tale.", "Give your projects a home."],
  ["Publică ce construiești și schimbă idei cu makerii.", "Share what you build and swap ideas with other makers."],
  ["Crește-ți portofoliul.", "Grow your portfolio."],
  ["Adună proiectele tale într-un portofoliu PDF.", "Bring your projects together in a PDF portfolio."],
  ["Salvează resurse. Publică proiecte. Creează-ți portofoliul.", "Save resources. Share projects. Build your portfolio."],
  ["Acces în Reznex", "Sign in to Reznex"],
  ["Verifică emailul.", "Check your email."],
  ["Bine ai venit.", "Welcome."],
  ["Ai deja cont sau ești la început? Intri din același loc.", "New here or already have an account? Start right here."],
  ["Gratuit", "Free"],
  ["Am trimis instrucțiunile de acces la", "We've sent sign-in instructions to"],
  ["Continuă cu Google", "Continue with Google"],
  ["Continuă cu GitHub", "Continue with GitHub"],
  ["sau cu email", "or use email"],
  ["Continuă în Reznex", "Continue to Reznex"],
  ["Adresa de email", "Email address"],
  ["Codul din email", "Email code"],
  ["Introdu codul", "Enter your code"],
  ["Parola ta", "Your password"],
  ["Ai uitat parola?", "Forgot your password?"],
  ["Pregătim contul…", "Getting your account ready…"],
  ["Continuă cu email", "Continue with email"],
  ["Confirmă și continuă", "Verify and continue"],
  ["Intră în cont", "Sign in"],
  ["Schimbă emailul", "Change email"],
  ["Retrimite emailul", "Resend email"],
  ["Prefer accesul fără parolă", "Use passwordless sign-in"],
  ["Am deja o parolă", "I have a password"],
  ["Folosește un passkey", "Use a passkey"],
  ["Cont gratuit. Fără card.", "Free account. No card required."],
  ["Continuând, accepți", "By continuing, you agree to the"],
  ["Termenii", "Terms"],
  ["Politica de confidențialitate", "Privacy Policy"],
  ["Pregătim accesul…", "Getting sign-in ready…"],
  ["Ideile tale. Următorul pas.", "Your ideas. Your next step."],
  ["Autentificarea nu s-a încheiat. Încearcă din nou; destinația ta este păstrată.", "Sign-in didn’t finish. Try again; we’ve kept your destination."],
  ["Sesiunea a expirat.", "Your session has expired."],
  ["Ești autentificat, dar profilul nu a putut fi pregătit. Apasă «Continuă» pentru a reîncerca.", "You’re signed in, but we couldn’t finish setting up your profile. Select “Continue” to try again."],
  ["Conectarea nu a reușit. Încearcă din nou sau continuă cu email.", "Sign-in failed. Try again or continue with email."],
  ["Emailul nu a putut fi trimis. Verifică adresa și încearcă din nou peste un minut.", "We couldn’t send the email. Check the address and try again in a minute."],
  ["Codul este incorect sau a expirat. Încearcă din nou ori cere un email nou.", "That code is incorrect or has expired. Try again or request a new email."],
  ["Emailul sau parola sunt incorecte, ori emailul nu este încă confirmat.", "Your email or password is incorrect, or your email hasn’t been confirmed yet."],
  ["Conexiunea s-a întrerupt. Încearcă din nou.", "The connection was interrupted. Try again."],
  ["Passkey-ul nu a putut fi folosit. Încearcă din nou sau alege altă metodă.", "We couldn’t use that passkey. Try again or choose another sign-in method."],
  ["Dacă emailul conține un link de conectare, îl poți folosi direct. Verifică și folderul Spam.", "If the email includes a sign-in link, you can use it directly. Check your spam folder too."],
  ["Salvează resursa în colecția ta.", "Save this resource to your collection."],
  ["Proiectul tău merită să fie văzut.", "Your project deserves to be seen."],
  ["Continuă cu asistentul RezAI.", "Continue with the RezAI assistant."],
  ["Continuă conversația cu makerii.", "Continue the conversation with other makers."],
  ["Ai deja cont sau e?ti la ?nceput? Intri din acela?i loc.", "New here or already have an account? Start right here."],
  ["Continu? cu GitHub", "Continue with GitHub"],
  ["Confirm? ?i continu?", "Verify and continue"],
  ["Intr? ?n cont", "Sign in"],
  ["Folose?te un passkey", "Use a passkey"],
  ["Politica de confiden?ialitate", "Privacy Policy"],
]);

function GoogleMark() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5"><path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2.1H12v4h5.4a4.6 4.6 0 0 1-2 3v2.5h3.3c1.9-1.8 2.9-4.3 2.9-7.4Z"/><path fill="#34A853" d="M12 22c2.7 0 5-.9 6.7-2.4l-3.3-2.5c-.9.6-2 .9-3.4.9a6 6 0 0 1-5.6-4.1H3v2.6A10 10 0 0 0 12 22Z"/><path fill="#FBBC05" d="M6.4 13.9a6 6 0 0 1 0-3.8V7.5H3a10 10 0 0 0 0 9l3.4-2.6Z"/><path fill="#EA4335" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A9.6 9.6 0 0 0 12 2a10 10 0 0 0-9 5.5l3.4 2.6A6 6 0 0 1 12 6Z"/></svg>;
}

function AccessForm() {
  const { locale } = useLocale();
  const isEnglish = locale === "en";
  const tr = (text: string) => isEnglish ? (EN[text] ?? text) : text;
  const { user } = useAuth();
  const params = useSearchParams();
  const next = safeNextPath(params.get("next"));
  const intent = params.get("intent");
  const [mode, setMode] = useState<"email" | "code" | "password">("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState(params.has("error") ? tr("Autentificarea nu s-a încheiat. Încearcă din nou; destinația ta este păstrată.") : "");
  const [cooldown, setCooldown] = useState(0);
  const [profileRetry, setProfileRetry] = useState(params.get("error") === "profile_failed");
  const completing = useRef(false);
  const codeRef = useRef<HTMLInputElement>(null);
  const contextual = tr(intent === "bookmark" ? "Salvează resursa în colecția ta." : intent === "publish" ? "Proiectul tău merită să fie văzut." : intent === "rezai" ? "Continuă cu asistentul RezAI." : intent === "comment" ? "Continuă conversația cu makerii." : "Ideile tale. Următorul pas.");

  useEffect(() => {
    if (!cooldown) return;
    const timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);
  useEffect(() => { if (mode === "code") codeRef.current?.focus(); }, [mode]);

  async function finish() {
    if (completing.current) return;
    completing.current = true; setBusy("finish");
    try {
      const { data, error: authError } = await supabase.auth.getUser();
      if (authError || !data.user) throw new Error(tr("Sesiunea a expirat."));
      await ensureUserProfile(supabase, data.user);
      window.location.assign(next);
    } catch {
      setProfileRetry(true);
      setError(tr("Ești autentificat, dar profilul nu a putut fi pregătit. Apasă «Continuă» pentru a reîncerca."));
      setBusy(null); completing.current = false;
    }
  }

  async function oauth(provider: "google" | "github") {
    setBusy(provider); setError("");
    try {
      const callback = new URL("/auth/callback", window.location.origin);
      callback.searchParams.set("next", next);
      const { error } = await supabase.auth.signInWithOAuth({ provider, options: { redirectTo: callback.toString() } });
      if (error) throw error;
    } catch { setError(tr("Conectarea nu a reușit. Încearcă din nou sau continuă cu email.")); setBusy(null); }
  }

  async function sendCode() {
    setBusy("email"); setError("");
    try {
      const callback = new URL("/auth/callback", window.location.origin);
      callback.searchParams.set("next", next);
      const { error } = await supabase.auth.signInWithOtp({ email: email.trim(), options: {
        emailRedirectTo: callback.toString(), shouldCreateUser: true,
        data: { username: `maker_${crypto.randomUUID().replace(/-/g, "").slice(0, 10)}` },
      } });
      if (error) throw error;
      setMode("code"); setCooldown(60);
    } catch { setError(tr("Emailul nu a putut fi trimis. Verifică adresa și încearcă din nou peste un minut.")); }
    finally { setBusy(null); }
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (busy) return;
    if (mode === "email") return sendCode();
    setBusy(mode); setError("");
    try {
      const { error } = mode === "code"
        ? await supabase.auth.verifyOtp({ email: email.trim(), token: code.trim(), type: "email" })
        : await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (error) { setError(tr(mode === "code" ? "Codul este incorect sau a expirat. Încearcă din nou ori cere un email nou." : "Emailul sau parola sunt incorecte, ori emailul nu este încă confirmat.")); setBusy(null); return; }
      await finish();
    } catch { setError(tr("Conexiunea s-a întrerupt. Încearcă din nou.")); setBusy(null); }
  }

  async function passkey() {
    setBusy("passkey"); setError("");
    try {
      const { error } = await supabase.auth.signInWithPasskey();
      if (error) throw error;
      await finish();
    } catch { setError(tr("Passkey-ul nu a putut fi folosit. Încearcă din nou sau alege altă metodă.")); setBusy(null); }
  }

  return <div className={`${styles.access} grid w-full max-w-[1040px] items-center gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-20`}>
    <section className="text-center lg:text-left">
      <span className="inline-flex items-center gap-2 text-[13px] font-medium text-zinc-500 dark:text-zinc-400"><span className="h-2 w-2 rounded-full bg-[#facc15]"/>{tr("Comunitatea Reznex")}</span>
      <h1 className="mt-4 text-[clamp(2rem,5vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.04em] text-zinc-950 dark:text-zinc-100">{tr("Intră gratuit.")}<br/><span className="relative isolate inline-block mt-1 text-zinc-500 dark:text-zinc-400">{tr("Construiește")}</span><br/>{tr("mai departe.")}</h1>
      <p className="mt-4 text-base leading-relaxed font-normal text-zinc-600 dark:text-zinc-400">{contextual}</p>
      <div className="mt-10 hidden space-y-6 text-left lg:block">{benefits.map(({ Icon, title, description }) => <div key={title} className="flex items-start gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#121215] text-zinc-900 dark:text-zinc-100"><Icon size={18}/></span><div><p className="text-sm font-semibold text-zinc-950 dark:text-white">{tr(title)}</p><p className="mt-1 text-sm font-normal leading-relaxed text-zinc-500 dark:text-zinc-400">{tr(description)}</p></div></div>)}</div>
      <p className="mt-3 text-sm leading-relaxed font-normal text-zinc-500 lg:hidden dark:text-zinc-400">{tr("Salvează resurse. Publică proiecte. Creează-ți portofoliul.")}</p>
    </section>
    <section aria-label={tr("Acces în Reznex")} className="w-full min-w-0 max-w-[480px] justify-self-center rounded-[28px] border border-zinc-200/80 bg-white p-5 shadow-[0_16px_64px_-32px_rgba(0,0,0,0.16)] dark:border-white/10 dark:bg-[#161619] dark:shadow-none sm:rounded-[32px] sm:p-9">
      <div className="mb-6 flex items-start justify-between gap-3"><div><h2 className="text-[28px] font-semibold tracking-[-0.03em] text-zinc-950 dark:text-white">{mode === "code" ? tr("Verifică emailul.") : tr("Bine ai venit.")}</h2><p className="mt-2 text-sm font-normal leading-relaxed text-zinc-500 dark:text-zinc-400">{mode === "code" ? `${tr("Am trimis instrucțiunile de acces la")} ${email}.` : tr("Ai deja cont sau ești la început? Intri din același loc.")}</p></div></div>
      {error && <p role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold leading-relaxed text-red-700 dark:border-red-400/25 dark:bg-red-950/30 dark:text-red-300 ">{error}</p>}
      {profileRetry || user ? <button disabled={!!busy} onClick={finish} className={`${button} bg-[#facc15] text-zinc-950`}>{busy ? <LoaderCircle size={16} className="animate-spin"/> : <ArrowRight size={16}/ >}{tr("Continuă în Reznex")}</button> : <>
      {mode !== "code" && <><div className="space-y-3"><button disabled={!!busy} onClick={() => oauth("google")} className={`${button} border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#18181b] text-zinc-950 dark:text-white hover:bg-zinc-50 dark:hover:bg-[#202024]`}>{busy === "google" ? <LoaderCircle className="h-5 w-5 animate-spin"/> : <GoogleMark/>}{tr("Continuă cu Google")}</button><button disabled={!!busy} onClick={() => oauth("github")} className={`${button} border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#18181b] text-zinc-950 dark:text-white hover:bg-zinc-50 dark:hover:bg-[#202024]`}>{busy === "github" ? <LoaderCircle className="h-5 w-5 animate-spin"/> : <Github size={20}/ >}{tr("Continuă cu GitHub")}</button></div><div className="my-6 flex items-center gap-4 text-xs font-normal text-zinc-500 dark:text-zinc-400"><span className="h-px flex-1 bg-zinc-100 dark:bg-white/[0.08]"/>{tr("sau cu email")}<span className="h-px flex-1 bg-zinc-100 dark:bg-white/[0.08]"/></div></>}
      <form onSubmit={submit} className="space-y-4">
        {mode !== "code" ? <div><label htmlFor="access-email" className="mb-2 block text-sm font-medium text-zinc-900 dark:text-zinc-200">{tr("Adresa de email")}</label><input id="access-email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={e => setEmail(e.target.value)} disabled={!!busy} placeholder={isEnglish ? "you@example.com" : "tu@exemplu.ro"} className={field}/></div> : <div><label htmlFor="access-code" className="mb-2 block text-sm font-medium text-zinc-900 dark:text-zinc-200">{tr("Codul din email")}</label><input ref={codeRef} id="access-code" type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6,10}" minLength={6} maxLength={10} required value={code} onChange={e => setCode(e.target.value.replace(/\D/g, ""))} disabled={!!busy} placeholder={tr("Introdu codul")} className={`${field} text-center text-xl tracking-[0.25em]`}/><p className="mt-3 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">{tr("Dacă emailul conține un link de conectare, îl poți folosi direct. Verifică și folderul Spam.")}</p></div>}
        {mode === "password" && <div><label htmlFor="access-password" className="mb-2 block text-sm font-medium text-zinc-900 dark:text-zinc-200">{tr("Parola ta")}</label><input id="access-password" type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} disabled={!!busy} className={field}/><Link href="/forgot-password" className="mt-2 inline-block text-xs font-medium text-zinc-500 dark:text-zinc-400 underline underline-offset-4 hover:text-zinc-950 dark:hover:text-white">{tr("Ai uitat parola?")}</Link></div>}
        <button disabled={!!busy} className={`${button} bg-[#facc15] text-zinc-950 hover:bg-[#eab308]`}>{busy && !["google", "github", "passkey"].includes(busy) ? <LoaderCircle className="h-4 w-4 animate-spin"/> : mode === "email" ? <Mail size={17}/> : <ArrowRight size={17}/>} {busy === "finish" ? tr("Pregătim contul…") : mode === "email" ? tr("Continuă cu email") : mode === "code" ? tr("Confirmă și continuă") : tr("Intră în cont")}</button>
      </form>
      {mode === "code" ? <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><button disabled={!!busy} onClick={() => { setMode("email"); setCode(""); setError(""); }} className="flex items-center gap-1 text-xs font-medium text-zinc-600 disabled:opacity-50 dark:text-zinc-400"><ArrowLeft size={14}/>{tr("Schimbă emailul")}</button><button disabled={!!busy || cooldown > 0} onClick={sendCode} className="text-xs font-medium text-zinc-950 disabled:text-zinc-400 dark:text-zinc-100">{cooldown ? `${isEnglish ? "Resend in" : "Retrimite în"} ${cooldown}s` : tr("Retrimite emailul")}</button></div> : <div className="mt-5 flex flex-wrap items-center justify-between gap-3"><button disabled={!!busy} onClick={() => { setMode(mode === "password" ? "email" : "password"); setError(""); }} className="text-xs font-medium text-zinc-500 dark:text-zinc-400 underline-offset-4 hover:underline hover:text-zinc-950 dark:hover:text-white">{tr(mode === "password" ? "Prefer accesul fără parolă" : "Am deja o parolă")}</button><button disabled={!!busy} onClick={passkey} className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"><Fingerprint size={16}/>{tr("Folosește un passkey")}</button></div>}
      </>}
      <div className="mt-7 border-t border-zinc-100 dark:border-white/[0.08] pt-5"><p className="flex items-center justify-center gap-2 text-xs font-medium text-zinc-600 dark:text-zinc-400"><ShieldCheck size={15}/>{tr("Cont gratuit. Fără card.")}</p><p className="mt-3 text-center text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">{tr("Continuând, accepți")} <Link href="/terms" className="font-medium underline underline-offset-2">{tr("Termenii")}</Link> {isEnglish ? "and" : "și"} <Link href="/privacy" className="font-medium underline underline-offset-2">{tr("Politica de confidențialitate")}</Link>.</p></div>
    </section>
  </div>;
}

export default function AuthAccess() {
  const { locale } = useLocale();
  return <div className={`${inter.className} relative isolate flex min-h-screen flex-col bg-[#fbfbfd] dark:bg-[#09090b] text-zinc-950 dark:text-white selection:bg-[#facc15] selection:text-black`}><Navbar/><main className="relative flex flex-1 items-center justify-center px-4 pb-16 pt-10 sm:px-8 sm:py-20 lg:py-24"><div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 [background:radial-gradient(ellipse_at_top,rgba(161,161,170,0.08),transparent_70%)]"/><Suspense fallback={<div role="status" className="flex items-center gap-3 text-sm font-medium"><LoaderCircle className="h-5 w-5 animate-spin"/>{locale === "en" ? "Getting sign-in ready…" : "Pregătim accesul…"}</div>}><AccessForm/></Suspense></main><Footer/></div>;
}
