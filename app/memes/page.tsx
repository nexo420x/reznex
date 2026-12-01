"use client";
import { uploadVerifiedFile } from "@/lib/upload-client";

import { supabase } from "@/lib/supabase";
import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion, type Variants } from "framer-motion";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import { useConfirm } from "@/components/ConfirmDialog";
import { useToast } from "@/context/ToastContext";
import { prefetchContentTranslation, useContentTranslations } from "@/lib/use-content-translations";
import {
  Search, Plus, LogIn, UserPlus, ImagePlus, X, Smile, ShieldAlert, ImageOff, User, Loader2, Trash2, Bot, Ban,
  Copyright, Cpu, ShieldCheck, Code2, Terminal, Radio, PenTool, Check, AlertCircle, ThumbsUp,
} from "lucide-react";

const CATEGORIES = ["Toate", "Hardware", "Cybersecurity", "Programming", "Linux", "IoT"];

const PRESET_TOPICS = [
  { id: "Hardware", label: "Hardware & PC Building", icon: Cpu },
  { id: "Cybersecurity", label: "Cybersecurity & InfoSec", icon: ShieldCheck },
  { id: "Programming", label: "Programming & Code", icon: Code2 },
  { id: "Linux", label: "Linux & SysAdmin", icon: Terminal },
  { id: "IoT", label: "IoT & Embedded", icon: Radio },
  { id: "Custom", label: "Altul...", icon: PenTool },
];

const MEMES_BUCKET = "meme-images";
const MAX_IMAGE_SIZE_MB = 8;

/* Tokens: pagină #fbfbfd, suprafețe #f5f5f7, galben doar pentru acțiunea principală. */
const APPLE_EASE: [number, number, number, number] = [0.28, 0.11, 0.32, 1];
const EASE = "ease-[cubic-bezier(0.28,0.11,0.32,1)]";
const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950";
const PRESS = `transition-[transform,background-color,box-shadow,color] duration-200 ${EASE} active:scale-[0.97] active:duration-75`;
const PRIMARY_BTN = `inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#facc15] px-7 text-[15px] font-medium tracking-[-0.01em] text-zinc-950 [@media(hover:hover)]:hover:bg-[#eab308] ${PRESS} ${FOCUS}`;
const INPUT = "w-full rounded-2xl bg-[#f5f5f7] dark:bg-[#18181b] px-4 text-[15px] text-zinc-950 dark:text-white outline-none transition-[background-color,box-shadow] duration-200 placeholder:text-zinc-400 focus:bg-white dark:bg-[#121215] focus:ring-2 focus:ring-zinc-950 dark:placeholder:text-zinc-400 dark:focus:bg-zinc-900 ";
const LABEL = "mb-2 block text-[13px] font-semibold tracking-[-0.01em] text-zinc-900 dark:text-zinc-100 ";

const heroContainer: Variants = { hidden: {}, visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } } };
const heroItem: Variants = { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: APPLE_EASE } } };

