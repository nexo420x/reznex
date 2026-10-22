"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, MotionConfig, type Variants } from "framer-motion";
import {
  ArrowRight, Archive, Bookmark, BookOpen, CircuitBoard, CreditCard, Cpu, Check, FileText, FolderPlus,
  FolderOpen, GitCompare, GraduationCap, House, KeyRound, Library, Radio, ShieldCheck, Sparkles, Terminal, Users,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useFavorites } from "@/context/FavoritesContext";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import { supabase } from "@/lib/supabase";
import { categoryLabel } from "@/lib/projects-shared";
import HeroTraces from "@/components/HeroTraces";
import {
  resolveGreeting,
  GenderPreference,
  GreetingStyle,
  STORAGE_KEY_GREETING_STYLE,
  STORAGE_KEY_GENDER,
} from "@/lib/greeting";

type ProjectSummary = { id: string; slug: string; title: string; category: string | null; image_url: string | null; created_at: string };
type ProfileSummary = { username: string | null; full_name: string | null; skills: string[] | string | null };
type InterestMatch = { key: "rfid" | "cyber" | "smartHome" | "esp32" | "radio"; label: string; source: "profile" | "project" };
type TFn = (key: string, fallback: string) => string;

const INTEREST_OPTIONS = ["ESP32", "Arduino", "Smart Home", "IoT", "Cybersecurity", "RFID", "NFC", "Antene RF", "Radioamator"];

function detectInterest(skills: string, projects: ProjectSummary[]): InterestMatch | null {
  const profileText = skills.toLocaleLowerCase();
  const rules: Array<{ key: InterestMatch["key"]; label: string; pattern: RegExp }> = [
    { key: "rfid", label: "RFID / NFC", pattern: /rfid|nfc/ },
    { key: "cyber", label: "Cybersecurity", pattern: /cyber|security|securitate/ },
    { key: "smartHome", label: "Smart Home / IoT", pattern: /smart.?home|zigbee|home assistant|\biot\b|automatiz/ },
    { key: "esp32", label: "ESP32 / Arduino", pattern: /esp32|arduino|microcontroller|microcontroler/ },
    { key: "radio", label: "Radio / RF", pattern: /anten|radio|\brf\b|lora/ },
  ];
  for (const rule of rules) if (rule.pattern.test(profileText)) return { key: rule.key, label: rule.label, source: "profile" };
  // Fără interese în profil, folosim categoriile proiectelor proprii: un semnal real și explicabil.
  for (const project of projects) {
    const category = project.category?.toLocaleLowerCase() || "";
    for (const rule of rules) if (rule.pattern.test(category)) return { key: rule.key, label: rule.label, source: "project" };
  }
  return null;
}

const APPLE_EASE: [number, number, number, number] = [0.28, 0.11, 0.32, 1];
const EASE = "ease-[cubic-bezier(0.28,0.11,0.32,1)]";

const reveal: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: (i: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.8, ease: APPLE_EASE, delay: i * 0.07 } }),
};

const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950";
const PRESS = `transition-[transform,background-color,box-shadow] duration-200 ${EASE} active:scale-[0.98] active:duration-75`;
const LABEL = "text-[13px] font-semibold tracking-[-0.01em] text-zinc-500 dark:text-zinc-400";
const H2 = "text-[clamp(1.5rem,2.6vw,1.875rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-zinc-950 dark:text-white";

const PLATFORM_GROUPS = [
  { key: "build", links: [
    { href: "/projects", key: "projects", Icon: FolderOpen },
    { href: "/projects/wip", key: "wip", Icon: CircuitBoard },
    { href: "/learn", key: "learn", Icon: GraduationCap },
    { href: "/smarthome", key: "smartHome", Icon: House },
    { href: "/parteneri", key: "partners", Icon: Users },
  ] },
  { key: "securityRadio", links: [
    { href: "/cybersecurity", key: "cybersecurity", Icon: ShieldCheck },
    { href: "/rfid", key: "rfid", Icon: CreditCard },
    { href: "/radio", key: "radio", Icon: Radio },
    { href: "/antene", key: "antennas", Icon: Radio },
  ] },
  { key: "tools", links: [
    { href: "/biblioteca", key: "library", Icon: Library },
    { href: "/pinouts", key: "pinouts", Icon: Cpu },
    { href: "/dictionar", key: "glossary", Icon: BookOpen },
    { href: "/vault", key: "vault", Icon: Archive },
    { href: "/portofoliu", key: "portfolio", Icon: FileText },
    { href: "/terminal", key: "terminal", Icon: Terminal },
    { href: "/api-key", key: "api", Icon: KeyRound },
    { href: "/compare", key: "compare", Icon: GitCompare },
  ] },
];

