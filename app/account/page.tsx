"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import Link from "next/link";
import { Toggle } from "@/components/ui/liquid-toggle";
import { useConfirm } from "@/components/ConfirmDialog";
import { AnimatePresence, MotionConfig, motion, type Variants } from "framer-motion";
import { Inter } from "next/font/google";
import {
  User,
  Mail,
  Lock,
  Camera,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  ZoomIn,
  ZoomOut,
  X,
  Check,
  Eye,
  EyeOff,
  Save,
  FolderCode,
  KeyRound,
  Fingerprint,
  Trash2,
  Star,
  Bookmark,
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Radio,
  MapPin,
  Globe,
  Cpu,
  Award,
  Sparkles,
} from "lucide-react";
import {
  GenderPreference,
  GreetingStyle,
  GREETING_OPTIONS,
  GENDER_OPTIONS,
  resolveGreeting,
  STORAGE_KEY_GREETING_STYLE,
  STORAGE_KEY_GENDER,
} from "@/lib/greeting";
import { uploadVerifiedFile } from "@/lib/upload-client";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import HeroTraces from "@/components/HeroTraces";
import DownloadPortfolioButton from "@/src/components/DownloadPortfolioButton";
import NewsletterWidget from "@/components/NewsletterWidget";
import ThemeToggle from "@/components/ThemeToggle";
import { useFavorites } from "@/context/FavoritesContext";
import { supabase } from "@/lib/supabase";
import { computeUserBadges } from "@/src/lib/badges";
import { BadgeCard } from "@/src/components/BadgeCard";
import { useLocale, useTranslations } from "@/context/LocaleContext";

/* ─────────────────────────────────────────────────────────────────────────
   Același sistem ca Home / Projects / Profil:
   - fundal #fbfbfd, carduri #f5f5f7, câmpuri albe în carduri
   - galbenul doar pe acțiunea principală (Salvează profilul) și pe "pad"-uri
   - Inter, tracking strâns pe titluri, 16px pe câmpuri (fără zoom pe iOS)
   ───────────────────────────────────────────────────────────────────────── */

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const USERNAME_REGEX = /^[a-zA-Z0-9_.]{3,20}$/;
const MAX_AVATAR_MB = 5;
const CROP_VIEWPORT = 280;
const OUTPUT_SIZE = 512;

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950";

const BTN_BASE =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-[-0.01em] " +
  "transition-[transform,background-color] duration-200 ease-out active:scale-[0.97] active:duration-75 " +
  "disabled:pointer-events-none disabled:opacity-60 " +
  FOCUS;

const PRIMARY_BTN = `${BTN_BASE} h-12 bg-[#facc15] px-7 text-[15px] text-zinc-950 [@media(hover:hover)]:hover:bg-[#eab308]`;
const DARK_BTN = `${BTN_BASE} h-12 bg-zinc-950 px-6 text-[15px] text-white [@media(hover:hover)]:hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:[@media(hover:hover)]:hover:bg-zinc-200`;
const WHITE_BTN = `${BTN_BASE} h-12 bg-white px-6 text-[15px] text-zinc-950 [@media(hover:hover)]:hover:bg-zinc-100 dark:bg-[#18181b] dark:text-zinc-100 dark:border dark:border-white/10 dark:[@media(hover:hover)]:hover:bg-[#222225]`;

const INPUT =
  "h-12 w-full rounded-2xl bg-white pl-11 pr-4 text-base text-zinc-950 placeholder:text-zinc-400  dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-400 " +
  "outline-none transition-shadow duration-150 focus:ring-2 focus:ring-zinc-950 dark:bg-[#18181b] dark:text-white dark:border dark:border-white/[0.08] dark:placeholder:text-zinc-500 dark:focus:ring-white/20";

const LABEL = "mb-2 block text-[13px] font-medium text-zinc-500 dark:text-zinc-400";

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

/* ─── Utilitare (logică neschimbată) ───────────────────────────────────── */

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

function getFriendlyProfileError(err: any, t: (key: string, fallback: string) => string): string {
  const raw = (err?.message || "") as string;
  const lowered = raw.toLowerCase();
  if (
    err?.code === "23505" ||
    lowered.includes("duplicate key") ||
    lowered.includes("already exists") ||
    lowered.includes("username")
  ) {
    return t("account.usernameError", "Acest nume de utilizator este deja folosit. Te rugăm să alegi altul.");
  }
  return raw || t("account.profileError", "Nu s-a putut actualiza profilul. Încearcă din nou.");
}

function getPasswordStrength(pass: string, t: (key: string, fallback: string) => string) {
  if (!pass) return { score: 0, label: "", color: "" };
  let score = 0;
  if (pass.length >= 6) score += 1;
  if (pass.length >= 10) score += 1;
  if (/[A-Z]/.test(pass)) score += 1;
  if (/[0-9]/.test(pass)) score += 1;
  if (/[^A-Za-z0-9]/.test(pass)) score += 1;

  if (score <= 2) return { score: 33, label: t("account.weakPassword", "Parolă Slabă"), color: "bg-rose-500" };
  if (score <= 4) return { score: 66, label: t("account.mediumPassword", "Parolă Medie"), color: "bg-amber-500" };
  return { score: 100, label: t("account.strongPassword", "Parolă Puternică"), color: "bg-emerald-500" };
}

/* ─── Blocuri vizuale reutilizabile ────────────────────────────────────── */

function Shell({ children, footer = true }: { children: React.ReactNode; footer?: boolean }) {
  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`${inter.variable} flex min-h-screen flex-col overflow-x-clip bg-[#fbfbfd] text-zinc-950 antialiased selection:bg-[#facc15] selection:text-black dark:bg-[#09090b] dark:text-zinc-100`}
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

function SectionCard({
  id,
  title,
  icon,
  aside,
  children,
}: {
  id: string;
  title: string;
  icon: React.ReactNode;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      aria-labelledby={id}
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="rounded-[28px] bg-[#f5f5f7] p-6 sm:rounded-[32px] sm:p-8 dark:bg-[#121215] dark:border dark:border-white/[0.08]"
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2
          id={id}
          className="flex items-center gap-2.5 text-[1.25rem] font-semibold leading-tight tracking-[-0.025em] text-zinc-950 dark:text-white"
        >
          <span className="text-zinc-900 dark:text-zinc-200" aria-hidden="true">
            {icon}
          </span>
          {title}
        </h2>
        {aside}
      </div>
      {children}
    </motion.section>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="shrink-0 rounded-full bg-white px-3 py-1 text-[13px] font-medium text-zinc-700 dark:bg-[#18181b] dark:text-zinc-300 dark:border dark:border-white/[0.08]">{children}</span>
  );
}

function Message({ message }: { message: { text: string; isError: boolean } }) {
  if (!message.text) return null;
  return (
    <motion.div
      role={message.isError ? "alert" : "status"}
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: EASE_OUT }}
      className={`flex items-start gap-2.5 rounded-2xl p-4 text-[15px] leading-[1.4] ${
        message.isError ? "bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-300 " : "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300 "
      }`}
    >
      {message.isError ? (
        <AlertCircle size={18} strokeWidth={2} className="mt-0.5 shrink-0" aria-hidden="true" />
      ) : (
        <CheckCircle2 size={18} strokeWidth={2} className="mt-0.5 shrink-0" aria-hidden="true" />
      )}
      <span>{message.text}</span>
    </motion.div>
  );
}

function Field({
  id,
  label,
  icon,
  children,
}: {
  id: string;
  label: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className={LABEL}>
        {label}
      </label>
      <div className="relative flex items-center">
        {icon && (
          <span className="pointer-events-none absolute left-4 text-zinc-400" aria-hidden="true">
            {icon}
          </span>
        )}
        {children}
      </div>
    </div>
  );
}

