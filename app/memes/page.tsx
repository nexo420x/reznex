"use client";
import { uploadVerifiedFile } from "@/lib/upload-client";

import { supabase } from "@/lib/supabase";
import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import { prefetchContentTranslation, useContentTranslations } from "@/lib/use-content-translations";
import {
  Search,
  Plus,
  LogIn,
  UserPlus,
  ImagePlus,
  X,
  Tag,
  Smile,
  ShieldAlert,
  AlertTriangle,
  Flame,
  ThumbsUp,
  ImageOff,
  User,
  CalendarDays,
  Loader2,
  Trash2,
  Bot,
  Ban,
  Copyright,
  Cpu,
  ShieldCheck,
  Code2,
  Terminal,
  Radio,
  PenTool,
  CheckCircle2,
  AlertCircle,
  Sparkles,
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

function ImageWithFallback({ src, alt, className }: { src?: string | null; alt: string; className?: string }) {
  const { locale } = useLocale();
  const [broken, setBroken] = useState(false);

  if (!src || broken) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-zinc-100 text-zinc-400 p-4 text-center">
        <ImageOff className="h-6 w-6 stroke-[1.5]" />
        <span className="text-[11px] font-semibold">{locale === "en" ? "Image unavailable" : "Imagine indisponibilă"}</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className={className} onError={() => setBroken(true)} />
  );
}

