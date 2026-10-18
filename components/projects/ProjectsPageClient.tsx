"use client";
import { supabase } from "@/lib/supabase";
import { useMemo, useState, useEffect, useCallback } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import AuthActionLink from "@/components/AuthActionLink";
import { useContentTranslations } from "@/lib/use-content-translations";
import { translatedStringArray } from "@/lib/localized-content";
import { authHref } from "@/lib/auth-navigation";
import {
  Search,
  SlidersHorizontal,
  Plus,
  LogIn,
  UserPlus,
  CircuitBoard,
  Code2,
  Clock,
  Gauge,
  Sparkles,
  ChevronDown,
  User,
  CalendarDays,
  ImageOff,
  Tag,
  ArrowUpRight,
} from "lucide-react";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans" });

const CATEGORIES = [
  "Toate",
  "Arduino",
  "ESP32",
  "STM32",
  "Raspberry Pi",
  "PCB",
  "IoT",
  "Robotică",
  "Automatizări",
];


function ImageWithFallback({
  src,
  alt,
  className,
}: {
  src?: string | null;
  alt: string;
  className?: string;
}) {
  const { locale } = useLocale();
  const [broken, setBroken] = useState(false);

  if (!src || broken) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-zinc-100 text-zinc-400 p-4 text-center dark:bg-zinc-800">
        <ImageOff className="h-5 w-5 sm:h-6 sm:w-6 stroke-[1.5]" />
        <span className="text-[11px] font-semibold">{locale === "en" ? "No image" : "Fără imagine"}</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className={className} onError={() => setBroken(true)} />
  );
}

