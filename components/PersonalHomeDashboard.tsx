"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, MotionConfig, type Variants } from "framer-motion";
import {
  ArrowRight,
  Archive,
  Bookmark,
  BookOpen,
  CircuitBoard,
  CreditCard,
  Cpu,
  FileText,
  FolderPlus,
  FolderOpen,
  GitCompare,
  GraduationCap,
  House,
  KeyRound,
  Library,
  Radio,
  ShieldCheck,
  Sparkles,
  Terminal,
  Users,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useFavorites } from "@/context/FavoritesContext";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import { supabase } from "@/lib/supabase";
import { categoryLabel } from "@/lib/projects-shared";
import HeroTraces from "@/components/HeroTraces";

type ProjectSummary = {
  id: string;
  slug: string;
  title: string;
  category: string | null;
  image_url: string | null;
  created_at: string;
};

type ProfileSummary = {
  username: string | null;
  full_name: string | null;
  skills: string[] | string | null;
};

const reveal: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } },
};

const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950";

const PLATFORM_GROUPS = [
  {
    key: "build",
    links: [
      { href: "/projects", key: "projects", Icon: FolderOpen },
      { href: "/learn", key: "learn", Icon: GraduationCap },
      { href: "/smarthome", key: "smartHome", Icon: House },
      { href: "/parteneri", key: "partners", Icon: Users },
    ],
  },
  {
    key: "securityRadio",
    links: [
      { href: "/cybersecurity", key: "cybersecurity", Icon: ShieldCheck },
      { href: "/rfid", key: "rfid", Icon: CreditCard },
      { href: "/radio", key: "radio", Icon: Radio },
      { href: "/antene", key: "antennas", Icon: Radio },
    ],
  },
  {
    key: "tools",
    links: [
      { href: "/biblioteca", key: "library", Icon: Library },
      { href: "/pinouts", key: "pinouts", Icon: Cpu },
      { href: "/dictionar", key: "glossary", Icon: BookOpen },
      { href: "/vault", key: "vault", Icon: Archive },
      { href: "/portofoliu", key: "portfolio", Icon: FileText },
      { href: "/terminal", key: "terminal", Icon: Terminal },
      { href: "/api-key", key: "api", Icon: KeyRound },
      { href: "/compare", key: "compare", Icon: GitCompare },
    ],
  },
];

const PLATFORM_LINK_TITLES: Record<string, string> = {
  projects: "Proiecte",
  learn: "Lecții de electronică",
  smartHome: "Smart Home & IoT",
  partners: "Parteneri și comunitate",
  cybersecurity: "Securitate cibernetică",
  rfid: "RFID și NFC",
  radio: "Radioamatori și ANCOM",
  antennas: "Antene și RF",
  library: "Biblioteca Reznex",
  pinouts: "Pinout-uri hardware",
  glossary: "Dicționar tehnic",
  vault: "Reznex Vault",
  portfolio: "Portofoliu tehnic",
  terminal: "Terminal CLI",
  api: "API personal",
  compare: "Comparație hardware",
};

function getGreeting(hour: number, t: (key: string, fallback: string) => string) {
  if (hour < 12) return t("home.dashboard.goodMorning", "Bună dimineața");
  if (hour < 18) return t("home.dashboard.goodDay", "Bună ziua");
  return t("home.dashboard.goodEvening", "Bună seara");
}

