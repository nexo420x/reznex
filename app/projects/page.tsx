"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MotionConfig, motion, type Variants } from "framer-motion";
import { Inter } from "next/font/google";
import { CircuitBoard, Search } from "lucide-react";
import { supabase } from "@/lib/supabase";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import HeroTraces from "@/components/HeroTraces";
import AuthActionLink from "@/components/AuthActionLink";
import { ProjectCard, ProjectCardSkeleton } from "@/components/ProjectCard";
import { useAuth } from "@/context/AuthContext";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import { useContentTranslations } from "@/lib/use-content-translations";
import { translatedStringArray } from "@/lib/localized-content";
import { CATEGORIES, categoryLabel } from "@/lib/projects-shared";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* Projects shown per "page". Keeps the first screen light and the scroll short. */
const PAGE_SIZE = 12;

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950";

const PRIMARY_BTN =
  "inline-flex h-12 items-center justify-center rounded-full bg-[#facc15] px-7 text-[15px] font-semibold tracking-[-0.01em] text-zinc-950 " +
  "transition-[transform,background-color] duration-200 ease-out active:scale-[0.97] active:duration-75 " +
  "[@media(hover:hover)]:hover:bg-[#eab308] " +
  FOCUS;

const SOFT_BTN =
  "inline-flex h-11 items-center justify-center rounded-full bg-[#f5f5f7] px-6 text-[15px] font-semibold text-zinc-950  dark:bg-zinc-900 dark:text-zinc-100 " +
  "transition-[transform,background-color] duration-150 ease-out active:scale-[0.97] active:duration-75 " +
  "[@media(hover:hover)]:hover:bg-[#e8e8ed]  dark:[@media(hover:hover)]:hover:bg-zinc-800 " +
  FOCUS;

const heroContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

const heroItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