const PLATFORM_LINK_TITLES: Record<string, string> = {
  wip: "Proiecte în lucru", projects: "Proiecte", learn: "Lecții de electronică", smartHome: "Smart Home & IoT",
  partners: "Parteneri și comunitate", cybersecurity: "Securitate cibernetică", rfid: "RFID și NFC",
  radio: "Radioamatori și ANCOM", antennas: "Antene și RF", library: "Biblioteca Reznex", pinouts: "Pinout-uri hardware",
  glossary: "Dicționar tehnic", vault: "Reznex Vault", portfolio: "Portofoliu tehnic", terminal: "Terminal CLI",
  api: "API personal", compare: "Comparație hardware",
};

function getRecommendation(interest: InterestMatch | null, t: TFn) {
  const r = {
    rfid: { href: "/rfid", id: "Rfid", title: "Explorează RFID și NFC", detail: "Continuă cu protocoale și tehnologii pentru carduri contactless." },
    cyber: { href: "/cybersecurity", id: "Cyber", title: "Explorează cybersecurity", detail: "Ghiduri practice despre securitate digitală și hardware." },
    smartHome: { href: "/smarthome", id: "SmartHome", title: "Explorează Smart Home", detail: "Descoperă senzori, protocoale și automatizări locale." },
    esp32: { href: "/learn/esp32", id: "Esp32", title: "Continuă cu ESP32", detail: "Lecții și idei pentru proiecte cu microcontrolere." },
    radio: { href: "/antene", id: "Radio", title: "Intră în zona radio și RF", detail: "Explorează antene, calcule și resurse radioamatoricești." },
    fallback: { href: "/biblioteca", id: "Library", title: "Găsește următoarea idee", detail: "Lecții, ghiduri și instrumente tehnice într-un singur loc." },
  }[interest?.key ?? "fallback"];
  return { href: r.href, title: t(`home.dashboard.recommend${r.id}`, r.title), detail: t(`home.dashboard.recommend${r.id}Detail`, r.detail) };
}

/* Placeholder pentru proiecte fără imagine: aceeași limbă vizuală ca traseele PCB din restul site-ului. */
function TracePlaceholder() {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className="h-full w-full text-zinc-900/[0.14] dark:text-zinc-100/[0.14]">
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke">
        <path d="M-10 190H120L160 150H270L310 110H410" />
        <path d="M-10 110H80L110 80H190" />
        <path d="M410 200H330L300 170H240" />
      </g>
      <g fill="#facc15"><circle cx="270" cy="150" r="4.5" /><circle cx="190" cy="80" r="4.5" /><circle cx="240" cy="170" r="4.5" /></g>
    </svg>
  );
}