function getRecommendation(skills: string, t: (key: string, fallback: string) => string) {
  const value = skills.toLowerCase();
  if (/rfid|nfc/.test(value)) {
    return { href: "/rfid", title: t("home.dashboard.recommendRfid", "Explorează RFID și NFC"), detail: t("home.dashboard.recommendRfidDetail", "Continuă cu protocoale și tehnologii pentru carduri contactless.") };
  }
  if (/cyber|security|securitate/.test(value)) {
    return { href: "/cybersecurity", title: t("home.dashboard.recommendCyber", "Explorează cybersecurity"), detail: t("home.dashboard.recommendCyberDetail", "Ghiduri practice despre securitate digitală și hardware.") };
  }
  if (/smart.?home|zigbee|home assistant|iot|automatiz/.test(value)) {
    return { href: "/smarthome", title: t("home.dashboard.recommendSmartHome", "Explorează Smart Home"), detail: t("home.dashboard.recommendSmartHomeDetail", "Descoperă senzori, protocoale și automatizări locale.") };
  }
  if (/esp32|arduino|microcontroller|microcontroler/.test(value)) {
    return { href: "/learn/esp32", title: t("home.dashboard.recommendEsp32", "Continuă cu ESP32"), detail: t("home.dashboard.recommendEsp32Detail", "Lecții și idei pentru proiecte cu microcontrolere.") };
  }
  if (/anten|radio|\brf\b|lora/.test(value)) {
    return { href: "/antene", title: t("home.dashboard.recommendRadio", "Intră în zona radio și RF"), detail: t("home.dashboard.recommendRadioDetail", "Explorează antene, calcule și resurse radioamatoricești.") };
  }
  return { href: "/biblioteca", title: t("home.dashboard.recommendLibrary", "Găsește următoarea idee"), detail: t("home.dashboard.recommendLibraryDetail", "Lecții, ghiduri și instrumente tehnice într-un singur loc.") };
}

