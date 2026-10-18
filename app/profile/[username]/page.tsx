"use client";

import React, { useEffect, useRef, useState, use } from "react";
import Link from "next/link";
import { MotionConfig, motion, type Variants } from "framer-motion";
import { Inter } from "next/font/google";
import {
  User,
  Radio,
  MapPin,
  Globe,
  Cpu,
  FolderCode,
  Sparkles,
  ArrowUpRight,
  Share2,
  Check,
  ArrowLeft,
  ChevronRight,
  Loader2,
  Award,
  Layers,
  FileText,
  Lock,
  ShieldCheck,
} from "lucide-react";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import HeroTraces from "@/components/HeroTraces";
import FollowMaker from "@/components/pwa/FollowMaker";
import { supabase } from "@/lib/supabase";
import { computeUserBadges } from "@/src/lib/badges";
import { BadgeCard } from "@/src/components/BadgeCard";
import { AntennaTowerIcon } from "@/components/icons/ElectronicIcons";
import { useTranslations } from "@/context/LocaleContext";

/* ─────────────────────────────────────────────────────────────────────────
   Același sistem ca Home și Projects:
   - fundal #fbfbfd, carduri #f5f5f7, un singur accent: galbenul pe acțiunea
     principală și pe "solder pad"-uri.
   - Inter, tracking strâns pe titluri mari, greutăți 400/500/600.
   ───────────────────────────────────────────────────────────────────────── */

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950";

const PRIMARY_BTN =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#facc15] px-7 text-[15px] font-semibold tracking-[-0.01em] text-zinc-950 " +
  "transition-[transform,background-color] duration-200 ease-out active:scale-[0.97] active:duration-75 " +
  "[@media(hover:hover)]:hover:bg-[#eab308] " +
  FOCUS;

const SECONDARY_BTN = "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#f5f5f7] dark:bg-[#18181b] dark:border dark:border-white/10 px-6 text-[15px] font-semibold tracking-[-0.01em] text-zinc-950 dark:text-white dark:text-white transition-[transform,background-color] duration-200 ease-out active:scale-[0.97] active:duration-75 [@media(hover:hover)]:hover:bg-[#e8e8ed] dark:[@media(hover:hover)]:hover:bg-[#27272a] " + FOCUS;

const DARK_BTN = "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-zinc-950 dark:bg-white px-6 text-[15px] font-semibold text-white dark:text-zinc-950 transition-[transform,background-color] duration-150 ease-out active:scale-[0.97] active:duration-75 [@media(hover:hover)]:hover:bg-zinc-800 dark:[@media(hover:hover)]:hover:bg-zinc-200 " + FOCUS;

const H2 =
  "[font-size:clamp(1.5rem,3vw,2rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-zinc-950 dark:text-white [text-wrap:balance]";

const LABEL = "flex items-center gap-2 text-[13px] font-semibold text-zinc-500 dark:text-zinc-400 ";

const heroContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

const heroItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

const reveal: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

/* ─── Tipuri ───────────────────────────────────────────────────────────── */

interface ProfileData {
  id: string;
  username: string;
  full_name?: string;
  avatar_url?: string;
  bio?: string;
  callsign?: string;
  location?: string;
  github_url?: string;
  website_url?: string;
  skills?: string[];
  role?: string;
  community_role?: string;
  is_private?: boolean;
  created_at?: string;
}

interface ProjectData {
  id: string;
  slug?: string;
  title: string;
  description?: string;
  image_url?: string;
  gallery?: string[];
  difficulty?: string;
  category?: string;
  created_at?: string;
}

const toHref = (url: string) => (url.startsWith("http") ? url : `https://${url}`);

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      stroke="currentColor"
      strokeWidth="1.75"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

/* ─── Shell comun (același cadru ca pe Home / Projects) ────────────────── */

