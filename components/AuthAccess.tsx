"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Bookmark, CircuitBoard, Fingerprint, LoaderCircle, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { FaGithub as Github } from "react-icons/fa";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/lib/supabase";
import { safeNextPath } from "@/lib/auth-navigation";
import { ensureUserProfile } from "@/lib/ensure-user-profile";
import { useAuth } from "@/context/AuthContext";

const inter = Inter({ subsets: ["latin"], display: "swap" });

const field = "w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3.5 text-base font-semibold text-zinc-950 outline-none transition focus:border-zinc-950 focus:ring-4 focus:ring-[#c8f044]/25 disabled:opacity-50";
const button = "flex min-h-12 w-full items-center justify-center gap-3 rounded-2xl px-5 py-3.5 text-sm font-black transition hover:-translate-y-0.5 motion-reduce:transform-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 disabled:pointer-events-none disabled:opacity-50";
const benefits = [
  { Icon: Bookmark, title: "Ideile bune rămân cu tine.", description: "Salvează resursele și lecțiile preferate." },
  { Icon: CircuitBoard, title: "Dă un loc proiectelor tale.", description: "Publică ce construiești și schimbă idei cu makerii." },
  { Icon: Sparkles, title: "Crește-ți portofoliul.", description: "Adună proiectele tale într-un portofoliu PDF." },
];

function GoogleMark() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5"><path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2.1H12v4h5.4a4.6 4.6 0 0 1-2 3v2.5h3.3c1.9-1.8 2.9-4.3 2.9-7.4Z"/><path fill="#34A853" d="M12 22c2.7 0 5-.9 6.7-2.4l-3.3-2.5c-.9.6-2 .9-3.4.9a6 6 0 0 1-5.6-4.1H3v2.6A10 10 0 0 0 12 22Z"/><path fill="#FBBC05" d="M6.4 13.9a6 6 0 0 1 0-3.8V7.5H3a10 10 0 0 0 0 9l3.4-2.6Z"/><path fill="#EA4335" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A9.6 9.6 0 0 0 12 2a10 10 0 0 0-9 5.5l3.4 2.6A6 6 0 0 1 12 6Z"/></svg>;
}