/* ─── Secțiuni extrase la nivel de modul (nu se mai remontează la fiecare render) ─── */

function UserFavoritesSection() {
  const t = useTranslations();
  const { favorites, removeFavorite } = useFavorites();

  return (
    <SectionCard
      id="account-saved"
      title={t("account.saved", "Resurse & Favorite Salvate")}
      icon={<Star size={22} strokeWidth={1.75} />}
      aside={
        <Pill>
          {favorites.length}{" "}
          {favorites.length === 1 ? t("account.savedResource", "Resursă") : t("account.savedResources", "Resurse")}
        </Pill>
      }
    >
      {favorites.length === 0 ? (
        <div className="flex flex-col items-center rounded-2xl bg-white dark:bg-[#18181b] dark:border dark:border-white/[0.08] px-6 py-10 text-center">
          <Bookmark size={28} strokeWidth={1.5} className="text-zinc-300" aria-hidden="true" />
          <p className="mt-3 text-[17px] font-semibold tracking-[-0.01em] text-zinc-900 dark:text-white">
            {t("account.noSaved", "Nu ai nicio resursă salvată încă")}
          </p>
          <p className="mt-1.5 max-w-sm text-[15px] leading-[1.45] text-zinc-500 dark:text-zinc-400">
            {t(
              "account.savedHint",
              "Apasă pe steluța / bookmark-ul de pe lecțiile de electronică, pinout-uri sau calculatoarele radio pentru a le păstra aici."
            )}
          </p>
        </div>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {favorites.map((item) => (
            <li key={item.id} className="flex flex-col justify-between rounded-2xl bg-white dark:bg-[#18181b] dark:border dark:border-white/[0.08] p-4">
              <div>
                <span className="text-[12px] font-medium text-zinc-500 dark:text-zinc-400">{item.category}</span>
                <Link
                  href={item.url}
                  className={`mt-0.5 line-clamp-2 block rounded-sm text-[15px] font-semibold leading-snug tracking-[-0.01em] text-zinc-950  dark:text-zinc-100 ${FOCUS}`}
                >
                  {item.title}
                </Link>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <Link
                  href={item.url}
                  className={`group inline-flex items-center rounded-sm text-[14px] font-medium text-zinc-950  dark:text-zinc-100 ${FOCUS}`}
                >
                  {t("account.open", "Deschide")}
                  <ChevronRight
                    size={16}
                    strokeWidth={2}
                    className="ml-0.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => removeFavorite(item.id)}
                  aria-label={t("account.deleteFavorite", "Șterge din favorite")}
                  title={t("account.deleteFavorite", "Șterge din favorite")}
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-zinc-400 transition-[transform,background-color,color] duration-150 active:scale-[0.92] [@media(hover:hover)]:hover:bg-rose-50 [@media(hover:hover)]:hover:text-rose-600 ${FOCUS}`}
                >
                  <Trash2 size={16} strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </SectionCard>
  );
}

function UserBadgesSection({ profile, projectsCount }: { profile: any; projectsCount: number }) {
  const t = useTranslations();
  const userBadges = computeUserBadges(profile, projectsCount);
  const unlockedCount = userBadges.filter((b) => b.isUnlocked).length;
  const percent = userBadges.length ? Math.round((unlockedCount / userBadges.length) * 100) : 0;

  return (
    <SectionCard
      id="account-achievements"
      title={`${t("account.achievements", "Realizările Tale Reznex")} (${unlockedCount}/${userBadges.length})`}
      icon={<Award size={22} strokeWidth={1.75} />}
      aside={
        <Pill>
          {percent}% {t("account.progress", "Progres")}
        </Pill>
      }
    >
      <p className="-mt-3 mb-6 max-w-lg text-[15px] leading-[1.45] text-zinc-500 dark:text-zinc-400">
        {t("account.badgesHint", "Insignele se deblochează automat când îți completezi profilul și publici proiecte.")}
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {userBadges.map((item) => (
          <BadgeCard key={item.badge.id} item={item} compact={false} />
        ))}
      </div>
    </SectionCard>
  );
}

/* ─── Pagina ───────────────────────────────────────────────────────────── */

export default function AccountPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const confirm = useConfirm();
  const tr = (ro: string, en: string) => (locale === "en" ? en : ro);
  const [loading, setLoading] = useState(true);
  const [updatingProfile, setUpdatingProfile] = useState(false);
  const [updatingPassword, setUpdatingPassword] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  const [userId, setUserId] = useState("");
  const [username, setUsername] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [email, setEmail] = useState("");
  const [projects, setProjects] = useState<any[]>([]);

  // Public Profile Fields
  const [fullName, setFullName] = useState("");
  const [bio, setBio] = useState("");
  const [callsign, setCallsign] = useState("");
  const [location, setLocation] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [skills, setSkills] = useState("");
  const [communityRole, setCommunityRole] = useState("Maker");
  const [isPrivate, setIsPrivate] = useState(true);

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [profileMessage, setProfileMessage] = useState({ text: "", isError: false });
  const [passwordMessage, setPasswordMessage] = useState({ text: "", isError: false });

  // Addressing & Personalization State
  const [greetingStyle, setGreetingStyle] = useState<GreetingStyle>("auto");
  const [genderPreference, setGenderPreference] = useState<GenderPreference>("neutru");
  const [updatingAddressing, setUpdatingAddressing] = useState(false);
  const [addressingMessage, setAddressingMessage] = useState({ text: "", isError: false });

  // Passkeys State
  const [passkeys, setPasskeys] = useState<any[]>([]);
  const [registeringPasskey, setRegisteringPasskey] = useState(false);
  const [passkeyMessage, setPasskeyMessage] = useState({ text: "", isError: false });

  // --- State Cropper (Professional Scale & Pan) ---
  const [cropOpen, setCropOpen] = useState(false);
  const [cropSrc, setCropSrc] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [naturalSize, setNaturalSize] = useState({ w: 0, h: 0 });
  const [imgLoaded, setImgLoaded] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const imgElRef = useRef<HTMLImageElement>(null);
  const dragRef = useRef<{ startX: number; startY: number; startOffX: number; startOffY: number } | null>(null);

  useEffect(() => {
    async function getProfile() {
      try {
        const { data: { session } } = await supabase.auth.getSession();

        if (!session) {
          window.location.href = "/login";
          return;
        }

        setUserId(session.user.id);
        setEmail(session.user.email || "");

        const metaStyle = session.user.user_metadata?.greeting_style as GreetingStyle | undefined;
        const metaGender = session.user.user_metadata?.gender as GenderPreference | undefined;
        const localStyle = typeof window !== "undefined" ? (localStorage.getItem(STORAGE_KEY_GREETING_STYLE) as GreetingStyle | null) : null;
        const localGender = typeof window !== "undefined" ? (localStorage.getItem(STORAGE_KEY_GENDER) as GenderPreference | null) : null;

        if (metaStyle) setGreetingStyle(metaStyle);
        else if (localStyle) setGreetingStyle(localStyle);

        if (metaGender) setGenderPreference(metaGender);
        else if (localGender) setGenderPreference(localGender);

        const { data, error } = await supabase
          .from("profiles")
          .select("username, avatar_url, full_name, bio, callsign, location, github_url, website_url, skills, community_role, is_private")
          .eq("id", session.user.id)
          .maybeSingle();

        if (error) throw error;

        if (data) {
          setUsername(data.username || "");
          setAvatarUrl(data.avatar_url || "");
          setFullName(data.full_name || "");
          setBio(data.bio || "");
          setCallsign(data.callsign || "");
          setLocation(data.location || "");
          setGithubUrl(data.github_url || "");
          setWebsiteUrl(data.website_url || "");
          setCommunityRole(data.community_role || "Maker");
          setIsPrivate(data.is_private !== false); // Prestabilit TRUE dacă e null/undefined
          if (Array.isArray(data.skills)) {
            setSkills(data.skills.join(", "));
          } else if (typeof data.skills === "string") {
            setSkills(data.skills);
          }
        }

        // Fetch Passkeys
        const { data: pkData } = await supabase.auth.passkey.list();
        if (pkData) setPasskeys(pkData);

        const { data: userProjects } = await supabase
          .from("projects")
          .select("*")
          .eq("user_id", session.user.id)
          .order("created_at", { ascending: false });

        if (userProjects) {
          setProjects(userProjects);
        }
      } catch (err) {
        console.error("Eroare la încărcarea datelor:", err);
      } finally {
        setLoading(false);
      }
    }

    getProfile();
  }, []);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileMessage({ text: "", isError: false });

    const trimmed = username.trim();

    if (!USERNAME_REGEX.test(trimmed)) {
      setProfileMessage({
        text: t("account.usernameRules", "Username-ul trebuie să aibă 3-20 caractere: litere, cifre, „_” sau „.”."),
        isError: true,
      });
      return;
    }

    setUpdatingProfile(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Utilizator neautentificat");

      const parsedSkills = skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      const { error } = await supabase
        .from("profiles")
        .upsert({
          id: user.id,
          username: trimmed,
          avatar_url: avatarUrl,
          full_name: fullName.trim(),
          bio: bio.trim(),
          callsign: callsign.trim().toUpperCase(),
          location: location.trim(),
          github_url: githubUrl.trim(),
          website_url: websiteUrl.trim(),
          skills: parsedSkills,
          community_role: communityRole,
          is_private: isPrivate,
          updated_at: new Date().toISOString(),
        });

      if (error) throw error;

      // Sincronizăm și preferințele de adresare în user_metadata
      await supabase.auth.updateUser({
        data: {
          greeting_style: greetingStyle,
          gender: genderPreference,
        },
      });
      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY_GREETING_STYLE, greetingStyle);
        localStorage.setItem(STORAGE_KEY_GENDER, genderPreference);
      }

      setUsername(trimmed);
      setProfileMessage({ text: "Profilul public a fost actualizat cu succes!", isError: false });
    } catch (err: any) {
      setProfileMessage({ text: getFriendlyProfileError(err, t), isError: true });
    } finally {
      setUpdatingProfile(false);
    }
  };

  const handleUpdateAddressing = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setUpdatingAddressing(true);
    setAddressingMessage({ text: "", isError: false });
    try {
      const { error } = await supabase.auth.updateUser({
        data: {
          greeting_style: greetingStyle,
          gender: genderPreference,
        },
      });
      if (error) throw error;
      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY_GREETING_STYLE, greetingStyle);
        localStorage.setItem(STORAGE_KEY_GENDER, genderPreference);
      }
      setAddressingMessage({
        text: tr(
          "Preferințele de adresare au fost salvate cu succes! Vor fi aplicate instant în dashboard.",
          "Addressing preferences saved successfully! They will apply immediately on your dashboard."
        ),
        isError: false,
      });
    } catch (err: any) {
      console.error("Error saving addressing preferences:", err);
      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY_GREETING_STYLE, greetingStyle);
        localStorage.setItem(STORAGE_KEY_GENDER, genderPreference);
      }
      setAddressingMessage({
        text: tr(
          "Preferințele au fost salvate local pentru acest browser.",
          "Preferences saved locally for this browser."
        ),
        isError: false,
      });
    } finally {
      setUpdatingAddressing(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordMessage({ text: "", isError: false });

    if (newPassword !== confirmPassword) {
      setPasswordMessage({ text: "Parolele nu coincid.", isError: true });
      return;
    }

    if (newPassword.length < 12) {
      setPasswordMessage({ text: t("account.passwordMin", "Parola trebuie să aibă cel puțin 12 caractere."), isError: true });
      return;
    }

    setUpdatingPassword(true);

    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw error;

      try {
        await fetch("/api/auth/security-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            event: "password_changed",
            deviceId: localStorage.getItem("reznex_auth_device_id") || crypto.randomUUID(),
            locale: document.documentElement.lang === "en" ? "en" : "ro",
          }),
        });
      } catch {
        // Password update remains successful even if the notification cannot be delivered.
      }

      setPasswordMessage({ text: t("account.passwordChanged", "Parola a fost modificată cu succes!"), isError: false });
      setNewPassword("");
      setConfirmPassword("");
    } catch (err: any) {
      setPasswordMessage({ text: err.message || "Nu s-a putut modifica parola.", isError: true });
    } finally {
      setUpdatingPassword(false);
    }
  };

  const uploadAvatarFile = async (file: Blob) => {
    try {
      setUploadingAvatar(true);
      setProfileMessage({ text: "", isError: false });

      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data: profile, error: profileLookupError } = await supabase
        .from("profiles")
        .select("id")
        .eq("id", user.id)
        .maybeSingle();
      if (profileLookupError) throw profileLookupError;
      if (!profile) throw new Error("Profile must exist before its avatar can be updated.");

      const filePath = `${user.id}/${crypto.randomUUID()}.jpg`;

      const { error: uploadError } = await uploadVerifiedFile("avatars", filePath, file, { upsert: true, contentType: "image/jpeg" });

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from("avatars")
        .getPublicUrl(filePath);

      setAvatarUrl(publicUrl);

      const { data: updatedProfile, error: profileUpdateError } = await supabase
        .from("profiles")
        .update({
          avatar_url: publicUrl,
          updated_at: new Date().toISOString(),
        })
        .eq("id", user.id)
        .select("id")
        .maybeSingle();
      if (profileUpdateError) throw profileUpdateError;
      if (!updatedProfile) throw new Error("Profile was removed before its avatar could be saved.");

      setProfileMessage({ text: t("account.avatarUpdated", "Imaginea de profil a fost actualizată!"), isError: false });
    } catch (err: any) {
      setProfileMessage({ text: t("account.avatarUploadError", "Eroare la încărcarea imaginii. Încearcă din nou."), isError: true });
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];

    if (!file.type.startsWith("image/")) {
      setProfileMessage({ text: t("account.imageOnly", "Fișierul trebuie să fie o imagine."), isError: true });
      return;
    }
    if (file.size > MAX_AVATAR_MB * 1024 * 1024) {
      setProfileMessage({ text: `${t("account.imageSize", "Imaginea trebuie să aibă sub")} ${MAX_AVATAR_MB}MB.`, isError: true });
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setCropSrc(objectUrl);
    setZoom(1);
    setOffset({ x: 0, y: 0 });
    setImgLoaded(false);
    setCropOpen(true);
  };

  const closeCropModal = () => {
    if (cropSrc) URL.revokeObjectURL(cropSrc);
    setCropOpen(false);
    setCropSrc(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // Escape închide modalul de decupare
  useEffect(() => {
    if (!cropOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCropModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cropOpen, cropSrc]);

  // Logica de limitare a tragerii (Clamping) fără întinderea imaginii
  const getBaseScale = useCallback(() => {
    if (!naturalSize.w || !naturalSize.h) return 1;
    return Math.max(CROP_VIEWPORT / naturalSize.w, CROP_VIEWPORT / naturalSize.h);
  }, [naturalSize]);

  const clampOffset = useCallback(
    (nx: number, ny: number, currentZoom: number) => {
      if (!naturalSize.w || !naturalSize.h) return { x: 0, y: 0 };
      const baseScale = getBaseScale();
      const scale = baseScale * currentZoom;
      const dispW = naturalSize.w * scale;
      const dispH = naturalSize.h * scale;

      const maxX = Math.max(0, (dispW - CROP_VIEWPORT) / 2);
      const maxY = Math.max(0, (dispH - CROP_VIEWPORT) / 2);

      return {
        x: Math.min(maxX, Math.max(-maxX, nx)),
        y: Math.min(maxY, Math.max(-maxY, ny)),
      };
    },
    [naturalSize, getBaseScale]
  );

  useEffect(() => {
    setOffset((prev) => clampOffset(prev.x, prev.y, zoom));
  }, [zoom, clampOffset]);

  const handlePointerDown = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { startX: e.clientX, startY: e.clientY, startOffX: offset.x, startOffY: offset.y };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    setOffset(clampOffset(dragRef.current.startOffX + dx, dragRef.current.startOffY + dy, zoom));
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  // Export Canvas 2D pentru decupaj la claritate maximă
  const handleCropConfirm = () => {
    const img = imgElRef.current;
    if (!img || !naturalSize.w || !naturalSize.h) return;

    const baseScale = getBaseScale();
    const scale = baseScale * zoom;

    const dispW = naturalSize.w * scale;
    const dispH = naturalSize.h * scale;

    const imgLeft = CROP_VIEWPORT / 2 - dispW / 2 + offset.x;
    const imgTop = CROP_VIEWPORT / 2 - dispH / 2 + offset.y;

    const sx = -imgLeft / scale;
    const sy = -imgTop / scale;
    const sSize = CROP_VIEWPORT / scale;

    const canvas = document.createElement("canvas");
    canvas.width = OUTPUT_SIZE;
    canvas.height = OUTPUT_SIZE;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(img, sx, sy, sSize, sSize, 0, 0, OUTPUT_SIZE, OUTPUT_SIZE);

    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        uploadAvatarFile(blob);
        closeCropModal();
      },
      "image/jpeg",
      0.95
    );
  };

  const handleRegisterPasskey = async () => {
    try {
      setRegisteringPasskey(true);
      setPasskeyMessage({ text: "", isError: false });

      const { data, error } = await supabase.auth.registerPasskey();
      if (error) {
        let msg = error.message;
        if (msg.includes("not allowed") || msg.includes("denied permission") || error.name === "NotAllowedError") {
          msg = t("account.passkeyCancelled", "Operațiunea a fost anulată sau browserul folosit restricționează Passkeys. Deschide site-ul direct în Safari sau Chrome!");
        } else if (msg.includes("disabled")) {
          msg = "Passkeys nu sunt activate pe server.";
        }
        setPasskeyMessage({ text: msg, isError: true });
      } else {
        setPasskeyMessage({ text: t("account.passkeyAdded", "Passkey adăugat cu succes!"), isError: false });
        // Refresh list
        const { data: pkData } = await supabase.auth.passkey.list();
        if (pkData) setPasskeys(pkData);
      }
    } catch (error: any) {
      let msg = error?.message || t("account.passkeyError", "Eroare la adăugarea passkey-ului.");
      if (msg.includes("not allowed") || msg.includes("denied permission") || error?.name === "NotAllowedError") {
        msg = t("account.passkeyCancelled", "Operațiunea a fost anulată sau browserul folosit restricționează Passkeys. Deschide site-ul direct în Safari sau Chrome!");
      }
      setPasskeyMessage({ text: msg, isError: true });
    } finally {
      setRegisteringPasskey(false);
    }
  };

  const handleDeletePasskey = async (id: string) => {
    const confirmed = await confirm({
      description: t("account.deletePasskeyConfirm", "Ești sigur că vrei să ștergi acest passkey?"),
      tone: "danger",
    });
    if (!confirmed) return;
    try {
      const { error } = await supabase.auth.passkey.delete({ passkeyId: id });
      if (!error) {
        setPasskeys((prev) => prev.filter((p) => p.id !== id));
      }
    } catch (error) {
      console.error(error);
    }
  };

  const passStrength = getPasswordStrength(newPassword, t);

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
            <p className="text-[15px] text-zinc-500 dark:text-zinc-400">{t("account.loadingProfile", "Se încărcă profilul...")}</p>
          </div>
        </div>
      </Shell>
    );
  }

  const profileHref = `/profile/${username || userId}`;

  return (
    <Shell>
      {/* Hero */}
      <section className="relative isolate overflow-hidden px-5 pb-10 pt-28 text-center sm:px-8 sm:pb-14 sm:pt-36">
        <HeroTraces />
        <motion.div
          variants={heroContainer}
          initial="hidden"
          animate="visible"
          className="mx-auto flex max-w-3xl flex-col items-center"
        >
          <motion.span
            variants={heroItem}
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#f5f5f7] px-3.5 text-[13px] font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
          >
            <ShieldCheck size={15} strokeWidth={2} aria-hidden="true" />
            {t("account.controlPanel", "Panou de Control Reznex")}
          </motion.span>

          <motion.h1
            variants={heroItem}
            className="mt-6 [font-size:clamp(2.25rem,5.5vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-zinc-950 dark:text-white [text-wrap:balance]"
          >
            {t("account.settingsTitle", "Setările Contului Tău")}
          </motion.h1>

          <motion.p
            variants={heroItem}
            className="mt-5 max-w-[34rem] text-[clamp(1.0625rem,2vw,1.25rem)] leading-[1.5] text-zinc-600 [text-wrap:pretty] dark:text-zinc-400"
          >
            {t("account.settingsDescription", "Gestionează datele publice, portofoliul de proiecte și securitatea parolei.")}
          </motion.p>
        </motion.div>
      </section>

      <div className="mx-auto grid w-full max-w-[1120px] gap-5 px-5 pb-24 sm:px-8 sm:pb-32 lg:grid-cols-12 lg:items-start">
        {/* Coloana stângă: avatar & identitate */}
        <motion.aside
          variants={reveal}
          initial="hidden"
          animate="visible"
          className="lg:sticky lg:top-24 lg:col-span-4"
        >
          <div className="flex flex-col items-center rounded-[32px] bg-[#f5f5f7] dark:bg-[#121215] dark:border dark:border-white/[0.08] px-6 py-10 text-center sm:px-8">
            <div className="relative">
              <button
                type="button"
                onClick={() => !uploadingAvatar && fileInputRef.current?.click()}
                disabled={uploadingAvatar}
                aria-label={t("account.adjustPhoto", "Apasă pe foto pentru ajustare & zoom")}
                className={`group relative block h-28 w-28 overflow-hidden rounded-full bg-white shadow-[0_8px_30px_rgba(0,0,0,0.08)] ring-4 ring-white transition-transform duration-200 ease-out active:scale-[0.97] active:duration-75 sm:h-32 sm:w-32  dark:bg-zinc-900 ${FOCUS}`}
              >
                {avatarUrl ? (
                  <img src={avatarUrl} alt="Avatar" className="h-full w-full object-cover" />
                ) : (
                  <span className="flex h-full w-full items-center justify-center">
                    <User size={48} strokeWidth={1.5} className="text-zinc-400" aria-hidden="true" />
                  </span>
                )}

                {uploadingAvatar ? (
                  <span className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm dark:bg-zinc-900/80">
                    <Loader2
                      size={26}
                      strokeWidth={1.75}
                      className="animate-spin text-zinc-900 motion-reduce:animate-none dark:text-zinc-100"
                      aria-hidden="true"
                    />
                  </span>
                ) : (
                  <span className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-950/60 text-white opacity-0 backdrop-blur-[2px] transition-opacity duration-200 [@media(hover:hover)]:group-hover:opacity-100">
                    <Camera size={22} strokeWidth={1.75} aria-hidden="true" />
                    <span className="mt-1 text-[12px] font-semibold">{t("account.change", "Schimbă")}</span>
                  </span>
                )}
              </button>

              {/* Indicator vizibil și pe touch */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0.5 right-0.5 flex h-9 w-9 items-center justify-center rounded-full bg-zinc-950 text-white ring-4 ring-[#f5f5f7]"
              >
                <Camera size={16} strokeWidth={2} />
              </span>
            </div>

            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept="image/*"
              onChange={handleFileSelect}
              disabled={uploadingAvatar}
            />

            <h2 className="mt-6 text-[1.5rem] font-semibold leading-tight tracking-[-0.025em] text-zinc-950 dark:text-zinc-100">
              {username || t("account.user", "Utilizator")}
            </h2>
            <p className="mt-1 max-w-full break-all text-[15px] text-zinc-500 dark:text-zinc-400">{email}</p>

            <p className="mt-5 text-[13px] text-zinc-500 dark:text-zinc-400">{t("account.adjustPhoto", "Apasă pe foto pentru ajustare & zoom")}</p>

            <Link href={profileHref} className={`${DARK_BTN} mt-6 w-full`}>
              {t("account.viewPublic", "Vezi Profilul Public")}
              <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </motion.aside>

        {/* Coloana dreaptă */}
        <div className="space-y-5 lg:col-span-8">
          {/* Informații profil public */}
          <SectionCard
            id="account-public-info"
            title={t("account.publicInfo", "Informații Profil Public")}
            icon={<User size={22} strokeWidth={1.75} />}
            aside={
              <Link
                href={profileHref}
                className={`group inline-flex shrink-0 items-center rounded-md text-[15px] font-medium text-zinc-950  dark:text-zinc-100 ${FOCUS}`}
              >
                {t("account.preview", "Previzualizare Profil")}
                <ChevronRight
                  size={18}
                  strokeWidth={2}
                  className="ml-0.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            }
          >
            <form onSubmit={handleUpdateProfile} className="space-y-5">
              {/* Confidențialitate */}
              <div className="rounded-[22px] bg-white dark:bg-[#18181b] dark:border dark:border-white/[0.08] p-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck size={20} strokeWidth={1.75} className="mt-0.5 shrink-0 text-zinc-900 dark:text-zinc-200" aria-hidden="true" />
                  <div>
                    <h3 className="flex flex-wrap items-center gap-2 text-[15px] font-semibold tracking-[-0.01em] text-zinc-950 dark:text-white">
                      {t("account.privacy", "Confidențialitate & Protecție Date")}
                      <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] font-semibold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                        Safe Mode
                      </span>
                    </h3>
                    <p className="mt-1 text-[15px] leading-[1.45] text-zinc-500 dark:text-zinc-400">
                      {t(
                        "account.privateDescription",
                        "Reznex pune securitatea ta pe primul loc. Profilul tău este Privat în mod prestabilit. Nimeni altcineva nu îți poate vedea biografia, rețelele sociale sau proiectele până când nu alegi explicit să îl schimbi în Public."
                      )}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-4 border-t border-zinc-100 pt-4 dark:border-white/10">
                  <div
                    className={`flex items-center gap-2 text-[15px] font-medium ${
                      isPrivate ? "text-zinc-900 dark:text-zinc-200" : "text-emerald-700 dark:text-emerald-400"
                    }`}
                  >
                    {isPrivate ? (
                      <Lock size={18} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                    ) : (
                      <Globe size={18} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                    )}
                    <span>
                      {isPrivate
                        ? t("account.private", "Cont Privat (Protejat - Recomandat)")
                        : t("account.public", "Cont Public (Vizibil comunității)")}
                    </span>
                  </div>
                  <Toggle
                    checked={!isPrivate}
                    onCheckedChange={(checked) => setIsPrivate(!checked)}
                    aria-label={t("account.public", "Cont Public (Vizibil comunității)")}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="acc-email" label={t("account.emailPermanent", "Adresă Email (Permanentă)")} icon={<Mail size={18} strokeWidth={1.75} />}>
                  <input
                    id="acc-email"
                    type="text"
                    value={email}
                    disabled
                    className={`${INPUT} cursor-not-allowed bg-[#ebebef] text-zinc-400`}
                  />
                </Field>

                <Field id="acc-username" label="Nume Utilizator (Username Public)" icon={<User size={18} strokeWidth={1.75} />}>
                  <input
                    id="acc-username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="ex: maker_ionescu"
                    maxLength={20}
                    autoComplete="username"
                    className={INPUT}
                  />
                </Field>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="acc-fullname" label={t("account.fullName", "Nume Complet (Afișat pe Profil)")} icon={<User size={18} strokeWidth={1.75} />}>
                  <input
                    id="acc-fullname"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="ex: Alexandru Popescu"
                    autoComplete="name"
                    className={INPUT}
                  />
                </Field>

                <Field id="acc-callsign" label={t("account.callsign", "Indicativ Radio / Callsign (Opțional)")} icon={<Radio size={18} strokeWidth={1.75} />}>
                  <input
                    id="acc-callsign"
                    type="text"
                    value={callsign}
                    onChange={(e) => setCallsign(e.target.value)}
                    placeholder="ex: YO3ABC"
                    className={`${INPUT} font-mono uppercase placeholder:normal-case`}
                  />
                </Field>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="acc-location" label={t("account.location", "Locație / Oraș")} icon={<MapPin size={18} strokeWidth={1.75} />}>
                  <input
                    id="acc-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="ex: București, România"
                    className={INPUT}
                  />
                </Field>

                <div>
                  <label htmlFor="acc-role" className={LABEL}>
                    {t("account.communityRole", "Rol în Comunitate")}
                  </label>
                  <div className="relative flex items-center">
                    <select
                      id="acc-role"
                      value={communityRole}
                      onChange={(e) => setCommunityRole(e.target.value)}
                      className="h-12 w-full appearance-none rounded-2xl bg-white dark:bg-[#18181b] pl-4 pr-11 text-base text-zinc-950 dark:text-white dark:border dark:border-white/[0.08] outline-none transition-shadow duration-150 focus:ring-2 focus:ring-zinc-950 dark:focus:ring-white/20"
                    >
                      <option value="Maker">Maker</option>
                      <option value="Radioamator">{tr("Radioamator", "Amateur Radio Operator")}</option>
                      <option value="Inginer Hardware">{tr("Inginer Hardware", "Hardware Engineer")}</option>
                      <option value="Developer Embedded">{tr("Developer Embedded", "Embedded Developer")}</option>
                      <option value="Cyber Security Student">{tr("Cyber Security Student", "Cybersecurity Student")}</option>
                      <option value="Pasionat IoT">{tr("Pasionat IoT", "IoT Enthusiast")}</option>
                    </select>
                    <ChevronDown
                      size={18}
                      strokeWidth={2}
                      className="pointer-events-none absolute right-4 text-zinc-400"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="acc-bio" className={LABEL}>
                  {tr("Biografie / Despre Tine", "Bio / About You")}
                </label>
                <textarea
                  id="acc-bio"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={4}
                  placeholder={t(
                    "account.bioPlaceholder",
                    "Spune câteva cuvinte despre pasiunile tale în electronică, proiectele la care lucrezi sau domeniile tale de interes..."
                  )}
                  className="w-full resize-y rounded-2xl bg-white dark:bg-[#18181b] p-4 text-base leading-[1.5] text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 dark:border dark:border-white/[0.08] outline-none transition-shadow duration-150 focus:ring-2 focus:ring-zinc-950 dark:focus:ring-white/20"
                />
              </div>

              <Field id="acc-skills" label={t("account.skills", "Specializări & Tehnologii (Separate prin virgulă)")} icon={<Cpu size={18} strokeWidth={1.75} />}>
                <input
                  id="acc-skills"
                  type="text"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  placeholder="ex: ESP32, C++, PCB Design, LoRa, RF, KiCad"
                  className={INPUT}
                />
              </Field>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="acc-github" label={t("account.github", "Link GitHub (Opțional)")} icon={<GithubIcon className="h-[18px] w-[18px]" />}>
                  <input
                    id="acc-github"
                    type="text"
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    placeholder="https://github.com/username"
                    className={INPUT}
                  />
                </Field>

                <Field id="acc-website" label={t("account.website", "Website Personal (Opțional)")} icon={<Globe size={18} strokeWidth={1.75} />}>
                  <input
                    id="acc-website"
                    type="text"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    placeholder="https://siteul-tau.ro"
                    className={INPUT}
                  />
                </Field>
              </div>

              <Message message={profileMessage} />

              <div className="flex justify-end pt-1">
                <button type="submit" disabled={updatingProfile} className={PRIMARY_BTN}>
                  {updatingProfile ? (
                    <>
                      <Loader2 size={18} strokeWidth={2} className="animate-spin motion-reduce:animate-none" aria-hidden="true" />
                      {tr("Se salvează...", "Saving...")}
                    </>
                  ) : (
                    <>
                      <Save size={18} strokeWidth={2} aria-hidden="true" />
                      {t("account.save", "Salvează Profilul")}
                    </>
                  )}
                </button>
              </div>
            </form>
          </SectionCard>

          {/* Personalizare Experiență & Adresare */}
          <SectionCard
            id="account-addressing"
            title={tr("Personalizare Experiență & Adresare", "Experience & Addressing Personalization")}
            icon={<Sparkles size={22} strokeWidth={1.75} />}
            aside={
              <Pill>
                {resolveGreeting({
                  style: greetingStyle,
                  gender: genderPreference,
                  locale,
                })}
              </Pill>
            }
          >
            <form onSubmit={handleUpdateAddressing} className="space-y-6">
              <p className="text-[15px] leading-[1.5] text-zinc-600 dark:text-zinc-400">
                {tr(
                  "Configurează modul în care Reznex te întâmpină în Personal Home Dashboard: alege genul tău gramatical și stilul de salut preferat (clasic, amical, ingineresc sau colocvial slang).",
                  "Configure how Reznex greets you in the Personal Home Dashboard: select your grammatical gender and favorite addressing style (classic, friendly, engineering maker, or tech slang)."
                )}
              </p>

              {/* 0. Aspect & Temă Platformă */}
              <div className="rounded-[22px] bg-white p-5 space-y-3 dark:bg-[#18181b] dark:border dark:border-white/[0.08]">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-zinc-950 dark:text-white">
                      {tr("Aspect & Temă Platformă", "Appearance & Platform Theme")}
                    </h3>
                    <p className="text-[13px] text-zinc-500 dark:text-zinc-400">
                      {tr(
                        "Comută între modurile Luminos, Întunecat (Apple Obsidian) sau sincronizează automat cu sistemul tău.",
                        "Switch between Light, Dark (Apple Obsidian), or sync automatically with your system appearance."
                      )}
                    </p>
                  </div>
                  <ThemeToggle variant="segmented" />
                </div>
              </div>

              {/* 1. Selectare Gen Gramatical */}
              <div className="rounded-[22px] bg-white p-5 space-y-3 dark:bg-[#18181b] dark:border dark:border-white/[0.08]">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <div>
                    <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-zinc-950 dark:text-white">
                      {tr("Gen & Formă Gramaticală", "Gender & Grammatical Form")}
                    </h3>
                    <p className="text-[13px] text-zinc-500 dark:text-zinc-400">
                      {tr(
                        "Adaptează terminațiile și formele de adresare (ex: meștere vs. meșteră).",
                        "Tailors grammar endings and informal titles."
                      )}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                  {GENDER_OPTIONS.map((g) => {
                    const isSelected = genderPreference === g.id;
                    return (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setGenderPreference(g.id)}
                        className={`group relative flex flex-col items-start p-3.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? "bg-zinc-950 text-white border-zinc-950 shadow-sm dark:bg-white dark:text-zinc-950 dark:border-white"
                            : "bg-[#fbfbfd] text-zinc-800 border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50 dark:bg-zinc-900/60 dark:text-zinc-200 dark:border-white/10 dark:hover:bg-zinc-800/80 dark:hover:border-white/10 "
                        }`}
                      >
                        <div className="flex items-center justify-between w-full mb-1">
                          <span className="text-[14px] font-semibold tracking-[-0.01em]">
                            {locale === "en" ? g.labelEn : g.labelRo}
                          </span>
                          {isSelected && <Check size={16} className="text-[#facc15]" />}
                        </div>
                        <span
                          className={`text-[12px] leading-tight ${
                            isSelected ? "text-zinc-300 dark:text-zinc-700 font-medium" : "text-zinc-500 dark:text-zinc-400"
                          }`}
                        >
                          {locale === "en" ? g.descEn : g.descRo}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Selectare Stil Adresare */}
              <div className="rounded-[22px] bg-white p-5 space-y-3 dark:bg-[#18181b] dark:border dark:border-white/[0.08]">
                <div>
                  <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-zinc-950 dark:text-white">
                    {tr("Stilul Tău de Adresare Preferat", "Your Preferred Greeting Style")}
                  </h3>
                  <p className="text-[13px] text-zinc-500 dark:text-zinc-400">
                    {tr(
                      "Alege cum dorești să înceapă mesajul de întâmpinare pe ecranul principal.",
                      "Choose how the greeting line opens on your main dashboard."
                    )}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {GREETING_OPTIONS.map((opt) => {
                    const isSelected = greetingStyle === opt.id;
                    const sampleText = resolveGreeting({
                      style: opt.id,
                      gender: genderPreference,
                      locale,
                    });
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setGreetingStyle(opt.id)}
                        className={`group relative flex flex-col justify-between p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? "bg-zinc-950 text-white border-zinc-950 shadow-sm dark:bg-white dark:text-zinc-950 dark:border-white"
                            : "bg-[#fbfbfd] text-zinc-800 border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50 dark:bg-zinc-900/60 dark:text-zinc-200 dark:border-white/10 dark:hover:bg-zinc-800/80 dark:hover:border-white/10 "
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-[14px] font-semibold tracking-[-0.01em]">
                              {locale === "en" ? opt.labelEn : opt.labelRo}
                            </span>
                            {isSelected && <Check size={16} className="text-[#facc15]" />}
                          </div>
                          <p
                            className={`text-[12px] leading-[1.4] mb-3 ${
                              isSelected ? "text-zinc-300 dark:text-zinc-700" : "text-zinc-500 dark:text-zinc-400"
                            }`}
                          >
                            {locale === "en" ? opt.descEn : opt.descRo}
                          </p>
                        </div>

                        {/* Exemplu dinamic în timp real */}
                        <div
                          className={`mt-auto inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[12px] font-mono font-medium ${
                            isSelected
                              ? "bg-white/10 text-amber-300 border border-white/10 dark:bg-black/10 dark:text-amber-700 dark:border-black/10"
                              : "bg-zinc-100 text-zinc-700 border border-zinc-200/60 dark:bg-white/[0.06] dark:text-zinc-300 dark:border-white/10"
                          }`}
                        >
                          <span className="text-[10px] uppercase font-bold text-zinc-400">Exemplu:</span>
                          <span>„{sampleText}”</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Live Preview Card */}
              <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-white via-zinc-50 to-amber-500/5 p-6 shadow-sm ring-1 ring-black/[0.05] dark:from-[#18181b] dark:via-[#141416] dark:to-amber-500/10 dark:ring-white/[0.08]">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-800 bg-[#facc15]/25 px-2.5 py-0.5 rounded-full border border-amber-400/40 dark:text-amber-300 dark:border-amber-400/30">
                    <Sparkles size={12} className="text-amber-700 dark:text-amber-400" />
                    {tr("Previzualizare Live în Dashboard", "Live Dashboard Preview")}
                  </span>
                  <span className="text-xs text-zinc-400 font-mono">Personal Home</span>
                </div>

                <div className="py-2">
                  <p className="text-[12px] font-medium text-zinc-400 mb-1">
                    {new Date().toLocaleDateString(locale === "en" ? "en-US" : "ro-RO", { weekday: "long", day: "numeric", month: "long" })}
                  </p>
                  <h4 className="text-[clamp(1.5rem,3.2vw,2.25rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-zinc-950 dark:text-white">
                    {resolveGreeting({
                      style: greetingStyle,
                      gender: genderPreference,
                      locale,
                    })},{" "}
                    <span className="text-zinc-400">
                      {fullName?.trim() || username || email?.split("@")[0] || "Maker"}.
                    </span>
                  </h4>
                  <p className="mt-2 text-[13px] text-zinc-500 dark:text-zinc-400">
                    {tr(
                      "Așa va apărea salutul tău pe prima pagină când ești autentificat.",
                      "This is how your greeting will display on the home screen when signed in."
                    )}
                  </p>
                </div>
              </div>

              <Message message={addressingMessage} />

              <div className="flex justify-end pt-1">
                <button type="submit" disabled={updatingAddressing} className={PRIMARY_BTN}>
                  {updatingAddressing ? (
                    <>
                      <Loader2 size={18} strokeWidth={2} className="animate-spin motion-reduce:animate-none" aria-hidden="true" />
                      {tr("Se salvează...", "Saving...")}
                    </>
                  ) : (
                    <>
                      <Save size={18} strokeWidth={2} aria-hidden="true" />
                      {tr("Salvează Adresarea", "Save Addressing Preferences")}
                    </>
                  )}
                </button>
              </div>
            </form>
          </SectionCard>

          {/* Realizări & insigne */}
          <UserBadgesSection
            profile={{
              username,
              avatar_url: avatarUrl,
              full_name: fullName,
              bio,
              callsign,
              location,
              github_url: githubUrl,
              website_url: websiteUrl,
              community_role: communityRole,
              is_private: isPrivate,
            }}
            projectsCount={projects.length}
          />

          {/* Favorite & resurse salvate */}
          <UserFavoritesSection />

          {/* Portofoliu */}
          <SectionCard
            id="account-portfolio"
            title={t("account.portfolio", "Portofoliul Tău Tehnic")}
            icon={<FolderCode size={22} strokeWidth={1.75} />}
            aside={
              <Pill>
                {projects.length} {projects.length === 1 ? tr("Proiect", "Project") : tr("Proiecte", "Projects")}
              </Pill>
            }
          >
            <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-white dark:bg-[#18181b] dark:border dark:border-white/[0.08] p-5 text-center sm:flex-row sm:text-left">
              <div>
                <p className="text-[17px] font-semibold tracking-[-0.01em] text-zinc-950 dark:text-white">
                  {t("account.downloadPortfolio", "Descarcă PDF Portofoliu")}
                </p>
                <p className="mt-1 text-[15px] leading-[1.45] text-zinc-500 dark:text-zinc-400">
                  {t("account.generatingPortfolio", "Generează documentul tehnic oficial cu toate proiectele tale Reznex.")}
                </p>
              </div>
              <DownloadPortfolioButton
                user={{
                  id: userId,
                  full_name: username || "Inginer Reznex",
                  role: "Maker / Inginer Reznex",
                }}
                projects={projects}
              />
            </div>
          </SectionCard>

          {/* Newsletter */}
          <motion.section
            aria-labelledby="account-newsletter"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <h2 id="account-newsletter" className="mb-3 px-2 text-[13px] font-semibold text-zinc-500 dark:text-zinc-400">
              {t("account.newsletterHeading", "Newsletter & Technical Updates")}
            </h2>
            <NewsletterWidget className="w-full" />
          </motion.section>

          {/* Securitate parolă */}
          <SectionCard
            id="account-password"
            title={t("account.passwordSecurity", "Securitate Parolă")}
            icon={<Lock size={22} strokeWidth={1.75} />}
          >
            <form onSubmit={handleUpdatePassword} className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Field id="acc-new-password" label={t("account.newPassword", "Noua Parolă")} icon={<Lock size={18} strokeWidth={1.75} />}>
                    <input
                      id="acc-new-password"
                      type={showNewPassword ? "text" : "password"}
                      minLength={12}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="••••••••••••"
                      autoComplete="new-password"
                      className={`${INPUT} pr-12`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      aria-label={showNewPassword ? tr("Ascunde parola", "Hide password") : tr("Arată parola", "Show password")}
                      className={`absolute right-1.5 flex h-9 w-9 items-center justify-center rounded-full text-zinc-400 transition-colors [@media(hover:hover)]:hover:text-zinc-700 ${FOCUS}`}
                    >
                      {showNewPassword ? <EyeOff size={18} strokeWidth={1.75} /> : <Eye size={18} strokeWidth={1.75} />}
                    </button>
                  </Field>

                  {newPassword && (
                    <div className="mt-3 space-y-1.5">
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                        <div
                          className={`h-full rounded-full transition-[width] duration-300 ease-out ${passStrength.color}`}
                          style={{ width: `${passStrength.score}%` }}
                        />
                      </div>
                      <p className="flex justify-between text-[13px] text-zinc-500 dark:text-zinc-400">
                        <span>{tr("Complexitate:", "Strength:")}</span>
                        <span className="font-medium text-zinc-900 dark:text-zinc-200">{passStrength.label}</span>
                      </p>
                    </div>
                  )}
                </div>

                <Field id="acc-confirm-password" label={t("account.confirmPasswordLabel", "Confirmă Parola")} icon={<Lock size={18} strokeWidth={1.75} />}>
                  <input
                    id="acc-confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    minLength={12}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••••••"
                    autoComplete="new-password"
                    className={`${INPUT} pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label={showConfirmPassword ? tr("Ascunde parola", "Hide password") : tr("Arată parola", "Show password")}
                    className={`absolute right-1.5 flex h-9 w-9 items-center justify-center rounded-full text-zinc-400 transition-colors [@media(hover:hover)]:hover:text-zinc-700 ${FOCUS}`}
                  >
                    {showConfirmPassword ? <EyeOff size={18} strokeWidth={1.75} /> : <Eye size={18} strokeWidth={1.75} />}
                  </button>
                </Field>
              </div>

              <Message message={passwordMessage} />

              <div className="flex justify-end pt-1">
                <button type="submit" disabled={updatingPassword} className={DARK_BTN}>
                  {updatingPassword ? (
                    <>
                      <Loader2 size={18} strokeWidth={2} className="animate-spin motion-reduce:animate-none" aria-hidden="true" />
                      {tr("Se schimbă...", "Updating...")}
                    </>
                  ) : (
                    <>
                      <KeyRound size={18} strokeWidth={2} aria-hidden="true" />
                      {t("account.changePassword", "Schimbă Parola")}
                    </>
                  )}
                </button>
              </div>
            </form>
          </SectionCard>

          {/* Passkeys */}
          <SectionCard
            id="account-passkeys"
            title={t("account.passkeys", "Passkeys (Autentificare Biometrică)")}
            icon={<Fingerprint size={22} strokeWidth={1.75} />}
          >
            <div className="space-y-4">
              <p className="text-[15px] leading-[1.5] text-zinc-600 dark:text-zinc-400">
                {t(
                  "account.passwordHint",
                  "Loghează-te mai rapid și mai sigur folosind recunoașterea facială, amprenta sau codul PIN (Face ID, Touch ID, Windows Hello)."
                )}
              </p>

              <Message message={passkeyMessage} />

              {passkeys.length > 0 ? (
                <ul className="space-y-2.5">
                  {passkeys.map((pk) => (
                    <li key={pk.id} className="flex items-center justify-between gap-3 rounded-2xl bg-white dark:bg-[#18181b] dark:border dark:border-white/[0.08] p-4">
                      <div className="flex min-w-0 items-center gap-3">
                        <Fingerprint size={20} strokeWidth={1.75} className="shrink-0 text-zinc-900 dark:text-zinc-200" aria-hidden="true" />
                        <div className="min-w-0">
                          <p className="truncate text-[15px] font-semibold tracking-[-0.01em] text-zinc-950 dark:text-white">
                            {pk.friendly_name || "Dispozitiv Passkey"}
                          </p>
                          <p className="mt-0.5 text-[13px] text-zinc-500 dark:text-zinc-400">
                            {t("account.addedOn", "Adăugat pe")}: {new Date(pk.created_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeletePasskey(pk.id)}
                        aria-label={t("account.deletePasskey", "Delete passkey")}
                        title={t("account.deletePasskey", "Delete passkey")}
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-zinc-400 transition-[transform,background-color,color] duration-150 active:scale-[0.92] [@media(hover:hover)]:hover:bg-rose-50 [@media(hover:hover)]:hover:text-rose-600 ${FOCUS}`}
                      >
                        <Trash2 size={18} strokeWidth={1.75} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="rounded-2xl bg-white dark:bg-[#18181b] dark:border dark:border-white/[0.08] px-4 py-6 text-center">
                  <p className="text-[15px] text-zinc-500 dark:text-zinc-400">{t("account.noPasskeys", "Nu ai niciun passkey salvat.")}</p>
                </div>
              )}

              <div className="flex justify-end pt-1">
                <button type="button" onClick={handleRegisterPasskey} disabled={registeringPasskey} className={WHITE_BTN}>
                  {registeringPasskey ? (
                    <>
                      <Loader2 size={18} strokeWidth={2} className="animate-spin motion-reduce:animate-none" aria-hidden="true" />
                      {t("account.adding", "Se adaugă...")}
                    </>
                  ) : (
                    <>
                      <Fingerprint size={18} strokeWidth={2} aria-hidden="true" />
                      {t("account.addPasskey", "Adaugă Passkey Nou")}
                    </>
                  )}
                </button>
              </div>
            </div>
          </SectionCard>
        </div>
      </div>

      {/* Modal decupare avatar: scrim + material translucid, apare ca un sheet (spring critic) */}
      <AnimatePresence>
        {cropOpen && cropSrc && (
          <motion.div
            key="crop-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeCropModal();
            }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-zinc-950/40 p-4 backdrop-blur-xl"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="crop-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="w-full max-w-sm rounded-[32px] bg-[#fbfbfd]/95 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.25)] backdrop-blur-2xl dark:bg-zinc-900/95"
            >
              <div className="mb-5 flex items-center justify-between">
                <h3 id="crop-title" className="text-[17px] font-semibold tracking-[-0.01em] text-zinc-950 dark:text-white">
                  {t("account.adjustProfilePhoto", "Ajustează Poza de Profil")}
                </h3>
                <button
                  type="button"
                  onClick={closeCropModal}
                  aria-label={t("account.close", "Închide")}
                  className={`flex h-9 w-9 items-center justify-center rounded-full bg-[#f5f5f7] dark:bg-white/10 text-zinc-600 dark:text-zinc-300 transition-[transform,background-color] duration-150 active:scale-[0.92] [@media(hover:hover)]:hover:bg-[#e8e8ed] dark:[@media(hover:hover)]:hover:bg-white/20 ${FOCUS}`}
                >
                  <X size={16} strokeWidth={2} aria-hidden="true" />
                </button>
              </div>

              {/* Container vizualizare fixă */}
              <div
                className="relative mx-auto flex touch-none select-none items-center justify-center overflow-hidden rounded-[22px] bg-zinc-900"
                style={{ width: CROP_VIEWPORT, height: CROP_VIEWPORT, cursor: "grab" }}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
              >
                <img
                  ref={imgElRef}
                  src={cropSrc}
                  alt="Crop preview"
                  draggable={false}
                  onLoad={(e) => {
                    const el = e.currentTarget;
                    setNaturalSize({ w: el.naturalWidth, h: el.naturalHeight });
                    setImgLoaded(true);
                  }}
                  style={{
                    position: "absolute",
                    maxWidth: "none",
                    maxHeight: "none",
                    width: naturalSize.w ? `${naturalSize.w * getBaseScale()}px` : "auto",
                    height: naturalSize.h ? `${naturalSize.h * getBaseScale()}px` : "auto",
                    transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
                    transformOrigin: "center center",
                    visibility: imgLoaded ? "visible" : "hidden",
                  }}
                />

                {/* Mască circulară cu inel galben (solder pad) */}
                <div
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-[#facc15]"
                  style={{
                    width: CROP_VIEWPORT - 12,
                    height: CROP_VIEWPORT - 12,
                    boxShadow: "0 0 0 9999px rgba(0, 0, 0, 0.65)",
                  }}
                />

                {!imgLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Loader2
                      size={24}
                      strokeWidth={1.75}
                      className="animate-spin text-white motion-reduce:animate-none"
                      aria-hidden="true"
                    />
                  </div>
                )}
              </div>

              {/* Zoom */}
              <div className="mt-6 px-1">
                <div className="mb-2 flex items-center justify-between text-[13px] font-medium text-zinc-500 dark:text-zinc-400">
                  <span className="flex items-center gap-1.5">
                    <ZoomOut size={14} strokeWidth={2} aria-hidden="true" /> {t("account.zoomOut", "Micșorează")}
                  </span>
                  <span className="flex items-center gap-1.5">
                    {t("account.zoomIn", "Mărește")} <ZoomIn size={14} strokeWidth={2} aria-hidden="true" />
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={3}
                  step={0.01}
                  value={zoom}
                  onChange={(e) => setZoom(parseFloat(e.target.value))}
                  className="h-2 w-full cursor-pointer rounded-lg bg-zinc-200 accent-[#facc15] dark:bg-zinc-800"
                  aria-label="Zoom"
                />
              </div>

              <p className="mt-3 text-center text-[13px] text-zinc-500 dark:text-zinc-400">
                {t("account.dragPhoto", "Trage imaginea pentru încadrare")}
              </p>

              <div className="mt-6 flex gap-3">
                <button type="button" onClick={closeCropModal} className={`${BTN_BASE} h-12 flex-1 bg-[#f5f5f7] dark:bg-white/10 text-[15px] text-zinc-950 dark:text-white [@media(hover:hover)]:hover:bg-[#e8e8ed] dark:[@media(hover:hover)]:hover:bg-white/20`}>
                  {t("account.cancel", "Anulează")}
                </button>
                <button
                  type="button"
                  onClick={handleCropConfirm}
                  disabled={!imgLoaded}
                  className={`${PRIMARY_BTN} flex-1 px-4`}
                >
                  <Check size={18} strokeWidth={2.25} aria-hidden="true" />
                  {t("account.applyPhoto", "Aplică Poza")}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Shell>
  );
}