export default function MemesPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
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
      const { data: fallbackData } = await supabase
        .from("memes")
        .select("*")
        .order("created_at", { ascending: false });
      fetchedMemes = fallbackData || [];
    }

    setMemes(fetchedMemes);

    if (user?.id) {
      const { data: votesData } = await supabase
        .from("meme_votes")
        .select("meme_id")
        .eq("user_id", user.id);

      if (votesData) {
        setVotedMemes(new Set(votesData.map((v) => v.meme_id)));
      }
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
      meme.tags?.some((t: string) => t.toLowerCase().includes(q));
    const matchesCategory = activeCategory === "Toate" || meme.category === activeCategory;
    return matchesQuery && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#fafafa] text-zinc-900 flex flex-col font-sans antialiased selection:bg-[#fbbf24] selection:text-black">
      <Navbar />

      <main className="relative flex-1 bg-[#fafafa] overflow-x-hidden pb-16 sm:pb-24">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-full max-w-[800px] h-[300px] bg-amber-200/20 blur-[140px] rounded-full pointer-events-none -z-10" />

        <section className="relative pt-12 sm:pt-20 pb-10 sm:pb-14 text-center px-4">
          <div className="mx-auto max-w-4xl relative">
            <div className="hidden md:inline-flex absolute -top-2 left-4 -rotate-6 items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#fbbf24] text-black font-black text-[11px] shadow-sm border border-amber-300 pointer-events-none">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Tech &amp; Hardware Humor</span>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black text-white text-xs font-black tracking-wide uppercase mb-6 shadow-md">
              <Flame className="w-3.5 h-3.5 text-[#fbbf24]" />
              <span>CENTRU DE DIVERTISMENT REZNEX</span>
            </div>

            <div className="hidden md:inline-flex absolute top-4 right-2 rotate-6 items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black text-white font-black text-[11px] shadow-sm border border-zinc-800 pointer-events-none">
              <ShieldCheck className="w-3.5 h-3.5 text-[#fbbf24]" />
              <span>Cybersecurity &amp; Code</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-zinc-950 leading-[1.15] max-w-3xl mx-auto">
              {t("memes.title", "Cele mai bune glume IT.")} <br />
              <span className="inline-block bg-black text-white px-5 py-1.5 rounded-3xl mt-2 shadow-lg">
                {tr("Toate într-un singur loc.", "All in one place.")}
              </span>
            </h1>

            <p className="mt-5 max-w-xl mx-auto text-xs sm:text-sm font-semibold text-zinc-500 leading-relaxed px-2">
              {t("memes.description", "Platformă dedicată umorului din tehnologie. Explorează glume despre hardware, bug-uri, rețele și securitate cibernetică sau publică propriul tau meme.")}
            </p>

            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setShowForm((v) => !v)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#fbbf24] hover:bg-amber-400 text-black text-xs font-black transition-all duration-300 shadow-md active:scale-95 border border-amber-300"
              >
                <Plus className="h-4 w-4 stroke-[3]" />
                <span>{showForm ? tr("Închide Formularul", "Close form") : tr("Adaugă un Meme Nou", "Post a meme")}</span>
              </button>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 space-y-8">
          {!isAuthenticated && showForm && (
            <div className="relative overflow-hidden rounded-3xl border border-amber-200 bg-amber-50/70 p-6 sm:p-10 text-center shadow-xs max-w-2xl mx-auto">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-200 text-amber-950 mx-auto mb-4 font-black">
                <ShieldAlert className="h-6 w-6" />
              </div>
              <h2 className="text-lg sm:text-xl font-black text-zinc-950">{tr("Trebuie să fii autentificat!", "Sign in to continue")}</h2>
              <p className="mt-2 text-xs sm:text-sm font-medium text-zinc-600 max-w-md mx-auto">
                {tr("Doar membrii comunității Reznex pot publica conținut. Intră în contul tău sau înregistrează-te gratuit.", "Only Reznex members can post. Sign in or create a free account to share a meme.")}
              </p>
              <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  href="/login"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-zinc-300 bg-white px-6 py-2.5 text-xs font-extrabold text-zinc-900 shadow-xs hover:bg-zinc-50"
                >
                  <LogIn className="h-3.5 w-3.5 text-zinc-500" />
                  {tr("Autentificare", "Sign in")}
                </Link>
                <Link
                  href="/register"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-black hover:bg-zinc-800 text-white px-6 py-2.5 text-xs font-black shadow-md"
                >
                  <UserPlus className="h-3.5 w-3.5 text-[#fbbf24]" />
                  {tr("Creează cont", "Create account")}
                </Link>
              </div>
            </div>
          )}

          {isAuthenticated && showForm && (
            <NewMemeForm onCancel={() => setShowForm(false)} onMemeCreated={fetchMemes} />
          )}

          <div className="space-y-4">
            <div className="relative max-w-2xl mx-auto">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("memes.search", "Caută un meme (ex: Portofoliu, AI, Scanner, Linux)...")}
                className="w-full rounded-full border border-zinc-200 bg-white py-3.5 pl-11 pr-5 text-xs sm:text-sm text-zinc-950 placeholder:text-zinc-400 shadow-xs outline-none transition-all focus:border-zinc-400 focus:ring-2 focus:ring-amber-300/40"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-2 pt-1 no-scrollbar justify-center">
              {CATEGORIES.map((category) => {
                const active = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-black transition-all duration-200 ${
                      active
                        ? "bg-black text-white shadow-md"
                        : "border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-950"
                    }`}
                  >
                    {category === "Toate" && locale === "en" ? "All" : category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl border border-rose-200 bg-rose-50/60 p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-3 border-b border-rose-200/80 pb-4 mb-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-rose-100 text-rose-700">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-black text-rose-950 uppercase tracking-wide text-xs">
                  {tr("Codul de Conduită & Regulamentul Oficial de Publicare Reznex", "Reznex Community Code & Posting Rules")}
                </h4>
                <p className="text-[11px] font-semibold text-rose-800/80">
                  {tr("Respectarea normelor comunității este obligatorie pentru toți membrii platformei.", "Everyone who posts on Reznex must follow these community rules.")}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-rose-900/90 leading-relaxed font-medium">
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 font-extrabold text-rose-950">
                  <Bot className="h-4 w-4 text-rose-700" />
                  <span>{tr("Moderare Automată AI", "Automated AI moderation")}</span>
                </div>
                <p>
                  {tr("Toate imaginile încărcate sunt filtrate în timp real prin Inteligența Artificială. Conținutul obscen, explicit sau violent este blocat automat înainte de publicare.", "Uploaded images are screened in real time by AI. Obscene, explicit, or violent content is blocked before it can be posted.")}
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 font-extrabold text-rose-950">
                  <Copyright className="h-4 w-4 text-rose-700" />
                  <span>{tr("Drepturi de Autor & Respect", "Copyright & respect")}</span>
                </div>
                <p>
                  {tr("Este interzisă încărcarea de materiale protejate de copyright fără drept de distribuție, date personale ale altor persoane (doxxing) sau conținut ce îndeamnă la ură și hărțuire.", "Do not upload copyrighted material you do not have permission to share, someone else’s personal information (doxxing), or content that promotes hate or harassment.")}
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 font-extrabold text-rose-950">
                  <Ban className="h-4 w-4 text-rose-700" />
                  <span>{tr("Sancțiuni: Suspendare Definitivă", "Enforcement: permanent account suspension")}</span>
                </div>
                <p>
                  {tr("Încercările repetate de a ocoli filtrele de siguranță sau publicarea de conținut neadecvat vor atrage suspendarea definitivă a contului Reznex și blocarea adresei IP.", "Repeated attempts to bypass safety filters or post inappropriate content may result in permanent suspension of your Reznex account and an IP block.")}
                </p>
              </div>
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-80 rounded-3xl bg-zinc-200/60 animate-pulse" />
              ))}
            </div>
          ) : filteredMemes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMemes.map((meme) => (
                <MemeCard
                  key={meme.id}
                  meme={meme}
                  isVoted={votedMemes.has(meme.id)}
                  currentUserId={user?.id}
                  onDeleted={fetchMemes}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-zinc-300 bg-white p-12 text-center">
              <Smile className="h-10 w-10 text-zinc-400 mb-3" />
              <h3 className="text-base font-extrabold text-zinc-950">{tr("Niciun meme găsit", "No memes found")}</h3>
              <p className="text-xs font-medium text-zinc-500 mt-1">
                {tr("Fii primul care adaugă un meme amuzant în această categorie!", "Be the first to share a funny meme in this category.")}
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

function MemeCard({
  meme,
  isVoted: initialVoted,
  currentUserId,
  onDeleted,
}: {
  meme: any;
  isVoted: boolean;
  currentUserId?: string;
  onDeleted: () => void;
}) {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const [likesCount, setLikesCount] = useState(meme.likes_count || 0);
  const [voted, setVoted] = useState(initialVoted);
  const [isVoting, setIsVoting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Re-sincronizează starea locală de vot și numărul de like-uri când se schimba datele din părinte
  useEffect(() => {
    setVoted(initialVoted);
    setLikesCount(meme.likes_count || 0);
  }, [initialVoted, meme.likes_count]);

  const isOwner = currentUserId && meme.user_id === currentUserId;
  const creatorLabel =
    meme.profiles?.username || meme.author_name || `Maker #${meme.user_id?.slice(0, 6) || "Anon"}`;

  const createdAt = meme.created_at
    ? new Date(meme.created_at).toLocaleDateString(locale === "en" ? "en-US" : "ro-RO", { day: "numeric", month: "short" })
    : null;

  async function handleToggleVote() {
    if (!currentUserId) {
      alert(tr("Trebuie să fii autentificat pentru a vota o memă.", "Sign in to vote on a meme."));
      return;
    }

    if (isVoting) return;
    setIsVoting(true);

    const nextVoted = !voted;
    const newCount = nextVoted ? likesCount + 1 : Math.max(0, likesCount - 1);

    // Optimistic UI Update
    setVoted(nextVoted);
    setLikesCount(newCount);

    try {
      if (nextVoted) {
        const { error } = await supabase
          .from("meme_votes")
          .insert({ meme_id: meme.id, user_id: currentUserId });

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("meme_votes")
          .delete()
          .eq("meme_id", meme.id)
          .eq("user_id", currentUserId);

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

  // ... restul componentei MemeCard rămâne neschimbat

 async function handleDelete() {
  if (!confirm(tr("Ești sigur că vrei să ștergi acest meme?", "Are you sure you want to delete this meme?"))) return;
  setIsDeleting(true);

  // Solicităm înapoi datele șterse pentru a confirma că s-a afectat vreun rând
  const { data, error } = await supabase
    .from("memes")
    .delete()
    .eq("id", meme.id)
    .select();

  if (error) {
    alert(`${tr("Eroare la ștergere", "Could not delete meme")}: ${error.message}`);
    setIsDeleting(false);
    return;
  }

  // Dacă RLS a blocat ștergerea, data va fi un tablou gol []
  if (!data || data.length === 0) {
    alert(tr("Nu ai permisiunea necesară pentru a șterge acest meme.", "You don't have permission to delete this meme."));
    setIsDeleting(false);
    return;
  }

  // Ștergerea a reușit în DB -> notifică părintele pentru reîmprospătare / scoatere din listă
  onDeleted();
}

  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-xs transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className="p-4 border-b border-zinc-100 flex items-center justify-between">
        <Link
          href={`/profile/${meme.profiles?.username || meme.user_id}`}
          className="flex items-center gap-2 group hover:opacity-90 transition cursor-pointer min-w-0"
          title={tr(`Vezi profilul lui ${creatorLabel}`, `View ${creatorLabel}'s profile`)}
        >
          {meme.profiles?.avatar_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={meme.profiles.avatar_url}
              alt={creatorLabel}
              className="h-7 w-7 rounded-full object-cover border border-zinc-200 group-hover:border-amber-400 transition"
            />
          ) : (
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-600 font-bold text-xs border border-zinc-200 group-hover:border-amber-400 transition">
              <User className="h-3.5 w-3.5" />
            </div>
          )}
          <span className="text-xs font-extrabold text-zinc-900 group-hover:text-amber-600 transition-colors truncate max-w-[120px]">
            {creatorLabel}
          </span>
          <span className="text-[10px] font-extrabold text-amber-800 bg-amber-50 group-hover:bg-amber-100 border border-amber-200 px-1.5 py-0.5 rounded-md transition-colors shrink-0">
            {tr("Vezi Profil", "View profile")}
          </span>
        </Link>

        <div className="flex items-center gap-1.5">
          {meme.category && (
            <span className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-[10px] font-extrabold text-zinc-700">
              <Tag className="h-3 w-3 text-amber-500" />
              {meme.category}
            </span>
          )}
          {isOwner && (
            <button
              type="button"
              onClick={handleDelete}
              disabled={isDeleting}
              className="p-1 rounded-full text-zinc-400 hover:text-red-600 hover:bg-red-50 transition"
              title={tr("Șterge meme", "Delete meme")}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="relative w-full bg-white flex items-center justify-center overflow-hidden">
  <ImageWithFallback src={meme.image_url} alt={meme.title || "Meme"} className="w-full h-auto max-h-[500px] object-contain" />
</div>

      <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
        <h3 className="text-xs sm:text-sm font-extrabold text-zinc-950 leading-snug">{meme.title}</h3>

        <div className="flex items-center justify-between text-[11px] font-semibold text-zinc-400 pt-2 border-t border-zinc-100">
          {createdAt && (
            <span className="inline-flex items-center gap-1">
              <CalendarDays className="h-3.5 w-3.5" />
              {createdAt}
            </span>
          )}

          <button
            type="button"
            onClick={handleToggleVote}
            disabled={isVoting}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-black transition active:scale-95 ${
              voted
                ? "bg-[#fbbf24] text-black border border-amber-300 shadow-xs"
                : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 border border-zinc-200/60"
            }`}
          >
            <ThumbsUp className={`h-3.5 w-3.5 ${voted ? "fill-black" : ""}`} />
            <span>{likesCount}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

function NewMemeForm({ onCancel, onMemeCreated }: { onCancel: () => void; onMemeCreated: () => void }) {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const [title, setTitle] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string>("Hardware");
  const [customTopic, setCustomTopic] = useState<string>("");
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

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

      const { data: createdMeme, error: insertError } = await supabase.from("memes").insert({
        title,
        category: finalCategory,
        image_url: publicUrlData.publicUrl,
        user_id: user.id,
        likes_count: 0,
      }).select("id").single();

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
      className="rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-xl max-w-2xl mx-auto space-y-6"
    >
      <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
        <div>
          <span className="text-[10px] font-black uppercase tracking-wider text-amber-500">{tr("Adaugă Conținut", "Post content")}</span>
          <h3 className="text-lg sm:text-xl font-black text-zinc-950">{tr("Meme Nou", "New meme")}</h3>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="p-1.5 rounded-full text-zinc-400 hover:bg-zinc-100 transition"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div>
        <label className="block text-xs font-black text-zinc-900 mb-1.5">{tr("Imagine Meme", "Meme image")} *</label>
        <div
          onClick={() => fileInputRef.current?.click()}
          className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-zinc-200 rounded-2xl bg-zinc-50/50 hover:bg-zinc-50 cursor-pointer transition"
        >
          {previewUrl ? (
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={previewUrl} alt="Preview" className="max-h-52 rounded-xl object-contain shadow-xs" />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setFile(null);
                  setPreviewUrl(null);
                }}
                className="absolute -top-2 -right-2 p-1 rounded-full bg-zinc-900 text-white shadow-md hover:bg-zinc-800"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="text-center">
              <ImagePlus className="h-8 w-8 text-zinc-400 mx-auto mb-2" />
              <p className="text-xs font-bold text-zinc-800">{tr("Apasă pentru a încărca imaginea", "Click to upload an image")}</p>
              <span className="text-[10px] text-zinc-400">PNG, JPG, WEBP (Max 8MB)</span>
            </div>
          )}
          <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />
        </div>
      </div>

      <div>
        <label className="block text-xs font-black text-zinc-900 mb-1.5">{tr("Titlu / Descriere Meme", "Meme title or description")} *</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={tr("ex: Când uiți un punct și virgulă în producție...", "e.g. When you forget a semicolon in production…")}
          className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-xs text-zinc-900 outline-none focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400"
        />
      </div>

      <div>
        <label className="block text-xs font-black text-zinc-900 mb-2">{tr("Selectează Categoria / Subiectul", "Choose a category or topic")} *</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {PRESET_TOPICS.map((topic) => {
            const Icon = topic.icon;
            const isSelected = selectedTopic === topic.id;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => setSelectedTopic(topic.id)}
                className={`flex items-center gap-2 p-3 rounded-xl border text-left transition-all ${
                  isSelected
                    ? "border-amber-400 bg-amber-50/50 text-zinc-950 font-black shadow-xs ring-1 ring-amber-300"
                    : "border-zinc-200 bg-white text-zinc-600 font-semibold hover:border-zinc-300 hover:text-zinc-900"
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${isSelected ? "text-amber-600" : "text-zinc-400"}`} />
                <span className="text-xs truncate">{topic.id === "Custom" && locale === "en" ? "Other…" : topic.label}</span>
                {isSelected && <CheckCircle2 className="h-3.5 w-3.5 text-amber-500 ml-auto shrink-0" />}
              </button>
            );
          })}
        </div>

        {selectedTopic === "Custom" && (
          <div className="mt-3 animate-in fade-in slide-in-from-top-1 duration-200">
            <input
              type="text"
              value={customTopic}
              onChange={(e) => setCustomTopic(e.target.value)}
              placeholder={tr("Scrie tema meme-ului (ex: Devops, AI, Frontend, System Admin)...", "Enter the meme topic (e.g. DevOps, AI, frontend, system administration)…")}
              className="w-full rounded-xl border border-amber-300 bg-amber-50/30 px-3.5 py-2.5 text-xs text-zinc-900 font-bold outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
            />
          </div>
        )}
      </div>

      {error && (
        <div className="flex items-center gap-2 text-xs font-bold text-red-600 bg-red-50 p-3 rounded-xl border border-red-200">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {statusMessage && !error && (
        <div className="flex items-center gap-2 text-xs font-bold text-amber-700 bg-amber-50 p-3 rounded-xl border border-amber-200">
          <Loader2 className="h-4 w-4 animate-spin shrink-0 text-amber-600" />
          <span>{statusMessage}</span>
        </div>
      )}

      <div className="flex justify-end gap-3 border-t border-zinc-100 pt-4">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="px-5 py-2.5 rounded-full text-xs font-black border border-zinc-200 hover:bg-zinc-50 transition"
        >
          {tr("Anulează", "Cancel")}
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#fbbf24] hover:bg-amber-400 text-black font-black text-xs shadow-md border border-amber-300 transition active:scale-95 disabled:opacity-50"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>{tr("Se procesează...", "Submitting…")}</span>
            </>
          ) : (
            <span>{tr("Publică Mema", "Post meme")}</span>
          )}
        </button>
      </div>
    </form>
  );
}