export default function ProjectsPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const { user } = useAuth();
  const isAuthenticated = !!user;
  const [isLoading, setIsLoading] = useState(true);
  const [projects, setProjects] = useState<any[]>([]);
  const projectTranslations = useContentTranslations("projects", projects.map((project) => project.id), locale);
  const localizedProjects = useMemo(() => projects.map((project) => {
    const translated = projectTranslations[String(project.id)] || {};
    return {
      ...project,
      title: translated.title || project.title,
      description: translated.description || project.description,
      category: translated.category || project.category,
      difficulty: translated.difficulty || project.difficulty,
      duration: translated.duration || project.duration,
      materials: translatedStringArray(project.materials, translated.materials),
      electronic_components: translatedStringArray(project.electronic_components, translated.electronic_components),
    };
  }), [projects, projectTranslations]);

  const fetchProjects = useCallback(async () => {
    setIsLoading(true);
    try {
      const { data: rows, error } = await supabase
        .from("projects")
        .select("id, slug, title, description, image_url, user_id, created_at, category, difficulty, duration, code, materials, electronic_components")
        .order("created_at", { ascending: false });
      if (error) throw error;

      const projects = rows || [];
      const authorIds = [...new Set(projects.map((project) => project.user_id).filter(Boolean))];
      const profileBatches = await Promise.all(
        Array.from({ length: Math.ceil(authorIds.length / 100) }, (_, index) =>
          supabase
            .from("public_profiles")
            .select("id, username, avatar_url")
            .in("id", authorIds.slice(index * 100, (index + 1) * 100))
        )
      );
      const profiles = new Map<string, { username: string | null; avatar_url: string | null }>();
      for (const batch of profileBatches) {
        if (batch.error) {
          console.warn("Nu s-au putut încărca profilurile publice ale creatorilor.", batch.error.code);
          continue;
        }
        for (const profile of batch.data || []) {
          profiles.set(profile.id, {
            username: profile.username,
            avatar_url: profile.avatar_url,
          });
        }
      }
      setProjects(projects.map((project) => ({
        ...project,
        profiles: project.user_id ? profiles.get(project.user_id) || null : null,
      })));
    } catch (error) {
      console.error("Eroare la preluarea proiectelor:", error instanceof Error ? error.message : error);
      setProjects([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const [activeCategory, setActiveCategory] = useState("Toate");
  const [query, setQuery] = useState("");
  const placeholderCards = useMemo(() => Array.from({ length: 6 }), []);
  const hasProjects = projects.length > 0;

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("new") === "1") {
      window.location.replace("/projects/new");
    }
  }, []);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return localizedProjects.filter((project) => {
      const matchesQuery =
        !q ||
        project.title?.toLowerCase().includes(q) ||
        project.description?.toLowerCase().includes(q) ||
        (Array.isArray(project.materials) &&
          project.materials.some((m: string) =>
            m.toLowerCase().includes(q)
          )) ||
        (Array.isArray(project.electronic_components) &&
          project.electronic_components.some((c: string) =>
            c.toLowerCase().includes(q)
          ));
      const matchesCategory =
        activeCategory === "Toate" || project.category === activeCategory;
      return matchesQuery && matchesCategory;
    });
  }, [localizedProjects, query, activeCategory]);

  const hasFilteredProjects = filteredProjects.length > 0;

  return (
    <div className={`${inter.variable} min-h-screen bg-[#fbfbfd] dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 flex flex-col font-sans antialiased selection:bg-[#facc15] selection:text-black`}>
      <Navbar />

      <main className="relative flex-1 bg-zinc-50 dark:bg-[#09090b] overflow-x-hidden pb-16 sm:pb-24">
        {/* Glow discret fundal top */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[250px] sm:h-[380px] bg-[#c8f044]/15 sm:bg-[#c8f044]/20 blur-[80px] sm:blur-[150px] rounded-full pointer-events-none -z-10" />

        {/* Hero Section Centrat */}
        <section className="relative px-4 pb-8 pt-8 sm:pb-12 sm:pt-14">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-white/90 dark:border-white/[0.08] bg-white/75 dark:bg-[#121215]/80 px-5 py-10 text-center shadow-[0_18px_60px_rgba(24,24,27,0.055)] backdrop-blur-2xl sm:rounded-[36px] sm:px-10 sm:py-14">
            <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-36 h-80 w-80 rounded-full bg-[#c8f044]/20 blur-[90px]" />
            <svg aria-hidden="true" viewBox="0 0 500 180" className="pointer-events-none absolute right-0 top-0 hidden h-full w-[44%] text-zinc-900/[0.08] dark:text-white/[0.05] lg:block">
              <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M500 38H360l-28 28h-80l-30 30H110"/><path d="M500 92H410l-34 34h-88"/><path d="M500 145H340l-24-24h-78"/></g>
              <g fill="#c8f044"><circle cx="110" cy="96" r="4"/><circle cx="252" cy="96" r="4"/><circle cx="288" cy="126" r="4"/></g>
            </svg>
            <div className="relative mx-auto max-w-4xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-zinc-200/80 dark:border-white/10 bg-white/85 dark:bg-white/5 px-3.5 py-1.5 text-[10px] font-bold tracking-[0.08em] text-zinc-600 dark:text-zinc-300 shadow-sm sm:mb-5 sm:text-xs">
                <span className="h-2 w-2 rounded-full bg-[#c8f044]" />
                <span>{t("projects.badge", "HUB OPEN-SOURCE & HARDWARE")}</span>
              </div>
              <h1 className="text-[clamp(2rem,6vw,4.5rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-zinc-950 dark:text-white [text-wrap:balance]">{t("projects.title", "Proiecte Hardware & Embedded")}</h1>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:mt-5 sm:text-base">{t("projects.description", "Explorează scheme electronice, cod sursă și prototipuri realizate de comunitate. Sisteme IoT, ESP32, Arduino, PCB-uri custom și robotică.")}</p>
              {isAuthenticated && <div className="mt-6 flex justify-center sm:mt-8"><Link href="/projects/new" className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-zinc-950 dark:bg-white px-6 text-sm font-semibold text-white dark:text-zinc-950 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-800 dark:hover:bg-zinc-200 hover:shadow-xl active:scale-[0.98] motion-reduce:transition-none sm:w-auto"><Plus className="h-4 w-4 text-[#c8f044] transition-transform group-hover:rotate-90 motion-reduce:transform-none" /><span>{t("projects.publish", "Publică un proiect nou")}</span></Link></div>}
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
          
          {/* Guest CTA Card Centrat */}
          {!isAuthenticated && hasProjects && (
            <div className="mb-8 sm:mb-12 relative overflow-hidden rounded-2xl sm:rounded-3xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#121215] p-5 sm:p-8 shadow-xs flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
              <div className="absolute top-0 left-0 w-1.5 sm:w-2 h-full bg-[#c8f044]" />
              <div className="space-y-1 max-w-2xl">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-black text-zinc-900 dark:text-zinc-200 uppercase tracking-wider mb-1">
                  <Sparkles size={14} className="text-[#88ba00]" />
                  <span>{t("projects.join", "Alătură-te makerilor")}</span>
                </div>
                <h2 className="text-base sm:text-xl font-extrabold text-zinc-950 dark:text-white leading-snug">
                  {tr("Proiectul tău merită să fie văzut.", "Your project deserves to be seen.")}
                </h2>
                <p className="text-xs sm:text-sm font-medium text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  {tr("Publică primul proiect sau pornește de la GitHub. Construiește-ți portofoliul alături de comunitate. Cont gratuit. Fără card.", "Share your first project or import it from GitHub. Build your portfolio with the community. Free account. No card required.")}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row w-full md:w-auto shrink-0 items-center justify-center gap-2.5 sm:gap-3">
                <AuthActionLink
                  next="/projects/new"
                  intent="publish"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#c8f044] hover:bg-[#b5db30] text-black px-5 py-2.5 text-xs font-black shadow-md shadow-[#c8f044]/20 transition-all active:scale-95 border border-[#b3ea13]"
                >
                  <UserPlus className="h-3.5 w-3.5" />
                  {tr("Publică primul tău proiect", "Share your first project")}
                </AuthActionLink>
              </div>
            </div>
          )}

          {/* Căutare și filtre, cu scroll orizontal pe mobil */}
          <div className="mb-6 sm:mb-10 space-y-3.5">
            <div className="relative max-w-2xl mx-auto">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("projects.search", "Caută proiecte, senzori, ESP32...")}
                className="w-full rounded-xl sm:rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#121215] py-3 pl-10 pr-4 text-xs sm:text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 shadow-xs outline-none transition-all focus:border-zinc-400 dark:focus:border-white/30 focus:ring-2 focus:ring-[#c8f044]/40"
                suppressHydrationWarning
              />
            </div>

            {/* Pills Filtre Categorie cu scroll touch lin pe mobil */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 pt-1 no-scrollbar -mx-3.5 px-3.5 sm:mx-0 sm:px-0 sm:justify-center">
              <div className="flex shrink-0 items-center pl-1 pr-1 text-zinc-400 text-xs font-bold">
                <SlidersHorizontal className="h-3.5 w-3.5" />
              </div>
              {CATEGORIES.map((category) => {
                const active = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-black transition-all duration-200 snap-start ${
                      active
                        ? "bg-zinc-950 text-white shadow-md shadow-zinc-950/10"
                        : "border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-950 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-white/10 dark:hover:text-zinc-100 "
                    }`}
                  >
                    {locale === "en" ? ({ "Toate": "All", "Robotică": "Robotics", "Automatizări": "Automation" } as Record<string, string>)[category] || category : category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Loading Skeleton */}
          {isLoading && (
            <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {placeholderCards.map((_, index) => (
                <ProjectCardSkeleton key={index} />
              ))}
            </div>
          )}

          {/* Stare Niciun Proiect */}
          {!isLoading && !hasProjects && (
            <div className="flex flex-col items-center justify-center rounded-2xl sm:rounded-3xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#121215] px-4 py-12 sm:py-20 text-center shadow-xs">
              <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-[#c8f044]/20 border border-[#b3ea13] text-zinc-900 dark:text-zinc-100">
                <CircuitBoard className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              <h3 className="mt-4 sm:mt-6 text-sm sm:text-base font-extrabold text-zinc-950 dark:text-white">
                {tr("Niciun proiect publicat încă.", "No projects have been published yet.")}
              </h3>
              <p className="mt-1.5 max-w-md text-xs sm:text-sm font-medium text-zinc-500 dark:text-zinc-400">
                {isAuthenticated
                  ? tr("Fii primul maker din comunitate care își publică proiectul!", "Be the first maker in the community to share a project!")
                  : tr("Autentifică-te pentru a adăuga primul proiect pe platformă.", "Sign in to add the first project to the platform.")}
              </p>
              <Link
                href={isAuthenticated ? "/projects/new" : authHref("/projects/new", "publish")}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-xs font-black text-white shadow-md transition hover:bg-zinc-800 active:scale-[0.98]"
              >
                {isAuthenticated ? <Plus className="h-4 w-4 text-[#c8f044]" /> : <LogIn className="h-4 w-4" />}
                {isAuthenticated ? tr("Publică un proiect", "Publish a project") : tr("Autentificare", "Sign in")}
              </Link>
            </div>
          )}

          {/* Stare fără rezultate la căutare */}
          {!isLoading && hasProjects && !hasFilteredProjects && (
            <div className="flex flex-col items-center justify-center rounded-2xl sm:rounded-3xl border border-dashed border-zinc-300 dark:border-white/10 bg-white dark:bg-[#121215] px-4 py-12 sm:py-20 text-center">
              <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-zinc-100 dark:bg-white/10 text-zinc-400 mb-3">
                <Search className="h-5 w-5" />
              </div>
              <h3 className="text-sm sm:text-base font-extrabold text-zinc-950 dark:text-zinc-100">
                {tr("Niciun rezultat găsit", "No results found")}
              </h3>
              <p className="mt-1 max-w-md text-xs text-zinc-500 dark:text-zinc-400">
                {tr("Încearcă să schimbi termenul de căutare sau selectează categoria „Toate”.", "Try changing your search or choose the ‘All’ category.")}
              </p>
            </div>
          )}

          {/* Grid Proiecte Responsiv */}
          {!isLoading && hasFilteredProjects && (
            <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />

      <style>{`
        @keyframes skeletonPulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 0.9; }
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}

// ------------------------------------------------------------------------
// PROJECT CARD (Optimizat Mobil)
// ------------------------------------------------------------------------

const DIFFICULTY_STYLES: Record<string, string> = {
  "Începător": "bg-emerald-500/10 text-emerald-700 border-emerald-200 dark:text-emerald-300 dark:border-emerald-400/25 ",
  Intermediar: "bg-amber-500/10 text-amber-800 border-amber-200 dark:text-amber-300 dark:border-amber-400/25 ",
  Avansat: "bg-rose-500/10 text-rose-700 border-rose-200 dark:text-rose-300 dark:border-rose-400/25 ",
};

function ProjectCard({ project, index }: { project: any; index: number }) {
  const [showCode, setShowCode] = useState(false);
  const reduceMotion = useReducedMotion();
  const router = useRouter();
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;

  const authorTarget = project.profiles?.username || project.user_id || null;

  const handleAuthorClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (authorTarget) {
      router.push(`/profile/${authorTarget}`);
    }
  };

  const creatorLabel: string = project.profiles?.username ||
    (project.user_id ? `Maker #${project.user_id.slice(0, 6)}` : "Creator Reznex");

  const createdAt = project.created_at
    ? new Date(project.created_at).toLocaleDateString(locale === "en" ? "en-US" : "ro-RO", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : null;

  const difficulty: string | undefined = project.difficulty;
  const duration: string | undefined = project.duration;
  const materials: string[] = Array.isArray(project.materials)
    ? project.materials
    : [];
  const code: string | undefined = project.code;

  return (
    <motion.article
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          opacity: { duration: 0.32, ease: [0.22, 1, 0.36, 1], delay: Math.min(index, 8) * 0.025 },
          y: { type: "spring", bounce: 0, duration: 0.4, delay: Math.min(index, 8) * 0.025 },
        }}
        whileHover={reduceMotion ? undefined : { y: -2, transition: { type: "spring", bounce: 0, duration: 0.4 } }}
        className="group/card flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-[0_4px_20px_rgba(24,24,27,0.035)] transition-[box-shadow,border-color] duration-200 ease-out [@media(hover:hover)]:hover:border-zinc-300 [@media(hover:hover)]:hover:shadow-[0_10px_30px_rgba(24,24,27,0.075)] sm:rounded-3xl dark:border-white/10 dark:bg-zinc-900"
      >
        {/* Imaginea de copertă */}
        <Link href={`/projects/${project.slug}`} aria-label={tr(`Deschide proiectul ${project.title}`, `Open ${project.title}`)} className="group relative block h-44 w-full shrink-0 overflow-hidden bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#facc15] sm:h-48 dark:bg-zinc-800">
          <ImageWithFallback
            src={project.image_url}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-[600ms] ease-out [@media(hover:hover)]:group-hover:scale-[1.025] motion-reduce:transition-none"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />

          {difficulty && (
            <span
              className={`absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-black tracking-wide shadow-xs backdrop-blur-md ${
                DIFFICULTY_STYLES[difficulty] ||
                "border-zinc-200 bg-white/90 text-zinc-800 dark:border-white/10 dark:bg-zinc-900/90 dark:text-zinc-200 "
              }`}
            >
              <Gauge className="h-3 w-3" />
              {locale === "en" ? ({ "Începător": "Beginner", "Intermediar": "Intermediate", "Avansat": "Advanced" } as Record<string, string>)[difficulty] || difficulty : difficulty}
            </span>
          )}

          {project.category && (
            <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white/90 backdrop-blur-md px-2 py-0.5 text-[10px] font-black text-zinc-900 shadow-xs dark:border-white/10 dark:bg-zinc-900/90 dark:text-zinc-100">
              <Tag className="h-3 w-3 text-amber-600 dark:text-amber-300 " />
              {project.category}
            </span>
          )}
        </Link>

        {/* Conținutul cardului */}
        <div className="flex flex-1 flex-col justify-between p-4 sm:p-5 space-y-3.5">
          <div className="space-y-2.5">
            <h3 className="text-[17px] font-semibold leading-[1.2] tracking-[-0.02em] text-zinc-950 transition-colors duration-200 group-hover/card:text-zinc-700 dark:text-zinc-100 dark:group-hover/card:text-zinc-200">
              <Link href={`/projects/${project.slug}`} className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8f044]">{project.title}</Link>
            </h3>

            <p className="line-clamp-2 min-h-[40px] text-[14px] font-normal leading-[1.45] text-zinc-600 dark:text-zinc-400">
              {project.description}
            </p>

            {/* Metadate */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-medium text-zinc-500 border-t border-zinc-100 pt-2.5 dark:text-zinc-400 dark:border-white/10">
              {authorTarget ? (
                <button
                  type="button"
                  onClick={handleAuthorClick}
                  className="inline-flex items-center gap-1.5 text-zinc-900 hover:text-amber-600 font-extrabold px-2 py-0.5 rounded-lg hover:bg-amber-50 border border-transparent hover:border-amber-200 transition-all cursor-pointer z-10 relative dark:text-zinc-100 dark:hover:text-amber-300 dark:hover:bg-amber-950/30 dark:hover:border-amber-400/25 "
                  title={tr(`Vezi profilul lui ${creatorLabel}`, `View ${creatorLabel}'s profile`)}
                >
                  {project.profiles?.avatar_url ? (
                    <img src={project.profiles.avatar_url} alt={creatorLabel} className="h-4 w-4 rounded-full object-cover shrink-0 ring-1 ring-zinc-200" />
                  ) : <User className="h-3.5 w-3.5 shrink-0 text-amber-500" />}
                  <span className="truncate max-w-[100px]">{creatorLabel}</span>
                  <span className="text-[9px] font-black text-amber-800 bg-amber-100/80 px-1 py-0.2 rounded shrink-0 dark:text-amber-300 dark:bg-amber-950/30 ">{tr("Vezi Profil", "View profile")}</span>
                </button>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-extrabold text-zinc-600 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-400">
                  <User className="h-3.5 w-3.5 text-zinc-400" />
                  {creatorLabel}
                </span>
              )}
              {createdAt && (
                <span className="inline-flex items-center gap-1">
                  <CalendarDays className="h-3 w-3" />
                  {createdAt}
                </span>
              )}
              {duration && (
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {duration}
                </span>
              )}
            </div>

            {/* Materiale */}
            {materials.length > 0 && (
              <div className="pt-0.5">
                <div className="flex flex-wrap gap-1">
                  {materials.slice(0, 3).map((material, i) => (
                    <span
                      key={`${material}-${i}`}
                      className="rounded-md border border-zinc-200/80 bg-zinc-50 px-1.5 py-0.5 text-[10px] font-bold text-zinc-600 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-400"
                    >
                      {material}
                    </span>
                  ))}
                  {materials.length > 3 && (
                    <span className="text-[10px] font-bold text-zinc-400 self-center pl-0.5">
                      +{materials.length - 3}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Secțiunea de cod */}
          {code && (
            <div
              className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950 text-white shadow-xs dark:border-white/10"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
            >
              <button
                type="button"
                onClick={() => setShowCode((v) => !v)}
                className="flex w-full items-center justify-between gap-2 bg-zinc-900/90 px-3 py-2 text-[11px] font-extrabold text-zinc-300 hover:text-white transition"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Code2 className="h-3.5 w-3.5 text-[#c8f044]" />
                  {showCode ? tr("Ascunde codul", "Hide code") : tr("Vezi cod", "View code")}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-zinc-400 transition-transform duration-300 ${
                    showCode ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  showCode ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <pre className="max-h-40 overflow-auto p-2.5 font-mono text-[10px] leading-relaxed text-zinc-300 border-t border-zinc-800/80">
                    <code>{code}</code>
                  </pre>
                </div>
              </div>
            </div>
          )}
          <div className="mt-auto flex items-center justify-between gap-3 border-t border-zinc-100 pt-3 dark:border-white/10">
            <span className="inline-flex min-w-0 items-center gap-1.5 text-[10px] font-bold text-zinc-500 dark:text-zinc-400">
              <Code2 className={`h-3.5 w-3.5 shrink-0 ${code ? "text-amber-600 dark:text-amber-300 " : "text-zinc-400"}`} />
              <span className="truncate">{code ? tr("Cod sursă inclus", "Code snippet included") : tr("Fără fragment de cod", "No code snippet")}</span>
            </span>
            <Link href={`/projects/${project.slug}`} className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#f5f5f7] px-3 py-2 text-[11px] font-semibold text-zinc-900 transition-colors hover:bg-[#ececef] group-hover/card:bg-[#f0f2e8] active:scale-[0.98] motion-reduce:transition-none dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-900 dark:group-hover/card:bg-zinc-900">
              {tr("Vezi proiectul", "View project")}
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>
    </motion.article>
  );
}

function ProjectCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white p-3.5 sm:p-4 shadow-xs dark:border-white/10 dark:bg-zinc-900">
      <div
        className="h-40 sm:h-44 w-full rounded-xl sm:rounded-2xl bg-zinc-200/60 dark:bg-zinc-800/60"
        style={{ animation: "skeletonPulse 1.5s ease-in-out infinite" }}
      />
      <div className="flex flex-col gap-2.5 pt-3.5">
        <div
          className="h-4 w-3/4 rounded-md bg-zinc-200/80 dark:bg-zinc-800/80"
          style={{ animation: "skeletonPulse 1.5s ease-in-out infinite" }}
        />
        <div
          className="h-3 w-full rounded-md bg-zinc-200/60 dark:bg-zinc-800/60"
          style={{ animation: "skeletonPulse 1.5s ease-in-out infinite" }}
        />
        <div
          className="h-3 w-2/3 rounded-md bg-zinc-200/60 dark:bg-zinc-800/60"
          style={{ animation: "skeletonPulse 1.5s ease-in-out infinite" }}
        />
      </div>
    </div>
  );
}

// ------------------------------------------------------------------------
// CHIP INPUT
// ------------------------------------------------------------------------
