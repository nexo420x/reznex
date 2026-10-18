"use client";

import { useEffect, useState } from "react";
import { Bell } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { usePWA } from "@/context/PWAContext";
import { supabase } from "@/lib/supabase";
import { useLocale } from "@/context/LocaleContext";

type Notice = { id: string; title: string; body: string; url: string; read_at: string | null };
type Preferences = { replies: boolean; projects: boolean; likes: boolean; engagement: boolean };
const defaultPreferences: Preferences = { replies: true, projects: true, likes: true, engagement: false };
const preferenceLabels: Array<[keyof Preferences, string]> = [
  ["replies", "Comentarii la proiectele mele"],
  ["likes", "Aprecieri la proiectele mele"],
  ["projects", "Proiecte de la makerii urmăriți"],
  ["engagement", "Sugestii rare Reznex (maximum una pe lună)"],
];

export default function PushSettings() {
  const { locale } = useLocale(); const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const { user } = useAuth();
  const { online } = usePWA();
  const [enabled, setEnabled] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [preferences, setPreferences] = useState<Preferences>(defaultPreferences);
  const [notices, setNotices] = useState<Notice[]>([]);

  useEffect(() => {
    let alive = true;
    if ("serviceWorker" in navigator) {
      void navigator.serviceWorker.getRegistration()
        .then(registration => registration?.pushManager?.getSubscription())
        .then(subscription => { if (alive) setEnabled(!!subscription); });
    }
    if (user && online) {
      void supabase.from("push_preferences").select("replies,projects,likes,engagement")
        .eq("user_id", user.id).maybeSingle().then(({ data }) => {
          if (data && alive) setPreferences({
            replies: data.replies, projects: data.projects,
            likes: data.likes, engagement: data.engagement,
          });
        });
      void supabase.from("workshop_notifications").select("id,title,body,url,read_at")
        .order("created_at", { ascending: false }).limit(20).then(({ data, error }) => {
          if (!alive) return;
          setNotices(data || []);
          if (error) setStatus(tr("Notificările din cont vor fi disponibile după configurarea Supabase.", "Account notifications will be available once Supabase is configured."));
        });
    }
    return () => { alive = false; };
  }, [user, online]);

  async function toggle() {
    if (!user) { setStatus(tr("Conectează-te pentru a activa notificările.", "Sign in to turn on notifications.")); return; }
    if (!("Notification" in window) || !("serviceWorker" in navigator) || !("PushManager" in window)) {
      setStatus(tr("Acest browser nu oferă notificări push. Pe iPhone, deschide Reznex de pe ecranul principal.", "This browser does not support push notifications. On iPhone, open Reznex from your Home Screen.")); return;
    }
    setBusy(true); setStatus("");
    try {
      const registration = await navigator.serviceWorker.getRegistration();
      if (!registration?.active) throw new Error(tr("Actualizează aplicația și încearcă din nou.", "Update the app and try again."));
      const current = await registration.pushManager.getSubscription();
      if (current) {
        const response = await fetch("/api/pwa/push", {
          method: "DELETE", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ endpoint: current.endpoint }),
        });
        if (!response.ok) throw new Error(tr("Dezactivarea nu a reușit. Reîncearcă online.", "Couldn’t turn notifications off. Try again while online."));
        await current.unsubscribe(); localStorage.removeItem("reznex:push-owner");
        setEnabled(false); setStatus(tr("Notificări dezactivate pe acest dispozitiv.", "Notifications are off on this device.")); return;
      }
      // Ask for permission only in response to this explicit user action.
      if (await Notification.requestPermission() !== "granted") {
        throw new Error(tr("Permisiunea nu a fost acordată. O poți modifica din setările browserului.", "Permission wasn’t granted. You can change it in your browser settings."));
      }
      const config = await fetch("/api/pwa/push").then(response => response.json());
      if (!config.configured) throw new Error(tr("Notificările necesită configurarea serverului.", "Push notifications need to be configured on the server."));
      const key = Uint8Array.from(atob(config.publicKey.replace(/-/g, "+").replace(/_/g, "/")), char => char.charCodeAt(0));
      const subscription = await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key });
      const response = await fetch("/api/pwa/push", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(subscription),
      });
      if (!response.ok) { await subscription.unsubscribe(); throw new Error((await response.json()).error || tr("Activarea nu a reușit.", "Couldn’t turn notifications on.")); }
      localStorage.setItem("reznex:push-owner", user.id);
      setEnabled(true); setStatus(tr("Notificări activate pe acest dispozitiv.", "Notifications are on for this device."));
    } catch (error) {
      setStatus(error instanceof Error ? error.message : tr("Notificările nu sunt disponibile.", "Notifications are unavailable."));
    } finally { setBusy(false); }
  }

  async function preference(key: keyof Preferences, value: boolean) {
    if (!user) return;
    setBusy(true);
    const next = { ...preferences, [key]: value };
    const { error } = await supabase.from("push_preferences").upsert({ user_id: user.id, ...next });
    if (error) setStatus(tr("Preferința nu a putut fi salvată. Verifică migrarea Supabase.", "Couldn’t save this preference. Check the Supabase migration."));
    else { setPreferences(next); setStatus(tr("Preferință salvată.", "Preference saved.")); }
    setBusy(false);
  }

  function noticeHref(url: string) {
    return /^\/projects\/[a-zA-Z0-9_-]+$/.test(url) || url === "/projects?new=1" ? url : "/atelier?tab=profile";
  }

  return <section className="workshop-card">
    <h2 className="flex items-center gap-2 font-black"><Bell size={18}/>{tr("Noutăți care contează", "Updates that matter")}</h2>
    <p className="mt-2 text-xs leading-5 text-zinc-500 dark:text-zinc-400">{tr("Primești comentarii și aprecieri la proiectele tale, plus proiecte noi de la makerii urmăriți. Sugestiile Reznex sunt rare și dezactivate până le activezi.", "Get comments and likes on your projects, plus new projects from makers you follow. Reznex suggestions are occasional and off until you enable them.")}</p>
    <button disabled={busy || !online} onClick={toggle} className="workshop-button my-4">
      {busy ? tr("Se actualizează…", "Updating…") : enabled ? tr("Dezactivează pe dispozitiv", "Turn off on this device") : tr("Activează notificările", "Turn on notifications")}
    </button>
    {user && <div className="space-y-3">{preferenceLabels.map(([key, label]) => <label key={key} className="flex items-center gap-3 text-xs">
      <input className="h-4 w-4 accent-[#e58200]" type="checkbox" checked={preferences[key]} disabled={busy || !online} onChange={event => void preference(key, event.target.checked)}/>{locale === "en" ? ({ replies: "Comments on my projects", likes: "Likes on my projects", projects: "Projects from makers I follow", engagement: "Occasional Reznex suggestions (up to one a month)" }[key]) : label}
    </label>)}</div>}
    <p role="status" className="mt-3 text-xs leading-5 text-zinc-500 dark:text-zinc-400">{status}</p>
    <div className="mt-5 space-y-2">{notices.map(notice => <a key={notice.id} href={noticeHref(notice.url)} onClick={() => {
      void supabase.from("workshop_notifications").update({ read_at: new Date().toISOString() }).eq("id", notice.id);
    }} className={`block rounded-xl p-3 text-xs ${notice.read_at ? "bg-zinc-50 dark:bg-zinc-900 " : "bg-[#ffb800]/20"}`}>
      <strong>{notice.title}</strong><span className="mt-1 block text-zinc-500 dark:text-zinc-400">{notice.body}</span>
    </a>)}</div>
  </section>;
}