export default function PersonalHomeDashboard() {
  const { user } = useAuth();
  const { favorites, loading: favoritesLoading } = useFavorites();
  const { locale } = useLocale();
  const t = useTranslations();
  const [now, setNow] = useState<Date | null>(null);
  const [profile, setProfile] = useState<ProfileSummary | null>(null);
  const [projects, setProjects] = useState<ProjectSummary[]>([]);
  const [projectTranslations, setProjectTranslations] = useState<Record<string, { title?: string }>>({});
  const [loading, setLoading] = useState(true);
  const [projectLoadFailed, setProjectLoadFailed] = useState(false);
  const [interestDraft, setInterestDraft] = useState("");
  const [editingInterests, setEditingInterests] = useState(false);
  const [savingInterests, setSavingInterests] = useState(false);
  const [interestMessage, setInterestMessage] = useState<{ error: boolean } | null>(null);
  const [greetingStyle, setGreetingStyle] = useState<GreetingStyle>("auto");
  const [gender, setGender] = useState<GenderPreference>("neutru");

  const userId = user?.id as string | undefined;
  const idsKey = useMemo(() => projects.map((project) => project.id).join("|"), [projects]);
  const skills = Array.isArray(profile?.skills) ? profile.skills.join(" ") : profile?.skills || "";
  const interest = detectInterest(skills, projects);
  const recommendation = getRecommendation(interest, t);
  const greeting = now === null
    ? t("home.dashboard.welcome", "Bine ai revenit")
    : resolveGreeting({
        style: greetingStyle,
        gender,
        hour: now.getHours(),
        locale,
      });
  const displayName = profile?.full_name?.trim() || profile?.username || user?.email?.split("@")[0] || t("home.dashboard.maker", "Maker");
  const dateLocale = locale === "en" ? "en-US" : "ro-RO";

  useEffect(() => {
    const metaStyle = user?.user_metadata?.greeting_style as GreetingStyle | undefined;
    const metaGender = user?.user_metadata?.gender as GenderPreference | undefined;
    const localStyle = typeof window !== "undefined" ? (localStorage.getItem(STORAGE_KEY_GREETING_STYLE) as GreetingStyle | null) : null;
    const localGender = typeof window !== "undefined" ? (localStorage.getItem(STORAGE_KEY_GENDER) as GenderPreference | null) : null;

    if (metaStyle) setGreetingStyle(metaStyle);
    else if (localStyle) setGreetingStyle(localStyle);

    if (metaGender) setGender(metaGender);
    else if (localGender) setGender(localGender);
  }, [user?.user_metadata]);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const interval = window.setInterval(tick, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadDashboard() {
      if (!userId) { setProfile(null); setProjects([]); setLoading(false); return; }
      setLoading(true);
      setProjectLoadFailed(false);
      const [profileResult, projectResult] = await Promise.all([
        supabase.from("profiles").select("username, full_name, skills").eq("id", userId).maybeSingle(),
        supabase.from("projects").select("id, slug, title, category, image_url, created_at").eq("user_id", userId).order("created_at", { ascending: false }).limit(3),
      ]);
      if (cancelled) return;
      if (profileResult.error) console.error("Dashboard profile could not be loaded:", profileResult.error);
      setProfile(profileResult.data as ProfileSummary | null);
      const loadedSkills = profileResult.data?.skills;
      setInterestDraft(Array.isArray(loadedSkills) ? loadedSkills.join(", ") : typeof loadedSkills === "string" ? loadedSkills : "");
      if (projectResult.error) {
        console.error("Dashboard projects could not be loaded:", projectResult.error);
        setProjects([]);
        setProjectLoadFailed(true);
      } else {
        setProjects((projectResult.data || []) as ProjectSummary[]);
      }
      setLoading(false);
    }

    void loadDashboard().catch((error) => {
      if (!cancelled) { console.error("Personal dashboard could not be loaded:", error); setProjectLoadFailed(true); setLoading(false); }
    });
    return () => { cancelled = true; };
  }, [userId]);

  const saveInterests = async () => {
    setInterestMessage(null);
    setSavingInterests(true);
    try {
      const { data: { user: verifiedUser }, error: authError } = await supabase.auth.getUser();
      if (authError || !verifiedUser || verifiedUser.id !== userId) throw new Error("auth");
      const parsedSkills = Array.from(new Set(interestDraft.split(",").map((value) => value.trim()).filter(Boolean))).slice(0, 30);
      const { data, error } = await supabase.from("profiles").update({ skills: parsedSkills, updated_at: new Date().toISOString() }).eq("id", verifiedUser.id).select("id").maybeSingle();
      if (error) throw error;
      if (!data) throw new Error("missing-profile");
      setProfile((current) => current ? { ...current, skills: parsedSkills } : current);
      setInterestDraft(parsedSkills.join(", "));
      setInterestMessage({ error: false });
    } catch (error) {
      console.error("Dashboard interests could not be saved:", error);
      setInterestMessage({ error: true });
    } finally {
      setSavingInterests(false);
    }
  };

  const toggleInterest = (option: string) => {
    const values = interestDraft.split(",").map((value) => value.trim()).filter(Boolean);
    const existing = values.find((value) => value.toLocaleLowerCase() === option.toLocaleLowerCase());
    setInterestDraft(existing ? values.filter((value) => value.toLocaleLowerCase() !== option.toLocaleLowerCase()).join(", ") : [...values, option].join(", "));
    setInterestMessage(null);
  };

  useEffect(() => {
    let cancelled = false;
    if (locale !== "en" || !idsKey) return;
    // Doar traduceri deja în cache: dashboard-ul nu declanșează generare plătită.
    void fetch("/api/content-translation", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "projects", ids: idsKey.split("|"), mode: "read" }),
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((payload) => {
        if (!cancelled && payload?.translations && typeof payload.translations === "object") setProjectTranslations(payload.translations);
      })
      .catch(() => { /* titlul original rămâne ca fallback */ });
    return () => { cancelled = true; };
  }, [idsKey, locale]);

  const titleOf = (project: ProjectSummary) => (locale === "en" ? projectTranslations[project.id]?.title || project.title : project.title);
  const metaOf = (project: ProjectSummary) =>
    `${project.category ? categoryLabel(locale, project.category) : t("home.dashboard.project", "Proiect tehnic")} · ${new Date(project.created_at).toLocaleDateString(dateLocale, { month: "short", year: "numeric" })}`;

  const [featured, ...others] = projects;
  const reasonText = interest
    ? interest.source === "profile"
      ? `${t("home.dashboard.reasonProfileStart", "Pentru că ai adăugat")} ${t(`home.dashboard.interest.${interest.key}`, interest.label)} ${t("home.dashboard.reasonProfileEnd", "la specializările tale din profil.")}`
      : `${t("home.dashboard.reasonProjectStart", "Pentru că proiectul tău recent este din zona")} ${t(`home.dashboard.interest.${interest.key}`, interest.label)}.`
    : t("home.dashboard.reasonFallback", "Adaugă interesele tale ca să-ți recomandăm o zonă relevantă din Reznex.");

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative isolate min-h-[calc(100vh-5rem)] overflow-hidden bg-[#fbfbfd] px-5 pb-20 pt-10 text-zinc-950 dark:bg-[#09090b] dark:text-zinc-100 sm:px-8 sm:pb-24 sm:pt-20">
        <div className="mx-auto w-full max-w-[1280px]">
          {/* Salut */}
          <motion.header initial="hidden" animate="visible" variants={reveal} custom={0} className="relative isolate overflow-hidden rounded-[28px] bg-white px-6 py-8 shadow-[0_1px_0_rgba(0,0,0,0.03),0_30px_80px_-40px_rgba(24,24,27,0.18)] ring-1 ring-black/[0.05] dark:bg-[#121215] dark:shadow-[0_24px_70px_rgba(0,0,0,0.6)] dark:ring-white/[0.08] sm:rounded-[44px] sm:px-14 sm:py-16">
            <HeroTraces />
            <div className="relative max-w-3xl">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="min-h-[1.5rem] text-[17px] text-zinc-500 dark:text-zinc-400 first-letter:uppercase">
                  {now ? now.toLocaleDateString(dateLocale, { weekday: "long", day: "numeric", month: "long" }) : "\u00A0"}
                </p>
                <Link
                  href="/account#account-addressing"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-zinc-200/90 bg-zinc-50/90 px-3 py-1 text-[12px] font-semibold tracking-[-0.01em] text-zinc-600 transition-all duration-200 hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:border-white/10 dark:bg-white/[0.06] dark:text-zinc-300 dark:hover:bg-white/[0.12] dark:hover:text-white dark:hover:border-white/10"
                  title={locale === "en" ? "Customize your greeting style in Account" : "Personalizează stilul de adresare în Cont"}
                >
                  <Sparkles size={13} className="text-[#eab308]" aria-hidden="true" />
                  <span>{locale === "en" ? "Addressing Style" : "Stil Adresare"}</span>
                </Link>
              </div>
              <h1 className="mt-2 text-[clamp(2.25rem,6.2vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.04em] [overflow-wrap:anywhere] [text-wrap:balance]">
                {greeting},{" "}<span className="text-zinc-400 dark:text-zinc-400">{displayName}.</span>
              </h1>
              <p className="mt-5 max-w-xl text-[17px] leading-[1.5] text-zinc-600 dark:text-zinc-400 sm:text-[19px] [text-wrap:pretty]">
                {t("home.dashboard.intro", "Proiectele, resursele și ideile tale tehnice, într-un singur loc.")}
              </p>
              <div className="mt-8 flex flex-col gap-x-8 gap-y-4 sm:flex-row sm:items-center">
                <Link href="/projects/new" className={`inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#facc15] px-7 text-[15px] font-medium tracking-[-0.01em] text-zinc-950 [@media(hover:hover)]:hover:bg-[#eab308] ${PRESS} ${FOCUS}`}>
                  <FolderPlus size={17} aria-hidden="true" />
                  {t("home.dashboard.publishProject", "Publică un proiect")}
                </Link>
                <Link href="/biblioteca" className={`group inline-flex min-h-11 items-center rounded-md text-[15px] font-medium text-zinc-950 dark:text-zinc-100 ${FOCUS}`}>
                  {t("home.dashboard.openLibrary", "Explorează biblioteca")}
                  <ArrowRight size={16} className={`ml-1 transition-transform duration-200 ${EASE} group-hover:translate-x-0.5`} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.header>

          {/* Bento */}
          <div className="mt-5 grid gap-5 lg:grid-cols-12">
            {/* Continuă */}
            <motion.section initial="hidden" animate="visible" variants={reveal} custom={1} aria-labelledby="dashboard-projects-title" className="flex flex-col rounded-[32px] bg-[#f5f5f7] p-3 dark:bg-[#121215] dark:border dark:border-white/[0.08] sm:rounded-[36px] lg:col-span-7 lg:row-span-2">
              {loading ? (
                <div role="status" aria-label={t("home.dashboard.loading", "Se încarcă dashboard-ul")} className="space-y-3">
                  <div className="aspect-[16/10] animate-pulse rounded-[26px] bg-white/70 dark:bg-white/10 motion-reduce:animate-none" />
                  <div className="mx-4 h-6 w-2/3 animate-pulse rounded-full bg-white/70 dark:bg-white/10 motion-reduce:animate-none" />
                </div>
              ) : featured ? (
                <>
                  <Link href={`/projects/${featured.slug}`} className={`group block rounded-[26px] ${PRESS} ${FOCUS}`}>
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[26px] bg-white dark:bg-[#18181b]">
                      {featured.image_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={featured.image_url} alt="" loading="lazy" className={`h-full w-full object-cover transition-transform duration-700 ${EASE} [@media(hover:hover)]:group-hover:scale-[1.025]`} />
                      ) : <TracePlaceholder />}
                    </div>
                    <div className="px-4 pb-3 pt-6 sm:px-6">
                      <p className={LABEL}>{t("home.dashboard.continue", "Continuă de unde ai rămas")}</p>
                      <h2 id="dashboard-projects-title" className="mt-2 line-clamp-2 text-[clamp(1.5rem,2.8vw,2rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-zinc-950 dark:text-white [text-wrap:balance]">{titleOf(featured)}</h2>
                      <p className="mt-2 text-[15px] text-zinc-500 dark:text-zinc-400">{metaOf(featured)}</p>
                      <span className="mt-4 inline-flex items-center text-[15px] font-medium text-zinc-950 dark:text-zinc-100">
                        {t("home.dashboard.openProject", "Deschide proiectul")}
                        <ArrowRight size={16} className={`ml-1 transition-transform duration-200 ${EASE} group-hover:translate-x-0.5`} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>

                  {others.length > 0 && (
                    <ul className="mx-1 mt-2 divide-y divide-zinc-200/80 dark:divide-white/[0.06] border-t border-zinc-200/80 dark:border-white/[0.06]">
                      {others.map((project) => (
                        <li key={project.id}>
                          <Link href={`/projects/${project.slug}`} className={`group flex items-center gap-4 rounded-2xl px-3 py-3 [@media(hover:hover)]:hover:bg-white dark:[@media(hover:hover)]:hover:bg-white/[0.06] ${PRESS} ${FOCUS}`}>
                            <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-[14px] bg-white dark:bg-[#18181b] dark:border dark:border-white/[0.06]">
                              {project.image_url ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={project.image_url} alt="" loading="lazy" className="h-full w-full object-cover" />
                              ) : <CircuitBoard size={22} strokeWidth={1.5} className="text-zinc-400" aria-hidden="true" />}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="line-clamp-1 block text-[15px] font-medium tracking-[-0.01em] text-zinc-950 dark:text-white">{titleOf(project)}</span>
                              <span className="mt-0.5 block text-[13px] text-zinc-500 dark:text-zinc-400">{metaOf(project)}</span>
                            </span>
                            <ArrowRight size={16} className="shrink-0 text-zinc-300 dark:text-zinc-600 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  <Link href="/projects" className={`mt-auto inline-flex items-center gap-1 self-start rounded-md px-4 pb-3 pt-4 text-[14px] font-medium text-zinc-700 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white sm:px-6 ${FOCUS}`}>
                    {t("home.dashboard.viewAll", "Vezi toate")}
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </>
              ) : (
                <div className="flex min-h-[26rem] flex-1 flex-col justify-between overflow-hidden rounded-[26px] bg-white dark:bg-[#18181b] dark:border dark:border-white/[0.08] p-7 sm:p-10">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f5f5f7] dark:bg-white/[0.08] text-zinc-900 dark:text-zinc-100"><FolderPlus size={22} strokeWidth={1.75} aria-hidden="true" /></span>
                  <div>
                    <h2 id="dashboard-projects-title" className="text-[clamp(1.5rem,2.8vw,2rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-zinc-950 dark:text-white">
                      {projectLoadFailed ? t("home.dashboard.projectsUnavailable", "Proiectele nu sunt disponibile acum") : t("home.dashboard.noProjects", "Încă nu ai publicat un proiect")}
                    </h2>
                    <p className="mt-3 max-w-md text-[17px] leading-[1.5] text-zinc-600 dark:text-zinc-400">
                      {projectLoadFailed ? t("home.dashboard.projectsRetry", "Poți încerca din nou sau poți explora proiectele comunității.") : t("home.dashboard.firstProjectHint", "Începe cu ce construiești acum. Îl poți completa și publica în ritmul tău.")}
                    </p>
                    <Link href={projectLoadFailed ? "/projects" : "/projects/new"} className={`mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#facc15] px-7 text-[15px] font-medium text-zinc-950 [@media(hover:hover)]:hover:bg-[#eab308] ${PRESS} ${FOCUS}`}>
                      {projectLoadFailed ? t("home.dashboard.browseProjects", "Răsfoiește proiectele") : t("home.dashboard.publishProject", "Publică un proiect")}
                    </Link>
                  </div>
                </div>
              )}
            </motion.section>

            {/* Următorul pas */}
            <motion.section initial="hidden" animate="visible" variants={reveal} custom={2} aria-labelledby="dashboard-next-title" className="rounded-[32px] bg-white dark:bg-[#121215] dark:border dark:border-white/[0.08] p-6 shadow-[0_30px_80px_-50px_rgba(24,24,27,0.2)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.5)] ring-1 ring-black/[0.05] dark:ring-white/[0.08] sm:rounded-[36px] sm:p-8 lg:col-span-5">
              <p className={`${LABEL} flex items-center gap-1.5`}><Sparkles size={15} aria-hidden="true" />{t("home.dashboard.nextForYou", "Următorul pas")}</p>
              <h2 id="dashboard-next-title" className={`${H2} mt-3`}>{recommendation.title}</h2>
              <p className="mt-2 text-[15px] leading-[1.5] text-zinc-600 dark:text-zinc-400">{recommendation.detail}</p>
              <p className="mt-4 rounded-2xl bg-[#f5f5f7] dark:bg-white/[0.05] px-4 py-3 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-300">{reasonText}</p>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link href={recommendation.href} className={`group inline-flex items-center rounded-md text-[15px] font-medium text-zinc-950 dark:text-zinc-100 ${FOCUS}`}>
                  {t("home.dashboard.explore", "Explorează")}
                  <ArrowRight size={16} className={`ml-1 transition-transform duration-200 ${EASE} group-hover:translate-x-0.5`} aria-hidden="true" />
                </Link>
                <button type="button" aria-expanded={editingInterests} onClick={() => { setEditingInterests((value) => !value); setInterestMessage(null); }} className={`rounded-md text-[14px] font-medium text-zinc-500 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white ${FOCUS}`}>
                  {editingInterests ? t("home.dashboard.closeInterestEditor", "Închide editarea") : t("home.dashboard.editInterests", "Editează interesele")}
                </button>
              </div>

              {editingInterests && (
                <div className="mt-5 rounded-[24px] bg-[#f5f5f7] dark:bg-[#18181b] dark:border dark:border-white/[0.08] p-5" aria-label={t("home.dashboard.editInterests", "Editează interesele")}>
                  <label htmlFor="dashboard-interests" className="block text-[14px] font-semibold text-zinc-900 dark:text-white">{t("home.dashboard.interestsLabel", "Specializări și interese")}</label>
                  <p className="mt-1 text-[13px] leading-relaxed text-zinc-500 dark:text-zinc-400">{t("home.dashboard.interestsHint", "Separă valorile prin virgulă. Le folosim pentru recomandări personalizate.")}</p>
                  <textarea id="dashboard-interests" value={interestDraft} onChange={(event) => { setInterestDraft(event.target.value); setInterestMessage(null); }} rows={2} maxLength={500} placeholder={t("home.dashboard.interestsPlaceholder", "De ex. ESP32, RFID, Smart Home")} className="mt-3 min-h-20 w-full resize-y rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-[15px] text-zinc-900 outline-none transition-shadow focus:border-zinc-950 focus:ring-4 focus:ring-[#facc15]/40 dark:border-white/10 dark:bg-[#121215] dark:text-white" />
                  <div className="mt-3 flex flex-wrap gap-2">
                    {INTEREST_OPTIONS.map((option) => {
                      const selected = interestDraft.split(",").some((value) => value.trim().toLocaleLowerCase() === option.toLocaleLowerCase());
                      return (
                        <button key={option} type="button" onClick={() => toggleInterest(option)} aria-pressed={selected} className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium ${PRESS} ${selected ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950" : "bg-white text-zinc-700 ring-1 ring-zinc-200 dark:bg-white/[0.06] dark:text-zinc-200 dark:ring-white/10 [@media(hover:hover)]:hover:ring-zinc-400"}`}>
                          {selected && <Check size={13} aria-hidden="true" />}{option === "Antene RF" ? t("home.dashboard.optionAntennas", "Antene RF") : option === "Radioamator" ? t("home.dashboard.optionRadio", "Radioamator") : option}
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-5 flex items-center gap-4">
                    <button type="button" disabled={savingInterests} onClick={() => void saveInterests()} className={`inline-flex h-10 items-center justify-center rounded-full bg-[#facc15] px-5 text-[14px] font-medium text-zinc-950 [@media(hover:hover)]:hover:bg-[#eab308] disabled:cursor-wait disabled:opacity-60 ${PRESS}`}>
                      {savingInterests ? t("home.dashboard.savingInterests", "Se salvează…") : t("home.dashboard.saveInterests", "Salvează interesele")}
                    </button>
                    <button type="button" onClick={() => { setInterestDraft(Array.isArray(profile?.skills) ? profile.skills.join(", ") : profile?.skills || ""); setEditingInterests(false); setInterestMessage(null); }} className="h-10 rounded-md px-2 text-[14px] font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white">{t("home.dashboard.cancel", "Anulează")}</button>
                  </div>
                  {interestMessage && <p role="status" className={`mt-3 text-[13px] ${interestMessage.error ? "text-rose-700 dark:text-rose-300 " : "text-emerald-700 dark:text-emerald-300 "}`}>{interestMessage.error ? t("home.dashboard.interestsSaveError", "Nu am putut salva interesele. Verifică conexiunea și încearcă din nou.") : t("home.dashboard.interestsSaved", "Interesele tale au fost actualizate.")}</p>}
                </div>
              )}
            </motion.section>

            {/* Salvate */}
            <motion.section initial="hidden" animate="visible" variants={reveal} custom={3} aria-labelledby="dashboard-saved-title" className="relative flex items-end justify-between gap-4 rounded-[32px] bg-[#f5f5f7] dark:bg-[#121215] dark:border dark:border-white/[0.08] p-6 sm:rounded-[36px] sm:p-8 lg:col-span-5">
              <div className="min-w-0">
                <p className={`${LABEL} flex items-center gap-1.5`}><Bookmark size={15} aria-hidden="true" />{t("home.dashboard.saved", "Resurse salvate")}</p>
                <h2 id="dashboard-saved-title" className="mt-3 text-[clamp(3rem,5vw,4rem)] font-semibold leading-none tracking-[-0.045em] tabular-nums text-zinc-950 dark:text-white">{favoritesLoading ? "—" : favorites.length}</h2>
                <p className="mt-3 max-w-[16rem] text-[15px] leading-[1.45] text-zinc-600 dark:text-zinc-400">{t("home.dashboard.savedDescription", "Ghiduri și instrumente păstrate pentru mai târziu.")}</p>
              </div>
              <Link href="/account#account-saved" aria-label={t("home.dashboard.openSaved", "Deschide resursele salvate")} className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white dark:bg-[#18181b] dark:text-white dark:border dark:border-white/[0.08] text-zinc-900 shadow-[0_1px_2px_rgba(0,0,0,0.06)] ${PRESS} ${FOCUS}`}>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </motion.section>
          </div>

          {/* Ecosistem */}
          <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "0px 0px -10% 0px" }} variants={reveal} aria-labelledby="dashboard-ecosystem-title" className="mt-20 sm:mt-28">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className={LABEL}>{t("home.dashboard.ecosystemEyebrow", "Ecosistemul Reznex")}</p>
                <h2 id="dashboard-ecosystem-title" className="mt-2 text-[clamp(2rem,4.5vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-zinc-950 dark:text-white [text-wrap:balance]">{t("home.dashboard.explorePlatform", "Explorează toate zonele Reznex")}</h2>
              </div>
              <p className="max-w-md text-[15px] leading-[1.5] text-zinc-600 dark:text-zinc-400 [text-wrap:pretty]">{t("home.dashboard.exploreDescription", "Zonele apropiate intereselor tale sunt evidențiate. Restul platformei este la un singur pas.")}</p>
            </div>

            <div className="grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
              {PLATFORM_GROUPS.map((group) => {
                const groupTitle = group.key === "build" ? t("home.dashboard.groupBuild", "Construiește și învață") : group.key === "securityRadio" ? t("home.dashboard.groupSecurityRadio", "Securitate și radio") : t("home.dashboard.groupTools", "Unelte și referințe");
                return (
                  <section key={group.key} aria-label={groupTitle} className="rounded-[30px] bg-[#f5f5f7] dark:bg-[#121215] dark:border dark:border-white/[0.08] p-4 sm:rounded-[34px] sm:p-5">
                    <h3 className={`${LABEL} mb-2 px-3 pt-2`}>{groupTitle}</h3>
                    <ul>
                      {group.links.map(({ href, key, Icon }) => {
                        const isRecommended = Boolean(interest) && recommendation.href === href;
                        const titleKey = `home.dashboard.link${key[0].toUpperCase()}${key.slice(1)}`;
                        return (
                          <li key={key}>
                            <Link href={href} className={`group flex min-h-14 items-center gap-3.5 rounded-2xl px-3 py-2 [@media(hover:hover)]:hover:bg-white dark:[@media(hover:hover)]:hover:bg-white/[0.06] ${PRESS} ${FOCUS}`}>
                              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] ${isRecommended ? "bg-[#facc15] text-zinc-950" : "bg-white text-zinc-700 dark:bg-white/[0.08] dark:text-zinc-200 shadow-[0_1px_2px_rgba(0,0,0,0.05)]"}`}>
                                <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                              </span>
                              <span className="min-w-0 flex-1 text-[15px] font-medium tracking-[-0.01em] text-zinc-900 dark:text-zinc-100">{t(titleKey, PLATFORM_LINK_TITLES[key])}</span>
                              {isRecommended && <span className="shrink-0 rounded-full bg-zinc-950 px-2.5 py-1 text-[11px] font-medium text-white dark:bg-white dark:text-zinc-950">{t("home.dashboard.forYou", "Pentru tine")}</span>}
                              <ArrowRight size={15} className={`shrink-0 text-zinc-300 dark:text-zinc-600 transition-[transform,color] duration-200 ${EASE} group-hover:translate-x-0.5 group-hover:text-zinc-500 dark:group-hover:text-zinc-400`} aria-hidden="true" />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                );
              })}
            </div>
          </motion.section>
        </div>
      </div>
    </MotionConfig>
  );
}