function Shell({ children, footer = true }: { children: React.ReactNode; footer?: boolean }) {
  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`${inter.variable} flex min-h-screen flex-col overflow-x-clip bg-[#fbfbfd] dark:bg-[#09090b] text-zinc-950 dark:text-white dark:text-zinc-100 antialiased selection:bg-[#facc15] selection:text-black`}
        style={{
          fontFamily: "var(--font-sans), -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
        }}
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        {footer && <Footer />}
      </div>
    </MotionConfig>
  );
}

/* Card centrat pentru stările "negăsit" și "privat" */
function StatusCard({ children }: { children: React.ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden px-5 pb-24 pt-32 sm:px-8 sm:pb-32 sm:pt-44">
      <HeroTraces />
      <motion.div
        initial="hidden"
        animate="visible"
        variants={reveal}
        className="mx-auto flex max-w-xl flex-col items-center rounded-[32px] bg-[#f5f5f7]/90 dark:bg-[#121215]/90 dark:border dark:border-white/[0.08] px-6 py-14 text-center backdrop-blur-xl sm:px-12 sm:py-16"
      >
        {children}
      </motion.div>
    </section>
  );
}

/* ─── Carduri pentru proiecte și antene ────────────────────────────────── */

const CARD = "group flex flex-col rounded-[28px] bg-[#f5f5f7] dark:bg-[#121215] dark:border dark:border-white/[0.08] p-3 transition-[transform,background-color] duration-200 ease-out active:scale-[0.985] active:duration-75 [@media(hover:hover)]:hover:bg-[#efeff2] dark:[@media(hover:hover)]:hover:bg-[#18181b] " + FOCUS;

const CHIP = "rounded-full bg-white/75 dark:bg-[#18181b]/80 dark:border dark:border-white/10 dark:text-white px-2.5 py-1 text-[11px] font-semibold text-zinc-900 backdrop-blur-md";