function AccessForm() {
  const { user } = useAuth();
  const params = useSearchParams();
  const next = safeNextPath(params.get("next"));
  const intent = params.get("intent");
  const [mode, setMode] = useState<"email" | "code" | "password">("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState(params.has("error") ? "Autentificarea nu s-a încheiat. Încearcă din nou; destinația ta este păstrată." : "");
  const [cooldown, setCooldown] = useState(0);
  const [profileRetry, setProfileRetry] = useState(params.get("error") === "profile_failed");
  const completing = useRef(false);
  const codeRef = useRef<HTMLInputElement>(null);
  const contextual = intent === "bookmark" ? "Salvează resursa în colecția ta." : intent === "publish" ? "Proiectul tău merită să fie văzut." : intent === "rezai" ? "Continuă cu asistentul RezAI." : intent === "comment" ? "Continuă conversația cu makerii." : "Ideile tale. Următorul pas.";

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
      if (authError || !data.user) throw new Error("Sesiunea a expirat.");
      await ensureUserProfile(supabase, data.user);
      window.location.assign(next);
    } catch {
      setProfileRetry(true);
      setError("Ești autentificat, dar profilul nu a putut fi pregătit. Apasă «Continuă» pentru a reîncerca.");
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
    } catch { setError("Conectarea nu a reușit. Încearcă din nou sau continuă cu email."); setBusy(null); }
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
    } catch { setError("Emailul nu a putut fi trimis. Verifică adresa și încearcă din nou peste un minut."); }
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
      if (error) { setError(mode === "code" ? "Codul este incorect sau a expirat. Încearcă din nou ori cere un email nou." : "Emailul sau parola sunt incorecte, ori emailul nu este încă confirmat."); setBusy(null); return; }
      await finish();
    } catch { setError("Conexiunea s-a întrerupt. Încearcă din nou."); setBusy(null); }
  }

  async function passkey() {
    setBusy("passkey"); setError("");
    try {
      const { error } = await supabase.auth.signInWithPasskey();
      if (error) throw error;
      await finish();
    } catch { setError("Passkey-ul nu a putut fi folosit. Încearcă din nou sau alege altă metodă."); setBusy(null); }
  }

  return <div className="grid w-full max-w-5xl items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
    <section className="text-center lg:text-left">
      <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-2 text-[10px] font-black uppercase tracking-[0.18em]"><span className="h-2 w-2 rounded-full bg-[#c8f044]"/>Comunitatea Reznex</span>
      <h1 className="mt-6 text-4xl font-black leading-[1.04] tracking-[-0.055em] text-zinc-950 sm:text-6xl">Intră gratuit.<br/><span className="relative isolate inline-block mt-1">Construiește<span aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-[0.3em] bg-[#c8f044]"/></span><br/>mai departe.</h1>
      <p className="mt-5 text-base font-bold text-zinc-600">{contextual}</p>
      <div className="mt-7 hidden space-y-5 text-left sm:block">{benefits.map(({ Icon, title, description }) => <div key={title} className="flex items-start gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-white"><Icon size={18}/></span><div><p className="text-sm font-black text-zinc-950">{title}</p><p className="mt-1 text-xs font-medium leading-relaxed text-zinc-500">{description}</p></div></div>)}</div>
      <p className="mt-4 text-xs font-semibold text-zinc-500 sm:hidden">Salvează resurse. Publică proiecte. Creează-ți portofoliul.</p>
    </section>
    <section aria-label="Acces în Reznex" className="rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-[0_20px_70px_-35px_rgba(0,0,0,0.25)] sm:p-9">
      <div className="mb-6 flex items-start justify-between gap-3"><div><h2 className="text-2xl font-black tracking-tight">{mode === "code" ? "Verifică emailul." : "Bine ai venit."}</h2><p className="mt-2 text-xs font-medium leading-relaxed text-zinc-500">{mode === "code" ? `Am trimis instrucțiunile de acces la ${email}.` : "Ai deja cont sau ești la început? Intri din același loc."}</p></div><span className="rounded-full bg-[#c8f044] px-3 py-1.5 text-[10px] font-black uppercase">Gratuit</span></div>
      {error && <p role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold leading-relaxed text-red-700">{error}</p>}
      {profileRetry || user ? <button disabled={!!busy} onClick={finish} className={`${button} bg-[#c8f044] text-zinc-950`}>{busy ? <LoaderCircle size={16} className="animate-spin"/> : <ArrowRight size={16}/>}Continuă în Reznex</button> : <>
      {mode !== "code" && <><div className="space-y-3"><button disabled={!!busy} onClick={() => oauth("google")} className={`${button} border border-zinc-200 bg-white text-zinc-950 hover:bg-zinc-50`}>{busy === "google" ? <LoaderCircle className="h-5 w-5 animate-spin"/> : <GoogleMark/>}Continuă cu Google</button><button disabled={!!busy} onClick={() => oauth("github")} className={`${button} bg-zinc-950 text-white hover:bg-zinc-800`}>{busy === "github" ? <LoaderCircle className="h-5 w-5 animate-spin"/> : <Github size={20}/>}Continuă cu GitHub</button></div><div className="my-6 flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-zinc-400"><span className="h-px flex-1 bg-zinc-100"/>sau cu email<span className="h-px flex-1 bg-zinc-100"/></div></>}
      <form onSubmit={submit} className="space-y-4">
        {mode !== "code" ? <div><label htmlFor="access-email" className="mb-2 block text-xs font-black">Adresa de email</label><input id="access-email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={e => setEmail(e.target.value)} disabled={!!busy} placeholder="tu@exemplu.ro" className={field}/></div> : <div><label htmlFor="access-code" className="mb-2 block text-xs font-black">Codul din email</label><input ref={codeRef} id="access-code" type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6,10}" minLength={6} maxLength={10} required value={code} onChange={e => setCode(e.target.value.replace(/\D/g, ""))} disabled={!!busy} placeholder="Introdu codul" className={`${field} text-center text-xl tracking-[0.25em]`}/><p className="mt-3 text-xs leading-relaxed text-zinc-500">Dacă emailul conține un link de conectare, îl poți folosi direct. Verifică și folderul Spam.</p></div>}
        {mode === "password" && <div><label htmlFor="access-password" className="mb-2 block text-xs font-black">Parola ta</label><input id="access-password" type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} disabled={!!busy} className={field}/><Link href="/forgot-password" className="mt-2 inline-block text-xs font-bold text-zinc-500 underline underline-offset-4">Ai uitat parola?</Link></div>}
        <button disabled={!!busy} className={`${button} bg-[#c8f044] text-zinc-950 hover:bg-[#b5db30]`}>{busy && !["google", "github", "passkey"].includes(busy) ? <LoaderCircle className="h-4 w-4 animate-spin"/> : mode === "email" ? <Mail size={17}/> : <ArrowRight size={17}/>} {busy === "finish" ? "Pregătim contul…" : mode === "email" ? "Continuă cu email" : mode === "code" ? "Confirmă și continuă" : "Intră în cont"}</button>
      </form>
      {mode === "code" ? <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><button disabled={!!busy} onClick={() => { setMode("email"); setCode(""); setError(""); }} className="flex items-center gap-1 text-xs font-bold text-zinc-600 disabled:opacity-50"><ArrowLeft size={14}/>Schimbă emailul</button><button disabled={!!busy || cooldown > 0} onClick={sendCode} className="text-xs font-bold text-zinc-950 disabled:text-zinc-400">{cooldown ? `Retrimite în ${cooldown}s` : "Retrimite emailul"}</button></div> : <div className="mt-5 flex flex-wrap items-center justify-between gap-3"><button disabled={!!busy} onClick={() => { setMode(mode === "password" ? "email" : "password"); setError(""); }} className="text-xs font-bold text-zinc-500 underline-offset-4 hover:underline">{mode === "password" ? "Prefer accesul fără parolă" : "Am deja o parolă"}</button><button disabled={!!busy} onClick={passkey} className="flex items-center gap-1.5 text-xs font-bold text-zinc-500"><Fingerprint size={16}/>Folosește un passkey</button></div>}
      </>}
      <div className="mt-7 border-t border-zinc-100 pt-5"><p className="flex items-center justify-center gap-2 text-xs font-bold text-zinc-600"><ShieldCheck size={15}/>Cont gratuit. Fără card.</p><p className="mt-3 text-center text-[11px] leading-relaxed text-zinc-500">Continuând, accepți <Link href="/terms" className="font-bold underline underline-offset-2">Termenii</Link> și <Link href="/privacy" className="font-bold underline underline-offset-2">Politica de confidențialitate</Link>.</p></div>
    </section>
  </div>;
}

export default function AuthAccess() {
  return <div className={`${inter.className} relative isolate flex min-h-screen flex-col bg-[#fcfcfd] text-zinc-950 selection:bg-[#c8f044] selection:text-black`}><Navbar/><main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-14 sm:px-8 sm:py-20"><div aria-hidden="true" className="pointer-events-none absolute -left-40 top-12 -z-10 h-96 w-96 rounded-full bg-[#c8f044]/10 blur-3xl"/><Suspense fallback={<div role="status" className="flex items-center gap-3 text-sm font-bold"><LoaderCircle className="h-5 w-5 animate-spin"/>Pregătim accesul…</div>}><AccessForm/></Suspense></main><Footer/></div>;
}