function ImageWithFallback({ src, alt, className }: { src?: string | null; alt: string; className?: string }) {
  const { locale } = useLocale();
  const [broken, setBroken] = useState(false);

  if (!src || broken) {
    return (
      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-[#f5f5f7] dark:bg-[#18181b] p-4 text-center text-zinc-400">
        <ImageOff className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
        <span className="text-[13px] font-medium">{locale === "en" ? "Image unavailable" : "Imagine indisponibilă"}</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} loading="lazy" className={className} onError={() => setBroken(true)} />
  );
}

export default function MemesPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => (locale === "en" ? en : ro);
  const { user } = useAuth();
  const isAuthenticated = !!user;

  const [isLoading, setIsLoading] = useState(true);
  const [memes, setMemes] = useState<any[]>([]);
  const memeTranslations = useContentTranslations("memes", memes.map((meme) => meme.id), locale);
  const localizedMemes = memes.map((meme) => ({
    ...meme,
    title: memeTranslations[String(meme.id)]?.title || meme.title,
    category: memeTranslations[String(meme.id)]?.category || meme.category,
  }));
  const [votedMemes, setVotedMemes] = useState<Set<string>>(new Set());
  const [activeCategory, setActiveCategory] = useState("Toate");
  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);

  const fetchMemes = useCallback(async () => {
    setIsLoading(true);

    const { data, error } = await supabase
      .from("memes")
      .select(`
        *,
        profiles:public_profiles!memes_user_id_fkey (
          username,
          avatar_url
        )
      `)
      .order("created_at", { ascending: false });

    let fetchedMemes = data || [];

    if (error) {
      const { data: fallbackData } = await supabase.from("memes").select("*").order("created_at", { ascending: false });
      fetchedMemes = fallbackData || [];
    }

    setMemes(fetchedMemes);

    if (user?.id) {
      const { data: votesData } = await supabase.from("meme_votes").select("meme_id").eq("user_id", user.id);
      if (votesData) setVotedMemes(new Set(votesData.map((v) => v.meme_id)));
    }

    setIsLoading(false);
  }, [user?.id]);

  useEffect(() => {
    fetchMemes();
  }, [fetchMemes]);

  const filteredMemes = localizedMemes.filter((meme) => {
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      meme.title?.toLowerCase().includes(q) ||
      meme.category?.toLowerCase().includes(q) ||
      meme.tags?.some((tag: string) => tag.toLowerCase().includes(q));
    const matchesCategory = activeCategory === "Toate" || meme.category === activeCategory;
    return matchesQuery && matchesCategory;
  });

  const rules = [
    {
      Icon: Bot,
      title: tr("Moderare automată AI", "Automated AI moderation"),
      text: tr("Toate imaginile încărcate sunt filtrate în timp real prin Inteligența Artificială. Conținutul obscen, explicit sau violent este blocat automat înainte de publicare.", "Uploaded images are screened in real time by AI. Obscene, explicit, or violent content is blocked before it can be posted."),
    },
    {
      Icon: Copyright,
      title: tr("Drepturi de autor și respect", "Copyright & respect"),
      text: tr("Este interzisă încărcarea de materiale protejate de copyright fără drept de distribuție, date personale ale altor persoane (doxxing) sau conținut ce îndeamnă la ură și hărțuire.", "Do not upload copyrighted material you do not have permission to share, someone else’s personal information (doxxing), or content that promotes hate or harassment."),
    },
    {
      Icon: Ban,
      title: tr("Sancțiuni: suspendare definitivă", "Enforcement: permanent suspension"),
      text: tr("Încercările repetate de a ocoli filtrele de siguranță sau publicarea de conținut neadecvat vor atrage suspendarea definitivă a contului Reznex și blocarea adresei IP.", "Repeated attempts to bypass safety filters or post inappropriate content may result in permanent suspension of your Reznex account and an IP block."),
    },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="flex min-h-screen flex-col bg-[#fbfbfd] text-zinc-950 dark:text-white antialiased selection:bg-[#facc15] selection:text-black dark:bg-zinc-900 "
        style={{ fontFamily: "-apple-system, BlinkMacSystemFont, var(--font-sans), 'Segoe UI', system-ui, sans-serif" }}
      >
        <Navbar />

        <main className="flex-1 overflow-x-clip pb-24 sm:pb-32">
          <section className="px-5 pb-12 pt-32 text-center sm:px-8 sm:pb-16 sm:pt-44">
            <motion.div variants={heroContainer} initial="hidden" animate="visible" className="mx-auto flex max-w-4xl flex-col items-center">
              <motion.p variants={heroItem} className="text-[15px] font-semibold tracking-[-0.01em] text-zinc-500 dark:text-zinc-400 ">
                {tr("Centrul de divertisment Reznex", "Reznex entertainment hub")}
              </motion.p>
              <motion.h1 variants={heroItem} className="mt-3 [font-size:clamp(2.5rem,7vw,5rem)] font-semibold leading-[1.04] tracking-[-0.04em] [text-wrap:balance]">
                {t("memes.title", "Cele mai bune glume IT.")}
                <span className="block text-zinc-400">{tr("Toate într-un singur loc.", "All in one place.")}</span>
              </motion.h1>
              <motion.p variants={heroItem} className="mt-6 max-w-[34rem] [font-size:clamp(1.0625rem,2vw,1.25rem)] leading-[1.5] text-zinc-600 dark:text-zinc-400 [text-wrap:pretty]">
                {t("memes.description", "Platformă dedicată umorului din tehnologie. Explorează glume despre hardware, bug-uri, rețele și securitate cibernetică sau publică propriul tau meme.")}
              </motion.p>
              <motion.div variants={heroItem} className="mt-9">
                <button type="button" aria-expanded={showForm} onClick={() => setShowForm((v) => !v)} className={PRIMARY_BTN}>
                  {showForm ? <X size={17} strokeWidth={2} aria-hidden="true" /> : <Plus size={17} strokeWidth={2} aria-hidden="true" />}
                  {showForm ? tr("Închide formularul", "Close form") : tr("Adaugă un meme", "Post a meme")}
                </button>
              </motion.div>
            </motion.div>
          </section>

          <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
            <AnimatePresence initial={false}>
              {showForm && (
                <motion.div
                  key="panel"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.45, ease: APPLE_EASE }}
                  className="mb-14"
                >
                  {isAuthenticated ? (
                    <NewMemeForm onCancel={() => setShowForm(false)} onMemeCreated={fetchMemes} />
                  ) : (
                    <div className="mx-auto max-w-2xl rounded-[32px] bg-[#f5f5f7] dark:bg-[#18181b] p-8 text-center sm:p-12">
                      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white dark:bg-[#121215] text-zinc-900 shadow-[0_1px_2px_rgba(0,0,0,0.06)] dark:text-zinc-100">
                        <ShieldAlert size={22} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <h2 className="mt-5 text-[1.5rem] font-semibold tracking-[-0.03em]">{tr("Trebuie să fii autentificat", "Sign in to continue")}</h2>
                      <p className="mx-auto mt-2 max-w-md text-[16px] leading-[1.5] text-zinc-600 dark:text-zinc-400">
                        {tr("Doar membrii comunității Reznex pot publica conținut. Intră în contul tău sau înregistrează-te gratuit.", "Only Reznex members can post. Sign in or create a free account to share a meme.")}
                      </p>
                      <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        <Link href="/register" className={PRIMARY_BTN}>
                          <UserPlus size={17} aria-hidden="true" />
                          {tr("Creează cont", "Create account")}
                        </Link>
                        <Link href="/login" className={`inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white dark:bg-[#121215] px-7 text-[15px] font-medium text-zinc-950 dark:text-white ring-1 ring-zinc-950/[0.08] [@media(hover:hover)]:hover:bg-zinc-50  dark:[@media(hover:hover)]:hover:bg-zinc-800 ${PRESS} ${FOCUS}`}>
                          <LogIn size={17} aria-hidden="true" />
                          {tr("Autentificare", "Sign in")}
                        </Link>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Căutare + categorii */}
            <div className="mb-10 flex flex-col items-center gap-5">
              <div className="relative w-full max-w-xl">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-zinc-400" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label={tr("Caută un meme", "Search memes")}
                  placeholder={t("memes.search", "Caută un meme (ex: Portofoliu, AI, Scanner, Linux)...")}
                  className={`${INPUT} h-12 pl-11 pr-5`}
                />
              </div>

              <div role="group" aria-label={tr("Categorii", "Categories")} className="no-scrollbar -mx-5 flex max-w-full items-center gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
                {CATEGORIES.map((category) => {
                  const active = category === activeCategory;
                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setActiveCategory(category)}
                      className={`h-9 shrink-0 rounded-full px-4 text-[14px] font-medium ${PRESS} ${FOCUS} ${active ? "bg-zinc-950 text-white" : "bg-[#f5f5f7] dark:bg-[#18181b] text-zinc-700 [@media(hover:hover)]:hover:bg-[#ebebef] dark:text-zinc-200  dark:[@media(hover:hover)]:hover:bg-zinc-800 "}`}
                    >
                      {category === "Toate" && locale === "en" ? "All" : category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Galerie masonry */}
            {isLoading ? (
              <div role="status" aria-label={tr("Se încarcă", "Loading")} className="columns-1 gap-5 sm:columns-2 lg:columns-3">
                {[18, 26, 14, 22, 16, 24].map((h, i) => (
                  <div key={i} style={{ height: `${h}rem` }} className="mb-5 animate-pulse break-inside-avoid rounded-[28px] bg-[#f5f5f7] dark:bg-[#18181b] motion-reduce:animate-none" />
                ))}
              </div>
            ) : filteredMemes.length > 0 ? (
              <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
                {filteredMemes.map((meme, i) => (
                  <MemeCard key={meme.id} meme={meme} index={i} isVoted={votedMemes.has(meme.id)} currentUserId={user?.id} onDeleted={fetchMemes} />
                ))}
              </div>
            ) : (
              <div className="mx-auto flex max-w-xl flex-col items-center rounded-[32px] bg-[#f5f5f7] dark:bg-[#18181b] px-8 py-16 text-center">
                <Smile className="h-10 w-10 text-zinc-400" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-4 text-[1.375rem] font-semibold tracking-[-0.025em]">{tr("Niciun meme găsit", "No memes found")}</h3>
                <p className="mt-2 text-[16px] leading-[1.5] text-zinc-600 dark:text-zinc-400">
                  {tr("Fii primul care adaugă un meme amuzant în această categorie!", "Be the first to share a funny meme in this category.")}
                </p>
              </div>
            )}

            {/* Reguli: calm, după conținut */}
            <section aria-labelledby="rules-title" className="mt-20 rounded-[32px] bg-[#f5f5f7] dark:bg-[#18181b] p-7 sm:mt-28 sm:rounded-[40px] sm:p-12">
              <h2 id="rules-title" className="max-w-2xl text-[clamp(1.5rem,2.8vw,2rem)] font-semibold leading-[1.15] tracking-[-0.03em] [text-wrap:balance]">
                {tr("Codul de conduită și regulamentul de publicare Reznex", "Reznex community code & posting rules")}
              </h2>
              <p className="mt-3 max-w-xl text-[16px] leading-[1.5] text-zinc-600 dark:text-zinc-400">
                {tr("Respectarea normelor comunității este obligatorie pentru toți membrii platformei.", "Everyone who posts on Reznex must follow these community rules.")}
              </p>
              <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
                {rules.map(({ Icon, title, text }) => (
                  <div key={title}>
                    <span className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-white dark:bg-[#121215] text-zinc-900 shadow-[0_1px_2px_rgba(0,0,0,0.05)] dark:text-zinc-100">
                      <Icon size={19} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-[17px] font-semibold tracking-[-0.015em]">{title}</h3>
                    <p className="mt-1.5 text-[15px] leading-[1.5] text-zinc-600 dark:text-zinc-400">{text}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

function MemeCard({
  meme,
  index,
  isVoted: initialVoted,
  currentUserId,
  onDeleted,
}: {
  meme: any;
  index: number;
  isVoted: boolean;
  currentUserId?: string;
  onDeleted: () => void;
}) {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => (locale === "en" ? en : ro);
  const confirm = useConfirm();
  const toast = useToast();
  const [likesCount, setLikesCount] = useState(meme.likes_count || 0);
  const [voted, setVoted] = useState(initialVoted);
  const [isVoting, setIsVoting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Re-sincronizează starea locală de vot și numărul de like-uri când se schimbă datele din părinte
  useEffect(() => {
    setVoted(initialVoted);
    setLikesCount(meme.likes_count || 0);
  }, [initialVoted, meme.likes_count]);

  const isOwner = currentUserId && meme.user_id === currentUserId;
  const creatorLabel = meme.profiles?.username || meme.author_name || `Maker #${meme.user_id?.slice(0, 6) || "Anon"}`;
  const createdAt = meme.created_at
    ? new Date(meme.created_at).toLocaleDateString(locale === "en" ? "en-US" : "ro-RO", { day: "numeric", month: "short" })
    : null;

  async function handleToggleVote() {
    if (!currentUserId) {
      toast.info(tr("Trebuie să fii autentificat pentru a vota o memă.", "Sign in to vote on a meme."));
      return;
    }
    if (isVoting) return;
    setIsVoting(true);

    const nextVoted = !voted;
    const newCount = nextVoted ? likesCount + 1 : Math.max(0, likesCount - 1);

    // Optimistic UI update
    setVoted(nextVoted);
    setLikesCount(newCount);

    try {
      if (nextVoted) {
        const { error } = await supabase.from("meme_votes").insert({ meme_id: meme.id, user_id: currentUserId });
        if (error) throw error;
      } else {
        const { error } = await supabase.from("meme_votes").delete().eq("meme_id", meme.id).eq("user_id", currentUserId);
        if (error) throw error;
      }
    } catch (e) {
      console.error("Eroare vot:", e);
      setVoted(voted);
      setLikesCount(likesCount);
    } finally {
      setIsVoting(false);
    }
  }

  async function handleDelete() {
    const confirmed = await confirm({
      description: tr("Ești sigur că vrei să ștergi acest meme?", "Are you sure you want to delete this meme?"),
      tone: "danger",
    });
    if (!confirmed) return;
    setIsDeleting(true);

    // Cerem înapoi rândurile șterse ca să confirmăm că s-a afectat ceva
    const { data, error } = await supabase.from("memes").delete().eq("id", meme.id).select();

    if (error) {
      toast.error(`${tr("Eroare la ștergere", "Could not delete meme")}: ${error.message}`);
      setIsDeleting(false);
      return;
    }

    // Dacă RLS a blocat ștergerea, data este un tablou gol
    if (!data || data.length === 0) {
      toast.error(tr("Nu ai permisiunea necesară pentru a șterge acest meme.", "You don't have permission to delete this meme."));
      setIsDeleting(false);
      return;
    }

    onDeleted();
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: APPLE_EASE, delay: Math.min(index, 8) * 0.04 }}
      className={`mb-5 break-inside-avoid overflow-hidden rounded-[28px] bg-white dark:bg-[#121215] shadow-[0_1px_2px_rgba(0,0,0,0.04)] ring-1 ring-black/[0.06] dark:ring-white/10 transition-shadow duration-300 ${EASE} [@media(hover:hover)]:hover:shadow-[0_24px_60px_-28px_rgba(24,24,27,0.3)] ${isDeleting ? "opacity-50" : ""}`}
    >
      <div className="bg-[#f5f5f7] dark:bg-[#18181b]">
        <ImageWithFallback src={meme.image_url} alt={meme.title || "Meme"} className="block h-auto w-full" />
      </div>

      <div className="px-5 pb-5 pt-5">
        {meme.category && <p className="text-[13px] font-medium text-zinc-500 dark:text-zinc-400">{meme.category}</p>}
        <h3 className="mt-1 text-[17px] font-semibold leading-[1.3] tracking-[-0.015em] text-zinc-950 dark:text-white [text-wrap:pretty]">{meme.title}</h3>

        <div className="mt-5 flex items-center justify-between gap-3">
          <Link
            href={`/profile/${meme.profiles?.username || meme.user_id}`}
            title={tr(`Vezi profilul lui ${creatorLabel}`, `View ${creatorLabel}'s profile`)}
            className={`group flex min-w-0 items-center gap-2.5 rounded-full ${FOCUS}`}
          >
            {meme.profiles?.avatar_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={meme.profiles.avatar_url} alt="" className="h-8 w-8 shrink-0 rounded-full object-cover ring-1 ring-black/[0.06] dark:ring-white/10" />
            ) : (
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f5f5f7] dark:bg-[#18181b] text-zinc-500 dark:text-zinc-400">
                <User className="h-4 w-4" aria-hidden="true" />
              </span>
            )}
            <span className="min-w-0">
              <span className="block truncate text-[14px] font-medium leading-tight text-zinc-900 group-hover:underline group-hover:underline-offset-2 dark:text-zinc-100">{creatorLabel}</span>
              {createdAt && <span className="block text-[12px] leading-tight text-zinc-500 dark:text-zinc-400">{createdAt}</span>}
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-1.5">
            {isOwner && (
              <button
                type="button"
                onClick={handleDelete}
                disabled={isDeleting}
                aria-label={tr("Șterge meme", "Delete meme")}
                title={tr("Șterge meme", "Delete meme")}
                className={`flex h-9 w-9 items-center justify-center rounded-full text-zinc-400 [@media(hover:hover)]:hover:bg-rose-50 [@media(hover:hover)]:hover:text-rose-600 ${PRESS} ${FOCUS}`}
              >
                {isDeleting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Trash2 className="h-4 w-4" aria-hidden="true" />}
              </button>
            )}
            <button
              type="button"
              onClick={handleToggleVote}
              disabled={isVoting}
              aria-pressed={voted}
              aria-label={tr("Apreciază", "Like")}
              className={`inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[14px] font-medium tabular-nums ${PRESS} ${FOCUS} ${voted ? "bg-[#facc15] text-zinc-950" : "bg-[#f5f5f7] dark:bg-[#18181b] text-zinc-700 [@media(hover:hover)]:hover:bg-[#ebebef] dark:text-zinc-200  dark:[@media(hover:hover)]:hover:bg-zinc-800 "}`}
            >
              <ThumbsUp className={`h-4 w-4 ${voted ? "fill-zinc-950" : ""}`} aria-hidden="true" />
              {likesCount}
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function NewMemeForm({ onCancel, onMemeCreated }: { onCancel: () => void; onMemeCreated: () => void }) {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => (locale === "en" ? en : ro);
  const [title, setTitle] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string>("Hardware");
  const [customTopic, setCustomTopic] = useState<string>("");
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Eliberăm URL-ul de preview când se schimbă sau la demontare
  useEffect(() => () => { if (previewUrl) URL.revokeObjectURL(previewUrl); }, [previewUrl]);

  function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0];
    if (!selected) return;

    if (selected.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
      setError(tr(`Imaginea depășește limita permisă de ${MAX_IMAGE_SIZE_MB}MB.`, `The image exceeds the ${MAX_IMAGE_SIZE_MB} MB size limit.`));
      return;
    }

    setFile(selected);
    setPreviewUrl(URL.createObjectURL(selected));
    setError(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return setError(tr("Titlul sau descrierea meme-ului este obligatoriu.", "A meme title or description is required."));
    if (!file) return setError(tr("Selectează un fișier imagine.", "Choose an image file."));

    const finalCategory = selectedTopic === "Custom" ? customTopic.trim() : selectedTopic;
    if (!finalCategory) return setError(tr("Te rugăm să specifici categoria / tema meme-ului.", "Choose a category or topic for the meme."));

    setIsSubmitting(true);
    setError(null);

    try {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData?.user;

      if (!user) {
        setError(tr("Trebuie să fii autentificat pentru a continua.", "Sign in to continue."));
        setIsSubmitting(false);
        return;
      }

      setStatusMessage(tr("Se încarcă imaginea...", "Uploading image…"));
      const ext = file.name.split(".").pop() || "jpg";
      const path = `${user.id}/meme-${Date.now()}-${Math.random().toString(36).substring(2, 7)}.${ext}`;

      const { error: uploadError } = await uploadVerifiedFile(MEMES_BUCKET, path, file, { cacheControl: "3600", upsert: false });

      if (uploadError) {
        setError(`${tr("Încărcarea a eșuat", "Image upload failed")}: ${uploadError.message}`);
        setIsSubmitting(false);
        setStatusMessage(null);
        return;
      }

      const { data: publicUrlData } = supabase.storage.from(MEMES_BUCKET).getPublicUrl(path);

      const { data: createdMeme, error: insertError } = await supabase
        .from("memes")
        .insert({ title, category: finalCategory, image_url: publicUrlData.publicUrl, user_id: user.id, likes_count: 0 })
        .select("id")
        .single();

      if (insertError) {
        setError(`${tr("Nu s-a putut salva mema", "Could not save meme")}: ${insertError.message}`);
        setIsSubmitting(false);
        setStatusMessage(null);
        return;
      }

      if (createdMeme?.id) void prefetchContentTranslation("memes", createdMeme.id);

      onMemeCreated();
      onCancel();
    } catch (err: any) {
      setError(`${tr("A apărut o eroare neașteptată", "Something went wrong")}: ${err.message}`);
    } finally {
      setIsSubmitting(false);
      setStatusMessage(null);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-2xl space-y-7 rounded-[32px] bg-white dark:bg-[#121215] p-6 shadow-[0_30px_80px_-40px_rgba(24,24,27,0.25)] ring-1 ring-black/[0.06] dark:ring-white/10 sm:rounded-[40px] sm:p-10"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[13px] font-semibold text-zinc-500 dark:text-zinc-400">{tr("Adaugă conținut", "Post content")}</p>
          <h2 className="mt-1 text-[1.75rem] font-semibold leading-tight tracking-[-0.03em]">{tr("Meme nou", "New meme")}</h2>
        </div>
        <button type="button" onClick={onCancel} aria-label={tr("Închide", "Close")} className={`flex h-9 w-9 items-center justify-center rounded-full bg-[#f5f5f7] dark:bg-[#18181b] text-zinc-600 dark:text-zinc-400 [@media(hover:hover)]:hover:bg-[#ebebef]  dark:[@media(hover:hover)]:hover:bg-zinc-800 ${PRESS} ${FOCUS}`}>
          <X className="h-[18px] w-[18px]" aria-hidden="true" />
        </button>
      </div>

      <div>
        <span className={LABEL}>{tr("Imagine meme", "Meme image")} *</span>
        <div className="relative">
          {previewUrl ? (
            <div className="relative flex items-center justify-center rounded-[24px] bg-[#f5f5f7] dark:bg-[#18181b] p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={previewUrl} alt={tr("Previzualizare", "Preview")} className="max-h-64 rounded-2xl object-contain" />
              <button
                type="button"
                onClick={() => { setFile(null); setPreviewUrl(null); if (fileInputRef.current) fileInputRef.current.value = ""; }}
                aria-label={tr("Elimină imaginea", "Remove image")}
                className={`absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-zinc-950/80 text-white backdrop-blur-md [@media(hover:hover)]:hover:bg-zinc-950 [@media(prefers-reduced-transparency:reduce)]:bg-zinc-950 [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none ${PRESS} ${FOCUS}`}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className={`flex w-full flex-col items-center justify-center gap-1 rounded-[24px] bg-[#f5f5f7] dark:bg-[#18181b] px-6 py-10 text-center [@media(hover:hover)]:hover:bg-[#efeff2]  dark:[@media(hover:hover)]:hover:bg-zinc-800 ${PRESS} ${FOCUS}`}
            >
              <span className="mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-white dark:bg-[#121215] text-zinc-900 shadow-[0_1px_2px_rgba(0,0,0,0.06)] dark:text-zinc-100">
                <ImagePlus className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span className="text-[15px] font-medium text-zinc-900 dark:text-zinc-100">{tr("Apasă pentru a încărca imaginea", "Click to upload an image")}</span>
              <span className="text-[13px] text-zinc-500 dark:text-zinc-400">PNG, JPG, WEBP · max {MAX_IMAGE_SIZE_MB}MB</span>
            </button>
          )}
          <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />
        </div>
      </div>

      <div>
        <label htmlFor="meme-title" className={LABEL}>{tr("Titlu / descriere meme", "Meme title or description")} *</label>
        <input
          id="meme-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={tr("ex: Când uiți un punct și virgulă în producție...", "e.g. When you forget a semicolon in production…")}
          className={`${INPUT} h-12`}
        />
      </div>

      <div>
        <span className={LABEL}>{tr("Categoria / subiectul", "Choose a category or topic")} *</span>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {PRESET_TOPICS.map((topic) => {
            const Icon = topic.icon;
            const isSelected = selectedTopic === topic.id;
            return (
              <button
                key={topic.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedTopic(topic.id)}
                className={`flex min-h-12 items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-left text-[14px] ${PRESS} ${FOCUS} ${isSelected ? "bg-white dark:bg-[#121215] font-semibold text-zinc-950 dark:text-white ring-2 ring-zinc-950" : "bg-[#f5f5f7] dark:bg-[#18181b] font-medium text-zinc-700 [@media(hover:hover)]:hover:bg-[#ebebef] dark:text-zinc-200  dark:[@media(hover:hover)]:hover:bg-zinc-800 "}`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${isSelected ? "text-zinc-950 dark:text-white" : "text-zinc-400"}`} strokeWidth={1.75} aria-hidden="true" />
                <span className="min-w-0 flex-1 truncate">{topic.id === "Custom" && locale === "en" ? "Other…" : topic.label}</span>
                {isSelected && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
              </button>
            );
          })}
        </div>

        {selectedTopic === "Custom" && (
          <input
            type="text"
            value={customTopic}
            onChange={(e) => setCustomTopic(e.target.value)}
            aria-label={tr("Tema meme-ului", "Meme topic")}
            placeholder={tr("Scrie tema meme-ului (ex: Devops, AI, Frontend, System Admin)...", "Enter the meme topic (e.g. DevOps, AI, frontend, system administration)…")}
            className={`${INPUT} mt-3 h-12`}
          />
        )}
      </div>

      {error && (
        <div role="alert" className="flex items-start gap-2.5 rounded-2xl bg-rose-50 p-4 text-[14px] leading-[1.45] text-rose-800 dark:bg-rose-950/30 dark:text-rose-300 ">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {statusMessage && !error && (
        <div role="status" className="flex items-center gap-2.5 rounded-2xl bg-[#f5f5f7] dark:bg-[#18181b] p-4 text-[14px] text-zinc-700 dark:text-zinc-200">
          <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
          <span>{statusMessage}</span>
        </div>
      )}

      <div className="flex items-center justify-end gap-3 pt-1">
        <button type="button" onClick={onCancel} disabled={isSubmitting} className={`h-12 rounded-full px-5 text-[15px] font-medium text-zinc-700 [@media(hover:hover)]:hover:text-zinc-950 dark:text-white ${PRESS} ${FOCUS}`}>
          {tr("Anulează", "Cancel")}
        </button>
        <button type="submit" disabled={isSubmitting} className={`${PRIMARY_BTN} disabled:cursor-wait disabled:opacity-60`}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              {tr("Se procesează...", "Submitting…")}
            </>
          ) : (
            tr("Publică mema", "Post meme")
          )}
        </button>
      </div>
    </form>
  );
}