function ProfileProjectCard({ project, label }: { project: ProjectData; label: string }) {
  const targetSlug = project.slug || project.id;
  const cover = project.image_url || (Array.isArray(project.gallery) ? project.gallery[0] : null);

  return (
    <Link href={`/projects/${targetSlug}`} className={CARD}>
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-[#e8e8ed]">
        {cover ? (
          <img
            src={cover}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out [@media(hover:hover)]:group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-zinc-400">
            <FolderCode size={32} strokeWidth={1.5} aria-hidden="true" />
          </div>
        )}
        {project.difficulty && <span className={`absolute right-3 top-3 ${CHIP}`}>{project.difficulty}</span>}
      </div>

      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        {project.category && <span className="text-[13px] font-medium text-zinc-500 dark:text-zinc-400">{project.category}</span>}
        <h3 className="mt-1 line-clamp-1 text-[19px] font-semibold leading-snug tracking-[-0.02em] text-zinc-950 dark:text-white">
          {project.title}
        </h3>
        {project.description && (
          <p className="mt-1.5 line-clamp-2 text-[15px] leading-[1.45] text-zinc-600 dark:text-zinc-400">{project.description}</p>
        )}
        <span className="mt-auto inline-flex items-center pt-5 text-[15px] font-medium text-zinc-950 dark:text-white">
          {label}
          <ChevronRight
            size={18}
            strokeWidth={2}
            className="ml-0.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}

function ProfileAntennaCard({ antenna, label }: { antenna: any; label: string }) {
  const targetSlug = antenna.slug || antenna.id;
  const cover = Array.isArray(antenna.images) && antenna.images.length > 0 ? antenna.images[0] : null;

  return (
    <Link href={`/antene/${targetSlug}`} className={CARD}>
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-zinc-950">
        {cover ? (
          <img
            src={cover}
            alt={antenna.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out [@media(hover:hover)]:group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-zinc-500 dark:text-zinc-400">
            <AntennaTowerIcon className="h-10 w-10" />
          </div>
        )}
        {antenna.band && (
          <span className={`absolute left-3 top-3 font-mono ${CHIP}`}>{antenna.band}</span>
        )}
        {antenna.antenna_type && <span className={`absolute right-3 top-3 ${CHIP}`}>{antenna.antenna_type}</span>}
      </div>

      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        {antenna.location && (
          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-zinc-500 dark:text-zinc-400">
            <MapPin size={14} strokeWidth={2} className="shrink-0" aria-hidden="true" />
            <span className="truncate">{antenna.location}</span>
          </span>
        )}
        <h3 className="mt-1 line-clamp-1 text-[19px] font-semibold leading-snug tracking-[-0.02em] text-zinc-950 dark:text-white">
          {antenna.title}
        </h3>
        {antenna.description && (
          <p className="mt-1.5 line-clamp-2 text-[15px] leading-[1.45] text-zinc-600 dark:text-zinc-400">{antenna.description}</p>
        )}
        <span className="mt-auto inline-flex items-center pt-5 text-[15px] font-medium text-zinc-950 dark:text-white">
          {label}
          <ChevronRight
            size={18}
            strokeWidth={2}
            className="ml-0.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}

function EmptyState({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="flex flex-col items-center rounded-[28px] bg-[#f5f5f7] px-6 py-14 text-center dark:bg-zinc-900">
      <span className="text-zinc-400">{icon}</span>
      <h3 className="mt-4 text-[17px] font-semibold tracking-[-0.01em] text-zinc-900 dark:text-zinc-100">{title}</h3>
      <p className="mt-1.5 max-w-sm text-[15px] leading-[1.45] text-zinc-500 dark:text-zinc-400">{description}</p>
    </div>
  );
}

/* ─── Pagina ───────────────────────────────────────────────────────────── */

export default function PublicProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const resolvedParams = use(params);
  const t = useTranslations();
  const rawIdentifier = decodeURIComponent(resolvedParams.username || "");

  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [antennas, setAntennas] = useState<any[]>([]);
  const [copiedLink, setCopiedLink] = useState(false);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    async function fetchProfileAndProjects() {
      try {
        setLoading(true);

        const { data: sessionData } = await supabase.auth.getSession();
        if (sessionData?.session?.user) {
          setCurrentUserId(sessionData.session.user.id);
        }

        if (!rawIdentifier) {
          setLoading(false);
          return;
        }

        // 1. Căutăm profilul mai întâi după username, apoi după ID
        let profileRes = await supabase
          .from("public_profiles")
          .select("id,username,avatar_url,is_private,full_name,bio,callsign,location,github_url,website_url,skills,community_role,created_at")
          .eq("username", rawIdentifier)
          .maybeSingle();

        if (!profileRes.data) {
          profileRes = await supabase
            .from("public_profiles")
            .select("id,username,avatar_url,is_private,full_name,bio,callsign,location,github_url,website_url,skills,community_role,created_at")
            .eq("id", rawIdentifier)
            .maybeSingle();
        }

        if (profileRes.data) {
          setProfile(profileRes.data);

          // Încărcăm datele autorului doar dacă contul NU este privat SAU utilizatorul conectat este proprietarul contului
          const isOwner = sessionData?.session?.user?.id === profileRes.data.id;
          const isAccountPrivate = profileRes.data.is_private !== false;

          if (!isAccountPrivate || isOwner) {
            // 2. Încărcăm proiectele create de acest utilizator
            const { data: userProjects, error: projErr } = await supabase
              .from("projects")
              .select("id, slug, title, description, image_url, gallery, difficulty, category, created_at")
              .eq("user_id", profileRes.data.id)
              .order("created_at", { ascending: false });

            if (projErr) {
              console.error("Eroare la preluare proiecte autor:", projErr);
            } else if (userProjects) {
              setProjects(userProjects);
            }

            // 3. Încărcăm antenele publicate de acest utilizator
            const { data: userAntennas, error: antErr } = await supabase
              .from("antennas")
              .select("id, slug, title, description, images, location, frequency, band, antenna_type, likes_count, created_at")
              .eq("user_id", profileRes.data.id)
              .order("created_at", { ascending: false });

            if (!antErr && userAntennas) {
              setAntennas(userAntennas);
            }
          }
        }
      } catch (err) {
        console.error("Eroare la încărcarea profilului public:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchProfileAndProjects();
  }, [rawIdentifier]);

  useEffect(
    () => () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    },
    []
  );

  const handleCopyLink = async () => {
    if (typeof window === "undefined") return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      /* clipboard indisponibil: eșuăm silențios */
    }
  };

  /* ── Se încarcă ── */
  if (loading) {
    return (
      <Shell footer={false}>
        <div className="flex min-h-[70vh] items-center justify-center px-5" role="status">
          <div className="flex flex-col items-center gap-4">
            <Loader2
              size={28}
              strokeWidth={1.75}
              className="animate-spin text-zinc-900 motion-reduce:animate-none dark:text-zinc-100"
              aria-hidden="true"
            />
            <p className="text-[15px] text-zinc-500 dark:text-zinc-400">{t("profile.loading", "Se încarcă profilul Reznex...")}</p>
          </div>
        </div>
      </Shell>
    );
  }

  /* ── Profil negăsit ── */
  if (!profile) {
    return (
      <Shell>
        <StatusCard>
          <User size={28} strokeWidth={1.75} className="text-zinc-900 dark:text-zinc-100" aria-hidden="true" />
          <h1 className="mt-5 text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.03em] text-zinc-950 dark:text-white">
            {t("profile.notFound", "Profil Negăsit")}
          </h1>
          <p className="mt-3 max-w-sm text-[17px] leading-[1.5] text-zinc-600 dark:text-zinc-400">
            {t("profile.userNotFound", "Utilizatorul {handle} nu există sau nu și-a configurat un profil public.").replace(
              "{handle}",
              `@${rawIdentifier}`
            )}
          </p>
          <Link href="/projects" className={`${PRIMARY_BTN} mt-8`}>
            <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
            {t("profile.backToProjects", "Înapoi la Proiecte")}
          </Link>
        </StatusCard>
      </Shell>
    );
  }

  const displayName = profile.full_name || profile.username || "Maker Reznex";
  const displayHandle = profile.username ? `@${profile.username}` : `ID #${profile.id.slice(0, 8)}`;
  const skillsArray = Array.isArray(profile.skills)
    ? profile.skills
    : typeof profile.skills === "string"
    ? (profile.skills as string).split(",").map((s) => s.trim()).filter(Boolean)
    : [];

  const isOwner = Boolean(currentUserId && profile && currentUserId === profile.id);
  const isPrivateAccount = profile.is_private !== false;

  /* ── Ecran profil privat pentru vizitatori ── */
  if (isPrivateAccount && !isOwner) {
    return (
      <Shell>
        <StatusCard>
          <div className="relative">
            <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-white shadow-[0_8px_30px_rgba(0,0,0,0.08)] ring-4 ring-white dark:bg-zinc-900">
              {profile.avatar_url ? (
                <img src={profile.avatar_url} alt={displayName} className="h-full w-full object-cover" />
              ) : (
                <User size={40} strokeWidth={1.5} className="text-zinc-400" aria-hidden="true" />
              )}
            </div>
            <span className="absolute -bottom-1 -right-1 flex h-9 w-9 items-center justify-center rounded-full bg-zinc-950 text-white ring-4 ring-[#f5f5f7]">
              <Lock size={16} strokeWidth={2} aria-hidden="true" />
            </span>
          </div>

          <h1 className="mt-6 text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.03em] text-zinc-950 dark:text-white">
            {displayName}
          </h1>
          <p className="mt-1.5 font-mono text-[15px] text-zinc-500 dark:text-zinc-400">{displayHandle}</p>

          <span className="mt-5 inline-flex h-8 items-center gap-1.5 rounded-full bg-white px-3.5 text-[13px] font-semibold text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100">
            <ShieldCheck size={15} strokeWidth={2} aria-hidden="true" />
            {t("profile.private", "Cont Privat")}
          </span>

          <p className="mt-5 max-w-md text-[17px] leading-[1.5] text-zinc-600 [text-wrap:pretty] dark:text-zinc-400">
            {t(
              "profile.privateDescription",
              "Reznex respectă intimitatea utilizatorilor. Profilul lui {name} este setat pe privat. Informațiile personale, biografia, rețelele sociale și proiectele sunt protejate."
            ).replace("{name}", displayName)}
          </p>

          <Link href="/projects" className={`${PRIMARY_BTN} mt-8`}>
            <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
            {t("profile.backToCommunity", "Back to the community")}
          </Link>
        </StatusCard>
      </Shell>
    );
  }

  /* ── Profil complet ── */
  const unlockedBadges = computeUserBadges(profile, projects.length).filter((b) => b.isUnlocked);
  const hasAbout = Boolean(profile.bio) || skillsArray.length > 0 || unlockedBadges.length > 0;
  const firstName = profile.full_name?.split(" ")[0] || profile.username;

  const stats = [
    { value: projects.length, label: t("profile.statProjects", "Proiecte") },
    { value: antennas.length, label: t("profile.statAntennas", "Antene") },
    { value: unlockedBadges.length, label: t("profile.statBadges", "Insigne") },
  ];

  return (
    <Shell>
      {/* Hero */}
      <section className="relative isolate overflow-hidden px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-36">
        <HeroTraces />

        <div className="mx-auto max-w-[1120px]">
          <div className="mb-8 flex items-center justify-between gap-3 sm:mb-10">
            <Link
              href="/projects"
              className={`group inline-flex items-center rounded-md text-[15px] font-medium text-zinc-950 dark:text-white ${FOCUS}`}
            >
              <ArrowLeft
                size={18}
                strokeWidth={2}
                className="mr-1 transition-transform duration-200 ease-out group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              {t("profile.exploreCommunity", "Explorează Comunitatea")}
            </Link>
          </div>

          <motion.div
            variants={heroContainer}
            initial="hidden"
            animate="visible"
            className="mx-auto flex max-w-3xl flex-col items-center text-center"
          >
            {/* Banner proprietar cont privat */}
            {isPrivateAccount && isOwner && (
              <motion.div
                variants={heroItem}
                className="mb-10 flex w-full flex-col items-center justify-between gap-4 rounded-[24px] bg-[#f5f5f7]/90 dark:bg-[#121215]/90 dark:border dark:border-white/[0.08] p-5 text-left backdrop-blur-xl sm:flex-row"
              >
                <div className="flex items-start gap-3">
                  <Lock size={20} strokeWidth={1.75} className="mt-0.5 shrink-0 text-zinc-900 dark:text-zinc-100" aria-hidden="true" />
                  <p className="text-[15px] leading-[1.45] text-zinc-600 dark:text-zinc-400">
                    {t(
                      "profile.privateBanner",
                      "Your profile is currently {status}. Only you can see this information. You can change it to Public anytime from Account Settings."
                    ).replace("{status}", t("profile.privateDefault", "Private (Default)"))}
                  </p>
                </div>
                <Link href="/account" className={`${DARK_BTN} shrink-0`}>
                  {t("profile.accountSettings", "Setări Cont")}
                </Link>
              </motion.div>
            )}

            {/* Avatar + "solder pad" */}
            <motion.div variants={heroItem} className="relative">
              <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-[#f5f5f7] dark:bg-[#18181b] shadow-[0_8px_30px_rgba(0,0,0,0.08)] ring-4 ring-white dark:ring-white/10 sm:h-32 sm:w-32">
                {profile.avatar_url ? (
                  <img src={profile.avatar_url} alt={displayName} className="h-full w-full object-cover" />
                ) : (
                  <User size={52} strokeWidth={1.5} className="text-zinc-400" aria-hidden="true" />
                )}
              </div>
              <span
                aria-hidden="true"
                className="absolute bottom-1.5 right-1.5 h-4 w-4 rounded-full bg-[#facc15] ring-4 ring-[#fbfbfd] dark:ring-[#09090b]"
              />
            </motion.div>

            <motion.h1
              variants={heroItem}
              className="mt-7 [font-size:clamp(2.25rem,6vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-zinc-950 dark:text-white [text-wrap:balance]"
            >
              {displayName}
            </motion.h1>

            <motion.p variants={heroItem} className="mt-2 font-mono text-[15px] text-zinc-500 dark:text-zinc-400">
              {displayHandle}
            </motion.p>

            {/* Rol + indicativ radio */}
            <motion.div variants={heroItem} className="mt-5 flex flex-wrap items-center justify-center gap-2">
              <span className="inline-flex h-8 items-center gap-1.5 rounded-full bg-zinc-950 px-3.5 text-[13px] font-semibold text-white">
                <Sparkles size={14} strokeWidth={2} aria-hidden="true" />
                {profile.community_role || profile.role || "Maker"}
              </span>
              {profile.callsign && (
                <span className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#f5f5f7] px-3.5 font-mono text-[13px] font-semibold uppercase text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100">
                  <Radio size={14} strokeWidth={2} aria-hidden="true" />
                  {profile.callsign}
                </span>
              )}
            </motion.div>

            {/* Locație + linkuri */}
            {(profile.location || profile.github_url || profile.website_url) && (
              <motion.div
                variants={heroItem}
                className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[15px] text-zinc-600 dark:text-zinc-400"
              >
                {profile.location && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                    {profile.location}
                  </span>
                )}
                {profile.github_url && (
                  <a
                    href={toHref(profile.github_url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group inline-flex items-center gap-1.5 rounded-sm font-medium text-zinc-950 dark:text-white transition-colors [@media(hover:hover)]:hover:text-zinc-600 ${FOCUS}`}
                  >
                    <GithubIcon className="h-4 w-4 shrink-0" />
                    GitHub
                    <ArrowUpRight size={14} strokeWidth={2} className="text-zinc-400" aria-hidden="true" />
                  </a>
                )}
                {profile.website_url && (
                  <a
                    href={toHref(profile.website_url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group inline-flex items-center gap-1.5 rounded-sm font-medium text-zinc-950 dark:text-white transition-colors [@media(hover:hover)]:hover:text-zinc-600 ${FOCUS}`}
                  >
                    <Globe size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                    Website Personal
                    <ArrowUpRight size={14} strokeWidth={2} className="text-zinc-400" aria-hidden="true" />
                  </a>
                )}
              </motion.div>
            )}

            {/* Acțiuni */}
            <motion.div variants={heroItem} className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <FollowMaker makerId={profile.id} />
              <button type="button" onClick={handleCopyLink} className={SECONDARY_BTN}>
                {copiedLink ? (
                  <>
                    <Check size={18} strokeWidth={2} className="text-emerald-600 dark:text-emerald-300 " aria-hidden="true" />
                    {t("profile.linkCopied", "Link Copiat!")}
                  </>
                ) : (
                  <>
                    <Share2 size={18} strokeWidth={2} aria-hidden="true" />
                    {t("profile.shareProfile", "Distribuie Profilul")}
                  </>
                )}
              </button>
              <span role="status" className="sr-only">
                {copiedLink ? t("profile.linkCopied", "Link Copiat!") : ""}
              </span>
            </motion.div>

            {/* Statistici */}
            <motion.dl
              variants={heroItem}
              className="mt-12 grid w-full max-w-md grid-cols-3 divide-x divide-zinc-200 dark:divide-white/10"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="px-3">
                  <dt className="order-2 mt-1 text-[13px] text-zinc-500 dark:text-zinc-400">{stat.label}</dt>
                  <dd className="text-[1.75rem] font-semibold leading-none tracking-[-0.03em] text-zinc-950 dark:text-white tabular-nums">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1120px] space-y-20 px-5 pb-24 sm:space-y-28 sm:px-8 sm:pb-32">
        {/* Despre / specializări / insigne */}
        {hasAbout && (
          <motion.section
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mx-auto w-full max-w-3xl divide-y divide-zinc-200 rounded-[32px] bg-[#f5f5f7] px-7 sm:px-10 dark:divide-white/10 dark:bg-zinc-900"
          >
            {profile.bio && (
              <div className="space-y-3 py-8 sm:py-10">
                <h2 className={LABEL}>
                  <FileText size={16} strokeWidth={1.75} aria-hidden="true" />
                  {t("profile.aboutUser", "Despre {name}").replace("{name}", firstName)}
                </h2>
                <p className="whitespace-pre-line text-[17px] leading-[1.55] text-zinc-800 [text-wrap:pretty] dark:text-zinc-200">
                  {profile.bio}
                </p>
              </div>
            )}

            {skillsArray.length > 0 && (
              <div className="space-y-4 py-8 sm:py-10">
                <h2 className={LABEL}>
                  <Cpu size={16} strokeWidth={1.75} aria-hidden="true" />
                  {t("profile.specializations", "Specializări & Tehnologii")}
                </h2>
                <ul className="flex flex-wrap gap-2">
                  {skillsArray.map((skill, index) => (
                    <li
                      key={`${skill}-${index}`}
                      className="rounded-full bg-white px-4 py-2 text-[14px] font-medium text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {unlockedBadges.length > 0 && (
              <div className="space-y-4 py-8 sm:py-10">
                <h2 className={LABEL}>
                  <Award size={16} strokeWidth={1.75} aria-hidden="true" />
                  {t("profile.badges", "Insigne & Realizări")} ({unlockedBadges.length})
                </h2>
                <div className="flex flex-wrap gap-2.5">
                  {unlockedBadges.map((item) => (
                    <BadgeCard key={item.badge.id} item={item} compact={true} />
                  ))}
                </div>
              </div>
            )}
          </motion.section>
        )}

        {/* Proiecte publicate */}
        <motion.section
          aria-labelledby="profile-projects"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <h2 id="profile-projects" className={H2}>
            {t("profile.projectsPublished", "Proiecte Publicate")}{" "}
            <span className="text-zinc-400">{projects.length}</span>
          </h2>

          <div className="mt-8">
            {projects.length === 0 ? (
              <EmptyState
                icon={<Layers size={28} strokeWidth={1.5} aria-hidden="true" />}
                title={t("profile.noProjectsYet", "Niciun proiect publicat încă")}
                description={t(
                  "profile.noProjectsYetDesc",
                  "Acest maker nu a încărcat încă proiecte publice pe Reznex. Reveniți mai târziu!"
                )}
              />
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((proj) => (
                  <ProfileProjectCard key={proj.id} project={proj} label={t("projects.viewProject", "Vezi proiectul")} />
                ))}
              </div>
            )}
          </div>
        </motion.section>

        {/* Antene & stații RF */}
        <motion.section
          aria-labelledby="profile-antennas"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <div className="flex items-end justify-between gap-4">
            <h2 id="profile-antennas" className={H2}>
              {t("profile.antennasPublished", "Antene și stații RF publicate")}{" "}
              <span className="text-zinc-400">{antennas.length}</span>
            </h2>

            {antennas.length > 0 && (
              <Link
                href="/antene"
                className={`group inline-flex shrink-0 items-center rounded-md text-[15px] font-medium text-zinc-950 dark:text-white ${FOCUS}`}
              >
                {t("profile.viewAllSystems", "Vezi toate sistemele")}
                <ChevronRight
                  size={18}
                  strokeWidth={2}
                  className="ml-0.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>

          <div className="mt-8">
            {antennas.length === 0 ? (
              <EmptyState
                icon={<Radio size={28} strokeWidth={1.5} aria-hidden="true" />}
                title={t("profile.noAntennasYet", "Nicio antenă publicată încă")}
                description={t(
                  "profile.noAntennasYetDesc",
                  "Acest maker nu a publicat încă antene sau stații radio pe Reznex."
                )}
              />
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {antennas.map((ant) => (
                  <ProfileAntennaCard key={ant.id} antenna={ant} label={t("profile.details", "Details")} />
                ))}
              </div>
            )}
          </div>
        </motion.section>
      </div>
    </Shell>
  );
}