export default function PersonalHomeDashboard() {
  const { user } = useAuth();
  const { favorites, loading: favoritesLoading } = useFavorites();
  const { locale } = useLocale();
  const t = useTranslations();
  const [currentHour, setCurrentHour] = useState<number | null>(null);
  const [profile, setProfile] = useState<ProfileSummary | null>(null);
  const [projects, setProjects] = useState<ProjectSummary[]>([]);
  const [projectTranslations, setProjectTranslations] = useState<Record<string, { title?: string }>>({});
  const [loading, setLoading] = useState(true);
  const [projectLoadFailed, setProjectLoadFailed] = useState(false);

  const userId = user?.id as string | undefined;
  const idsKey = useMemo(() => projects.map((project) => project.id).join("|"), [projects]);
  const skills = Array.isArray(profile?.skills) ? profile.skills.join(" ") : profile?.skills || "";
  const hasMappedInterest = /rfid|nfc|cyber|security|securitate|smart.?home|zigbee|home assistant|iot|automatiz|esp32|arduino|microcontroller|microcontroler|anten|radio|\brf\b|lora/i.test(skills);
  const recommendation = getRecommendation(skills, t);
  const greeting = currentHour === null ? t("home.dashboard.welcome", "Bine ai revenit") : getGreeting(currentHour, t);
  const displayName = profile?.full_name?.trim() || profile?.username || user?.email?.split("@")[0] || t("home.dashboard.maker", "Maker");

  useEffect(() => {
    const updateGreeting = () => setCurrentHour(new Date().getHours());
    updateGreeting();
    const interval = window.setInterval(updateGreeting, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadDashboard() {
      if (!userId) {
        setProfile(null);
        setProjects([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      setProjectLoadFailed(false);
      const [profileResult, projectResult] = await Promise.all([
        supabase
          .from("profiles")
          .select("username, full_name, skills")
          .eq("id", userId)
          .maybeSingle(),
        supabase
          .from("projects")
          .select("id, slug, title, category, image_url, created_at")
          .eq("user_id", userId)
          .order("created_at", { ascending: false })
          .limit(3),
      ]);

      if (cancelled) return;
      if (profileResult.error) console.error("Dashboard profile could not be loaded:", profileResult.error);
      setProfile(profileResult.data as ProfileSummary | null);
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
      if (!cancelled) {
        console.error("Personal dashboard could not be loaded:", error);
        setProjectLoadFailed(true);
        setLoading(false);
      }
    });

    return () => { cancelled = true; };
  }, [userId]);

  useEffect(() => {
    let cancelled = false;
    if (locale !== "en" || !idsKey) return;

    // Read only cached translations here. The dashboard must not trigger paid
    // translation generation just because a user opens the homepage.
    void fetch("/api/content-translation", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "projects", ids: idsKey.split("|"), mode: "read" }),
    })
      .then((response) => response.ok ? response.json() : null)
      .then((payload) => {
        if (!cancelled && payload?.translations && typeof payload.translations === "object") {
          setProjectTranslations(payload.translations);
        }
      })
      .catch(() => { /* The original title remains available as a fallback. */ });

    return () => { cancelled = true; };
  }, [idsKey, locale]);

  const dateLocale = locale === "en" ? "en-US" : "ro-RO";

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative isolate min-h-[calc(100vh-5rem)] overflow-hidden bg-[#fbfbfd] px-5 pb-20 pt-28 text-zinc-950 sm:px-8 sm:pt-36">
        <div className="mx-auto w-full max-w-[1120px]">
          <motion.header initial="hidden" animate="visible" variants={reveal} className="relative isolate overflow-hidden rounded-[32px] bg-white px-6 py-9 shadow-[0_16px_55px_rgba(24,24,27,0.055)] ring-1 ring-black/[0.045] sm:rounded-[40px] sm:px-12 sm:py-12">
            <HeroTraces />
            <div className="relative max-w-3xl">
              <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#f5f5f7] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-600">
                <span className="h-1.5 w-1.5 rounded-full bg-[#facc15]" />
                {t("home.dashboard.eyebrow", "Spațiul tău Reznex")}
              </p>
              <h1 className="text-[clamp(2rem,5.8vw,4.25rem)] font-semibold leading-[1.03] tracking-[-0.045em] [text-wrap:balance]">
                {greeting || t("home.dashboard.welcome", "Bine ai revenit")},{" "}
                <span className="text-zinc-400">{displayName}.</span>
              </h1>
              <p className="mt-4 max-w-xl text-[16px] leading-[1.55] text-zinc-600 sm:text-[18px]">
                {t("home.dashboard.intro", "Proiectele, resursele și ideile tale tehnice, într-un singur loc.")}
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link href="/projects" className={`inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#facc15] px-6 text-[15px] font-semibold text-zinc-950 transition-[transform,background-color] duration-200 hover:bg-[#eab308] active:scale-[0.97] ${FOCUS}`}>
                  <FolderOpen size={17} aria-hidden="true" />
                  {t("home.dashboard.openProjects", "Deschide proiectele")}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link href="/biblioteca" className={`inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#f5f5f7] px-6 text-[15px] font-semibold text-zinc-900 transition-colors hover:bg-[#ebebef] ${FOCUS}`}>
                  <BookOpen size={17} aria-hidden="true" />
                  {t("home.dashboard.openLibrary", "Explorează biblioteca")}
                </Link>
              </div>
            </div>
          </motion.header>

          <div className="mt-7 grid gap-5 lg:grid-cols-[1.45fr_0.85fr]">
            <motion.section initial="hidden" animate="visible" variants={reveal} transition={{ delay: 0.05 }} aria-labelledby="dashboard-projects-title" className="rounded-[28px] bg-[#f5f5f7] p-5 sm:rounded-[32px] sm:p-7">
              <div className="mb-5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-zinc-500">{t("home.dashboard.yourWorkspace", "Spațiul tău de lucru")}</p>
                  <h2 id="dashboard-projects-title" className="mt-1 text-[21px] font-semibold tracking-[-0.025em] sm:text-[24px]">{t("home.dashboard.yourProjects", "Proiectele tale")}</h2>
                </div>
                <Link href="/projects" className={`rounded-full px-3 py-2 text-[13px] font-semibold text-zinc-700 transition-colors hover:bg-white ${FOCUS}`}>
                  {t("home.dashboard.viewAll", "Vezi toate")}
                </Link>
              </div>

              {loading ? (
                <div className="grid gap-3 sm:grid-cols-2" role="status" aria-label={t("home.dashboard.loading", "Se încarcă dashboard-ul")}>
                  {[0, 1].map((item) => <div key={item} className="h-[116px] animate-pulse rounded-[22px] bg-white/70 motion-reduce:animate-none" />)}
                </div>
              ) : projects.length > 0 ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  {projects.slice(0, 2).map((project) => {
                    const title = locale === "en"
                      ? projectTranslations[project.id]?.title || project.title
                      : project.title;
                    return (
                      <Link key={project.id} href={`/projects/${project.slug}`} className={`group flex min-w-0 items-center gap-4 rounded-[22px] bg-white p-3.5 transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_25px_rgba(24,24,27,0.07)] active:scale-[0.99] ${FOCUS}`}>
                        <div className="flex h-[76px] w-[76px] shrink-0 items-center justify-center overflow-hidden rounded-[16px] bg-[#f1f1f3]">
                          {project.image_url ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={project.image_url} alt="" loading="lazy" className="h-full w-full object-cover" />
                          ) : <CircuitBoard size={27} strokeWidth={1.5} className="text-zinc-400" aria-hidden="true" />}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-2 text-[15px] font-semibold leading-snug tracking-[-0.015em] text-zinc-950">{title}</p>
                          <p className="mt-1.5 text-[13px] text-zinc-500">{project.category ? categoryLabel(locale, project.category) : t("home.dashboard.project", "Proiect tehnic")} · {new Date(project.created_at).toLocaleDateString(dateLocale, { month: "short", year: "numeric" })}</p>
                        </div>
                        <ArrowRight size={16} className="mr-1 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <div className="flex flex-col items-start gap-4 rounded-[22px] bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                  <div className="flex items-start gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[15px] bg-[#fff7d6] text-zinc-900"><FolderPlus size={21} aria-hidden="true" /></span>
                    <div>
                      <p className="text-[16px] font-semibold tracking-[-0.015em]">{projectLoadFailed ? t("home.dashboard.projectsUnavailable", "Proiectele nu sunt disponibile acum") : t("home.dashboard.noProjects", "Încă nu ai publicat un proiect")}</p>
                      <p className="mt-1 text-[14px] leading-relaxed text-zinc-500">{projectLoadFailed ? t("home.dashboard.projectsRetry", "Poți încerca din nou sau poți explora proiectele comunității.") : t("home.dashboard.firstProjectHint", "Începe cu ce construiești acum. Îl poți completa și publica în ritmul tău.")}</p>
                    </div>
                  </div>
                  <Link href={projectLoadFailed ? "/projects" : "/projects/new"} className={`inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-zinc-950 px-4 text-[14px] font-semibold text-white transition-transform active:scale-[0.97] ${FOCUS}`}>
                    {projectLoadFailed ? t("home.dashboard.browseProjects", "Răsfoiește proiectele") : t("home.dashboard.publishProject", "Publică un proiect")}
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              )}

              {!loading && !projectLoadFailed && projects.length > 0 && (
                <Link href="/projects/new" className={`mt-4 inline-flex items-center gap-2 rounded-md text-[14px] font-semibold text-zinc-800 transition-colors hover:text-black ${FOCUS}`}>
                  <FolderPlus size={16} aria-hidden="true" />
                  {t("home.dashboard.publishAnother", "Publică un proiect nou")}
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              )}
            </motion.section>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              <motion.section initial="hidden" animate="visible" variants={reveal} transition={{ delay: 0.1 }} aria-labelledby="dashboard-next-title" className="rounded-[28px] bg-white p-5 shadow-[0_12px_40px_rgba(24,24,27,0.045)] ring-1 ring-black/[0.045] sm:rounded-[32px] sm:p-7">
                <div className="flex items-center gap-2 text-zinc-500"><Sparkles size={16} aria-hidden="true" /><p className="text-[12px] font-semibold uppercase tracking-[0.1em]">{t("home.dashboard.nextForYou", "Următorul pas")}</p></div>
                <h2 id="dashboard-next-title" className="mt-4 text-[21px] font-semibold leading-tight tracking-[-0.025em]">{recommendation.title}</h2>
                <p className="mt-2 text-[14px] leading-[1.5] text-zinc-500">{recommendation.detail}</p>
                <Link href={recommendation.href} className={`mt-5 inline-flex items-center gap-1 rounded-md text-[14px] font-semibold text-zinc-950 ${FOCUS}`}>
                  {t("home.dashboard.explore", "Explorează")}
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </motion.section>

              <motion.section initial="hidden" animate="visible" variants={reveal} transition={{ delay: 0.14 }} aria-labelledby="dashboard-saved-title" className="flex items-center justify-between gap-4 rounded-[28px] bg-[#f5f5f7] p-5 sm:rounded-[32px] sm:p-7">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-zinc-500"><Bookmark size={15} aria-hidden="true" /><p className="text-[12px] font-semibold uppercase tracking-[0.1em]">{t("home.dashboard.saved", "Resurse salvate")}</p></div>
                  <h2 id="dashboard-saved-title" className="mt-2 text-[24px] font-semibold tracking-[-0.035em]">{favoritesLoading ? "—" : favorites.length}</h2>
                  <p className="mt-0.5 text-[13px] text-zinc-500">{t("home.dashboard.savedDescription", "Ghiduri și instrumente păstrate pentru mai târziu.")}</p>
                </div>
                <Link href="/account#account-saved" aria-label={t("home.dashboard.openSaved", "Deschide resursele salvate")} className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-zinc-800 transition-transform hover:scale-105 active:scale-95 ${FOCUS}`}>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </motion.section>
            </div>
          </div>

          <motion.section
            initial="hidden"
            animate="visible"
            variants={reveal}
            transition={{ delay: 0.18 }}
            aria-labelledby="dashboard-ecosystem-title"
            className="mt-10"
          >
            <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-zinc-500">{t("home.dashboard.ecosystemEyebrow", "Ecosistemul Reznex")}</p>
                <h2 id="dashboard-ecosystem-title" className="mt-1 text-[clamp(1.65rem,3.5vw,2.25rem)] font-semibold leading-tight tracking-[-0.035em]">{t("home.dashboard.explorePlatform", "Explorează toate zonele Reznex")}</h2>
              </div>
              <p className="max-w-md text-[14px] leading-relaxed text-zinc-500">{t("home.dashboard.exploreDescription", "Zonele apropiate intereselor tale sunt evidențiate. Restul platformei este la un singur pas.")}</p>
            </div>

            <div className="grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3">
              {PLATFORM_GROUPS.map((group) => {
                const groupTitle = group.key === "build"
                  ? t("home.dashboard.groupBuild", "Construiește și învață")
                  : group.key === "securityRadio"
                    ? t("home.dashboard.groupSecurityRadio", "Securitate și radio")
                    : t("home.dashboard.groupTools", "Unelte și referințe");
                return (
                  <section key={group.key} aria-label={groupTitle} className="rounded-[26px] bg-[#f5f5f7] p-4 sm:rounded-[30px] sm:p-5">
                    <h3 className="mb-2 px-2 text-[12px] font-semibold uppercase tracking-[0.1em] text-zinc-500">{groupTitle}</h3>
                    <ul className="divide-y divide-zinc-200/80">
                      {group.links.map(({ href, key, Icon }) => {
                        const isRecommended = hasMappedInterest && recommendation.href === href;
                        const titleKey = `home.dashboard.link${key[0].toUpperCase()}${key.slice(1)}`;
                        return (
                          <li key={key}>
                            <Link href={href} className={`group flex min-h-12 items-center gap-3 rounded-xl px-2 py-2.5 transition-[background-color,transform] duration-150 hover:bg-white active:scale-[0.99] ${FOCUS}`}>
                              <Icon size={17} strokeWidth={1.75} className={`shrink-0 ${isRecommended ? "text-amber-700" : "text-zinc-500"}`} aria-hidden="true" />
                              <span className={`min-w-0 flex-1 text-[14px] font-medium tracking-[-0.01em] ${isRecommended ? "text-zinc-950" : "text-zinc-700"}`}>
                                {t(titleKey, PLATFORM_LINK_TITLES[key])}
                              </span>
                              {isRecommended && <span className="shrink-0 rounded-full bg-[#fff1b8] px-2 py-1 text-[10px] font-semibold text-amber-950">{t("home.dashboard.forYou", "Pentru tine")}</span>}
                              <ArrowRight size={14} className="shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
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