export default function ProjectsPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => (locale === "en" ? en : ro);
  const { user } = useAuth();
  const router = useRouter();
  const isAuthenticated = !!user;

  const [isLoading, setIsLoading] = useState(true);
  const [projects, setProjects] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>("Toate");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  /* Old links (/projects?new=1#new-project) keep working: they land on the new page. */
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("new") === "1") {
      router.replace("/projects/new");
    }
  }, [router]);

  const projectTranslations = useContentTranslations(
    "projects",
    projects.map((project) => project.id),
    locale
  );

  const localizedProjects = useMemo(
    () =>
      projects.map((project) => {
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
      }),
    [projects, projectTranslations]
  );

  const fetchProjects = useCallback(async () => {
    setIsLoading(true);
    try {
      const { data: rows, error } = await supabase
        .from("projects")
        .select(
          "id, slug, title, description, image_url, user_id, created_at, category, difficulty, duration, code, materials, electronic_components"
        )
        .order("created_at", { ascending: false });
      if (error) throw error;

      const list = rows || [];
      const authorIds = [...new Set(list.map((project) => project.user_id).filter(Boolean))];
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
          profiles.set(profile.id, { username: profile.username, avatar_url: profile.avatar_url });
        }
      }
      setProjects(
        list.map((project) => ({
          ...project,
          profiles: project.user_id ? profiles.get(project.user_id) || null : null,
        }))
      );
    } catch (error) {
      console.error("Eroare la preluarea proiectelor:", error instanceof Error ? error.message : error);
      setProjects([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  /* A new search or category starts from the first page again. */
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [query, activeCategory]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return localizedProjects.filter((project) => {
      const matchesQuery =
        !q ||
        project.title?.toLowerCase().includes(q) ||
        project.description?.toLowerCase().includes(q) ||
        (Array.isArray(project.materials) && project.materials.some((m: string) => m.toLowerCase().includes(q))) ||
        (Array.isArray(project.electronic_components) &&
          project.electronic_components.some((c: string) => c.toLowerCase().includes(q)));
      const matchesCategory = activeCategory === "Toate" || project.category === activeCategory;
      return matchesQuery && matchesCategory;
    });
  }, [localizedProjects, query, activeCategory]);

  const placeholderCards = useMemo(() => Array.from({ length: 6 }), []);
  const hasProjects = projects.length > 0;
  const hasFilteredProjects = filteredProjects.length > 0;

  const visibleProjects = filteredProjects.slice(0, visibleCount);
  const remaining = filteredProjects.length - visibleProjects.length;

  const publishLabel = t("projects.publish", "Publică un proiect");

  const countLabel =
    locale === "en"
      ? `${visibleProjects.length} of ${filteredProjects.length} ${filteredProjects.length === 1 ? "project" : "projects"}`
      : `${visibleProjects.length} din ${filteredProjects.length} ${filteredProjects.length === 1 ? "proiect" : "proiecte"}`;

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`${inter.variable} flex min-h-screen flex-col overflow-x-clip bg-[#fbfbfd] dark:bg-[#09090b] text-zinc-950 dark:text-zinc-100 antialiased selection:bg-[#facc15] selection:text-black`}
        style={{
          fontFamily: "var(--font-sans), -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
        }}
      >
        <Navbar />

        <main className="flex-1">
          {/* Hero: tighter on phones so the projects start sooner */}
          <section className="relative isolate overflow-hidden px-5 pb-8 pt-28 text-center sm:px-8 sm:pb-16 sm:pt-40">
            <HeroTraces />

            <motion.div
              variants={heroContainer}
              initial="hidden"
              animate="visible"
              className="mx-auto flex max-w-4xl flex-col items-center"
            >
              <motion.h1
                variants={heroItem}
                className="[font-size:clamp(2.25rem,6.5vw,4.5rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-zinc-950 dark:text-white [text-wrap:balance]"
              >
                {t("projects.title", "Proiecte hardware & embedded")}
              </motion.h1>

              <motion.p
                variants={heroItem}
                className="mt-4 max-w-[38rem] text-[clamp(1rem,2vw,1.25rem)] leading-[1.5] text-zinc-600 dark:text-zinc-400 [text-wrap:pretty] sm:mt-6"
              >
                {t(
                  "projects.description",
                  "Explorează scheme electronice, cod sursă și prototipuri realizate de comunitate. Sisteme IoT, ESP32, Arduino, PCB-uri custom și robotică."
                )}
              </motion.p>

              <motion.div variants={heroItem} className="mt-7 flex flex-col items-center gap-3 sm:mt-10 sm:gap-4">
                {isAuthenticated ? (
                  <Link href="/projects/new" className={PRIMARY_BTN}>
                    {publishLabel}
                  </Link>
                ) : (
                  <AuthActionLink next="/projects/new" intent="publish" className={PRIMARY_BTN}>
                    {tr("Publică primul tău proiect", "Share your first project")}
                  </AuthActionLink>
                )}
                {!isAuthenticated && (
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    {tr(
                      "Pornește de la zero sau importă din GitHub. Cont gratuit, fără card.",
                      "Start from scratch or import from GitHub. Free account, no card."
                    )}
                  </p>
                )}
              </motion.div>
            </motion.div>
          </section>

          <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
            {isAuthenticated && <nav aria-label={t("wip.projects", "Proiecte")} className="mx-auto mb-7 flex w-fit gap-1 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-transparent dark:border-white/10 p-1 text-sm font-medium">
              <Link href="/projects" aria-current="page" className="rounded-full bg-white dark:bg-[#18181b] text-zinc-950 dark:text-white px-5 py-2.5 shadow-sm">{t("wip.projects", "Proiecte")}</Link>
              <Link href="/projects/wip" className="rounded-full px-5 py-2.5 text-zinc-600 dark:text-zinc-400 hover:bg-white dark:hover:bg-zinc-800">{t("wip.nav", "În lucru")}</Link>
            </nav>}
            {/* Search + categories */}
            <div className="mb-6 space-y-4 sm:mb-10 sm:space-y-5">
              <div className="relative mx-auto max-w-xl">
                <label htmlFor="projects-search" className="sr-only">
                  {tr("Caută proiecte", "Search projects")}
                </label>
                <Search
                  size={18}
                  strokeWidth={2}
                  className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-400"
                  aria-hidden="true"
                />
                <input
                  id="projects-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t("projects.search", "Caută proiecte, senzori, ESP32...")}
                  className="h-12 w-full rounded-full bg-[#f5f5f7] dark:bg-[#121215] border border-transparent dark:border-white/10 pl-12 pr-5 text-base font-medium text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 transition-shadow duration-150 focus:outline-none focus:ring-2 focus:ring-zinc-950 dark:focus:ring-amber-400"
                  suppressHydrationWarning
                />
              </div>

              <div
                role="group"
                aria-label={tr("Filtrează după categorie", "Filter by category")}
                className="-mx-5 flex overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                <div className="mx-auto flex gap-2">
                  {CATEGORIES.map((category) => {
                    const active = category === activeCategory;
                    return (
                      <button
                        key={category}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setActiveCategory(category)}
                        className={[
                          "h-10 shrink-0 whitespace-nowrap rounded-full px-4 text-[14px] font-semibold",
                          "transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.96] active:duration-75",
                          active
                            ? "bg-zinc-950 text-white dark:bg-amber-400 dark:text-black shadow-xs"
                            : "bg-[#f5f5f7] text-zinc-700 dark:bg-[#121215] dark:text-zinc-300 dark:border dark:border-white/[0.08] [@media(hover:hover)]:hover:bg-[#e8e8ed] dark:[@media(hover:hover)]:hover:bg-[#1c1c22]",
                          FOCUS,
                        ].join(" ")}
                      >
                        {categoryLabel(locale, category)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {!isLoading && hasFilteredProjects && (
                <p role="status" className="text-center text-sm text-zinc-500 dark:text-zinc-400">
                  {countLabel}
                </p>
              )}
            </div>

            {/* Loading */}
            {isLoading && (
              <div className="grid grid-cols-1 gap-3 pb-20 sm:grid-cols-2 sm:gap-5 sm:pb-32 lg:grid-cols-3">
                {placeholderCards.map((_, index) => (
                  <ProjectCardSkeleton key={index} />
                ))}
              </div>
            )}

            {/* No projects at all */}
            {!isLoading && !hasProjects && (
              <div className="mx-auto mb-20 flex max-w-2xl flex-col items-center rounded-[32px] bg-[#f5f5f7] dark:bg-[#121215] dark:border dark:border-white/[0.08] px-6 py-14 text-center sm:mb-32 sm:py-20">
                <CircuitBoard size={28} strokeWidth={1.75} className="text-zinc-900 dark:text-zinc-100" aria-hidden="true" />
                <h2 className="mt-5 text-[1.5rem] font-semibold leading-[1.15] tracking-[-0.025em] text-zinc-950 dark:text-white">
                  {tr("Niciun proiect publicat încă.", "No projects have been published yet.")}
                </h2>
                <p className="mt-3 max-w-md text-[17px] leading-[1.5] text-zinc-600 dark:text-zinc-400">
                  {isAuthenticated
                    ? tr(
                        "Fii primul maker din comunitate care își publică proiectul.",
                        "Be the first maker in the community to share a project."
                      )
                    : tr(
                        "Autentifică-te pentru a adăuga primul proiect pe platformă.",
                        "Sign in to add the first project to the platform."
                      )}
                </p>
                {isAuthenticated ? (
                  <Link href="/projects/new" className={`${PRIMARY_BTN} mt-8`}>
                    {tr("Adaugă proiect", "Add a project")}
                  </Link>
                ) : (
                  <AuthActionLink next="/projects/new" intent="publish" className={`${PRIMARY_BTN} mt-8`}>
                    {tr("Intră în cont", "Sign in")}
                  </AuthActionLink>
                )}
              </div>
            )}

            {/* No results for the current filters */}
            {!isLoading && hasProjects && !hasFilteredProjects && (
              <div className="pb-20 pt-10 text-center sm:pb-32 sm:pt-16" role="status">
                <p className="text-[17px] font-medium text-zinc-600 dark:text-zinc-400">
                  {tr(
                    "Niciun rezultat. Schimbă termenul de căutare sau alege categoria „Toate”.",
                    "No results. Change your search or choose the “All” category."
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveCategory("Toate");
                  }}
                  className={`mt-5 inline-flex h-11 items-center rounded-full bg-zinc-950 dark:bg-white px-6 text-[15px] font-semibold text-white dark:text-zinc-950 transition-transform duration-150 active:scale-[0.97] active:duration-75 ${FOCUS}`}
                >
                  {tr("Resetează filtrele", "Reset filters")}
                </button>
              </div>
            )}

            {/* List on phones, grid from sm up */}
            {!isLoading && hasFilteredProjects && (
              <div className="pb-20 sm:pb-32">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                  {visibleProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </div>

                {remaining > 0 && (
                  <div className="mt-8 flex justify-center sm:mt-12">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                      className={SOFT_BTN}
                    >
                      {tr(
                        `Arată încă ${Math.min(PAGE_SIZE, remaining)}`,
                        `Show ${Math.min(PAGE_SIZE, remaining)} more`
                      )}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
