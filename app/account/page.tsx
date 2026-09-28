"use client";
import { uploadVerifiedFile } from "@/lib/upload-client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import DownloadPortfolioButton from "@/src/components/DownloadPortfolioButton";
import NewsletterWidget from "@/components/NewsletterWidget";
import { useFavorites } from "@/context/FavoritesContext";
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
  Sparkles,
  FolderCode,
  LogOut,
  KeyRound,
  Fingerprint,
  Trash2,
  Star,
  Bookmark,
  ExternalLink,
  Radio,
  MapPin,
  Globe,
  Code2,
  Cpu,
  FileText,
  Award
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { computeUserBadges } from "@/src/lib/badges";
import { BadgeCard } from "@/src/components/BadgeCard";
import { useLocale, useTranslations } from "@/context/LocaleContext";

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

const USERNAME_REGEX = /^[a-zA-Z0-9_.]{3,20}$/;
const MAX_AVATAR_MB = 5;
const CROP_VIEWPORT = 280;
const OUTPUT_SIZE = 512;

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

function ReznexBackgroundLogo() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center select-none">
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      />
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 160, repeat: Infinity, ease: "linear" }}
        className="w-[900px] h-[900px] relative opacity-[0.025] grayscale mix-blend-multiply"
      >
        <Image src="/logo.png" alt="Reznex Background" fill priority className="object-contain" />
      </motion.div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#facc15]/10 blur-[160px] rounded-full" />
    </div>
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

export default function AccountPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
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
      setUsername(trimmed);
      setProfileMessage({ text: "Profilul public a fost actualizat cu succes!", isError: false });
    } catch (err: any) {
      setProfileMessage({ text: getFriendlyProfileError(err, t), isError: true });
    } finally {
      setUpdatingProfile(false);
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

      const filePath = `${user.id}/${crypto.randomUUID()}.jpg`;

      const { error: uploadError } = await uploadVerifiedFile("avatars", filePath, file, { upsert: true, contentType: "image/jpeg" });

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from("avatars")
        .getPublicUrl(filePath);

      setAvatarUrl(publicUrl);

      await supabase
        .from("profiles")
        .upsert({
          id: user.id,
          avatar_url: publicUrl,
          updated_at: new Date().toISOString(),
        });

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
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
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
    if (!window.confirm(t("account.deletePasskeyConfirm", "Ești sigur că vrei să ștergi acest passkey?"))) return;
    try {
      const { error } = await supabase.auth.passkey.delete({ passkeyId: id });
      if (!error) {
        setPasskeys(prev => prev.filter(p => p.id !== id));
      }
    } catch (error) {
      console.error(error);
    }
  };

  const passStrength = getPasswordStrength(newPassword, t);

  function UserFavoritesSection() {
    const { favorites, removeFavorite } = useFavorites();

    return (
      <div className="rounded-3xl p-6 sm:p-8 bg-white/90 backdrop-blur-xl border border-zinc-200/80 shadow-[0_10px_30px_rgba(0,0,0,0.03)] space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
          <h3 className="text-xs font-black text-zinc-950 uppercase tracking-wider flex items-center gap-2">
            <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
            <span>{t("account.saved", "Resurse & Favorite Salvate")}</span>
          </h3>
          <span className="px-2.5 py-1 rounded-full bg-amber-50 text-[10px] font-black text-amber-700 border border-amber-200/60">
            {favorites.length} {favorites.length === 1 ? t("account.savedResource", "Resursă") : t("account.savedResources", "Resurse")}
          </span>
        </div>

        {favorites.length === 0 ? (
          <div className="text-center py-8 px-4 rounded-2xl bg-zinc-50/80 border border-dashed border-zinc-200 space-y-2">
            <Bookmark className="h-8 w-8 text-zinc-300 mx-auto" />
            <p className="text-xs font-bold text-zinc-700">{t("account.noSaved", "Nu ai nicio resursă salvată încă")}</p>
            <p className="text-[11px] font-medium text-zinc-400 max-w-sm mx-auto">
              {t("account.savedHint", "Apasă pe steluța / bookmark-ul de pe lecțiile de electronică, pinout-uri sau calculatoarele radio pentru a le păstra aici.")}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {favorites.map((item) => (
              <div
                key={item.id}
                className="group relative flex flex-col justify-between p-4 rounded-2xl bg-white border border-zinc-200/80 hover:border-amber-400/80 hover:shadow-md transition-all duration-200"
              >
                <div className="space-y-1.5">
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-zinc-100 text-[9px] font-black uppercase tracking-wider text-zinc-600">
                    {item.category}
                  </span>
                  <Link
                    href={item.url}
                    className="block text-xs font-black text-zinc-950 group-hover:text-amber-600 transition-colors line-clamp-2"
                  >
                    {item.title}
                  </Link>
                </div>

                <div className="mt-3 flex items-center justify-between pt-2 border-t border-zinc-100">
                  <Link
                    href={item.url}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-zinc-500 hover:text-zinc-900 transition-colors"
                  >
                    <span>{t("account.open", "Deschide")}</span>
                    <ExternalLink className="h-3 w-3" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => removeFavorite(item.id)}
                    className="p-1.5 rounded-lg text-zinc-400 hover:text-rose-500 hover:bg-rose-50 transition-colors cursor-pointer"
                    title={t("account.deleteFavorite", "Șterge din favorite")}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  function UserBadgesSection() {
    const currentProfile = {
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
    };

    const userBadges = computeUserBadges(currentProfile, projects.length);
    const unlockedCount = userBadges.filter((b) => b.isUnlocked).length;

    return (
      <div className="rounded-3xl p-6 sm:p-8 bg-white/90 backdrop-blur-xl border border-zinc-200/80 shadow-[0_10px_30px_rgba(0,0,0,0.03)] space-y-5">
        <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
          <div className="space-y-0.5">
            <h3 className="text-xs font-black text-zinc-950 uppercase tracking-wider flex items-center gap-2">
              <Award className="h-4 w-4 text-amber-500" />
              <span>{t("account.achievements", "Realizările Tale Reznex")} ({unlockedCount}/{userBadges.length})</span>
            </h3>
            <p className="text-[11px] font-medium text-zinc-500">
              {t("account.badgesHint", "Insignele se deblochează automat când îți completezi profilul și publici proiecte.")}
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-amber-50 text-[10px] font-black text-amber-800 border border-amber-200/60 shrink-0">
            {Math.round((unlockedCount / userBadges.length) * 100)}% {t("account.progress", "Progres")}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {userBadges.map((item) => (
            <BadgeCard key={item.badge.id} item={item} compact={false} />
          ))}
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className={`${inter.variable} min-h-screen bg-zinc-50 text-zinc-950 font-sans flex items-center justify-center`}>
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-zinc-900" />
          <p className="text-xs font-black text-zinc-500 uppercase tracking-widest">{t("account.loadingProfile", "Se încărcă profilul...")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`${inter.variable} min-h-screen bg-[#fafafa] text-zinc-950 font-sans selection:bg-[#facc15] selection:text-black relative flex flex-col justify-between`}>
      <ReznexBackgroundLogo />
      <Navbar />

      <main className="relative z-10 pt-28 pb-16 px-4 sm:px-6 lg:px-8 flex-1">
        <div className="max-w-5xl mx-auto space-y-8">
          
          {/* HEADER HERO */}
          <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="text-center space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-200/80 bg-white/90 shadow-sm backdrop-blur-md">
              <ShieldCheck className="h-4 w-4 text-zinc-900" />
              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-600">
                {t("account.controlPanel", "Panou de Control Reznex")}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-950">
              {t("account.settingsTitle", "Setările Contului Tău")}
            </h1>

            <p className="text-xs sm:text-sm font-bold text-zinc-500 leading-relaxed max-w-md mx-auto">
              {t("account.settingsDescription", "Gestionează datele publice, portofoliul de proiecte și securitatea parolei.")}
            </p>
          </motion.div>

          {/* GRID PRINCIPAL */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">

            {/* COLOANA STÂNGA: AVATAR & IDENTITATE */}
            <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="lg:col-span-4 relative">
              <div className="rounded-3xl p-6 sm:p-8 bg-white/90 backdrop-blur-xl border border-zinc-200/80 shadow-[0_10px_30px_rgba(0,0,0,0.03)] flex flex-col items-center text-center sticky top-24">
                
                {/* AVATAR INTERACTIV */}
                <div
                  className="relative group cursor-pointer"
                  onClick={() => !uploadingAvatar && fileInputRef.current?.click()}
                >
                  <div className="absolute -inset-1 rounded-full bg-[#facc15] opacity-60 blur-md group-hover:opacity-100 transition-opacity" />
                  
                  <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-white bg-zinc-100 shadow-md flex items-center justify-center">
                    {avatarUrl ? (
                      <img src={avatarUrl} alt="Avatar" className="h-full w-full object-cover" />
                    ) : (
                      <User className="h-12 w-12 text-zinc-400" />
                    )}

                    {uploadingAvatar && (
                      <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-xs">
                        <Loader2 className="h-7 w-7 animate-spin text-zinc-900" />
                      </div>
                    )}

                    {!uploadingAvatar && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center rounded-full bg-zinc-950/75 text-white opacity-0 transition-all duration-200 group-hover:opacity-100 backdrop-blur-[2px]">
                        <Camera className="h-6 w-6 text-[#facc15]" />
                        <span className="mt-1 text-[10px] font-black uppercase tracking-wider">{t("account.change", "Schimbă")}</span>
                      </div>
                    )}
                  </div>
                </div>

                <input
                  type="file"
                  ref={fileInputRef}
                  className="hidden"
                  accept="image/*"
                  onChange={handleFileSelect}
                  disabled={uploadingAvatar}
                />

                <h2 className="mt-4 text-xl font-black tracking-tight text-zinc-950">
                  {username || t("account.user", "Utilizator")}
                </h2>
                <p className="text-xs font-bold text-zinc-400 break-all max-w-[200px] mt-0.5">
                  {email}
                </p>

                <div className="mt-6 w-full space-y-2">
                  <div className="rounded-2xl border border-zinc-200/80 bg-zinc-50/80 p-3 text-xs font-bold text-zinc-600 flex items-center justify-center gap-2">
                    <Sparkles className="h-4 w-4 shrink-0 text-amber-500" />
                    <span>{t("account.adjustPhoto", "Apasă pe foto pentru ajustare & zoom")}</span>
                  </div>

                  <Link
                    href={`/profile/${username || userId}`}
                    className="w-full rounded-2xl bg-zinc-900 hover:bg-zinc-800 text-white py-3 px-4 text-xs font-black flex items-center justify-center gap-2 transition-all shadow-md group"
                  >
                    <span>{t("account.viewPublic", "Vezi Profilul Public")}</span>
                    <ExternalLink className="h-4 w-4 text-[#facc15] group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* COLOANA DREAPTĂ: FORMULARE & PORTOFOLIU */}
            <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="lg:col-span-8 space-y-6">

              {/* FORMULAR 1: INFORMAȚII PROFIL */}
              <div className="rounded-3xl p-6 sm:p-8 bg-white/90 backdrop-blur-xl border border-zinc-200/80 shadow-[0_10px_30px_rgba(0,0,0,0.03)] space-y-5">
                <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                  <h3 className="text-xs font-black text-zinc-950 uppercase tracking-wider flex items-center gap-2">
                    <User className="h-4 w-4 text-amber-500" />
                    <span>{t("account.publicInfo", "Informații Profil Public")}</span>
                  </h3>
                  <Link
                    href={`/profile/${username || userId}`}
                    className="text-[11px] font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1"
                  >
                    <span>{t("account.preview", "Previzualizare Profil")}</span>
                    <ExternalLink className="h-3 w-3" />
                  </Link>
                </div>

                <form onSubmit={handleUpdateProfile} className="space-y-4">
                  {/* BANNER PRIVACY & SECURITATE REZNEX */}
                  <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4 space-y-3">
                    <div className="flex items-start gap-3">
                      <ShieldCheck className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <h4 className="text-xs font-black text-zinc-950 flex items-center gap-1.5">
                          <span>{t("account.privacy", "Confidențialitate & Protecție Date")}</span>
                          <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-700 text-[10px] font-black uppercase">
                            Safe Mode
                          </span>
                        </h4>
                        <p className="text-xs font-medium text-zinc-600 leading-relaxed">
                          {t("account.privateDescription", "Reznex pune securitatea ta pe primul loc. Profilul tău este Privat în mod prestabilit. Nimeni altcineva nu îți poate vedea biografia, rețelele sociale sau proiectele până când nu alegi explicit să îl schimbi în Public.")}
                        </p>
                      </div>
                    </div>

                    {/* SWITCH PENTRU STARE PROFIL */}
                    <div className="flex items-center justify-between pt-2 border-t border-amber-500/15">
                      <div className="flex items-center gap-2">
                        {isPrivate ? (
                          <div className="flex items-center gap-1.5 text-xs font-black text-zinc-900">
                            <Lock className="h-4 w-4 text-amber-500" />
                            <span>{t("account.private", "Cont Privat (Protejat - Recomandat)")}</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5 text-xs font-black text-emerald-600">
                            <Globe className="h-4 w-4 text-emerald-500" />
                            <span>{t("account.public", "Cont Public (Vizibil comunității)")}</span>
                          </div>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setIsPrivate((v) => !v)}
                        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out outline-none ${
                          isPrivate ? "bg-amber-500" : "bg-emerald-500"
                        }`}
                      >
                        <span
                          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                            isPrivate ? "translate-x-0" : "translate-x-5"
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-1.5">
                        {t("account.emailPermanent", "Adresă Email (Permanentă)")}
                      </label>
                      <div className="relative flex items-center">
                        <Mail className="pointer-events-none absolute left-4 h-4 w-4 text-zinc-400" />
                        <input
                          type="text"
                          value={email}
                          disabled
                          className="w-full rounded-2xl border border-zinc-200/60 bg-zinc-100/80 py-3.5 pl-11 pr-4 text-xs font-bold text-zinc-400 cursor-not-allowed"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-1.5">
                        Nume Utilizator (Username Public)
                      </label>
                      <div className="relative flex items-center">
                        <User className="pointer-events-none absolute left-4 h-4 w-4 text-zinc-400" />
                        <input
                          type="text"
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          placeholder="ex: maker_ionescu"
                          maxLength={20}
                          className="w-full rounded-2xl border border-zinc-200 bg-white py-3.5 pl-11 pr-4 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-[#facc15] focus:ring-2 focus:ring-[#facc15]/30 shadow-xs"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-1.5">
                        {t("account.fullName", "Nume Complet (Afișat pe Profil)")}
                      </label>
                      <div className="relative flex items-center">
                        <User className="pointer-events-none absolute left-4 h-4 w-4 text-zinc-400" />
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="ex: Alexandru Popescu"
                          className="w-full rounded-2xl border border-zinc-200 bg-white py-3.5 pl-11 pr-4 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-[#facc15] focus:ring-2 focus:ring-[#facc15]/30 shadow-xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-1.5">
                        {t("account.callsign", "Indicativ Radio / Callsign (Opțional)")}
                      </label>
                      <div className="relative flex items-center">
                        <Radio className="pointer-events-none absolute left-4 h-4 w-4 text-zinc-400" />
                        <input
                          type="text"
                          value={callsign}
                          onChange={(e) => setCallsign(e.target.value)}
                          placeholder="ex: YO3ABC"
                          className="w-full rounded-2xl border border-zinc-200 bg-white py-3.5 pl-11 pr-4 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-[#facc15] focus:ring-2 focus:ring-[#facc15]/30 shadow-xs uppercase"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-1.5">
                        {t("account.location", "Locație / Oraș")}
                      </label>
                      <div className="relative flex items-center">
                        <MapPin className="pointer-events-none absolute left-4 h-4 w-4 text-zinc-400" />
                        <input
                          type="text"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          placeholder="ex: București, România"
                          className="w-full rounded-2xl border border-zinc-200 bg-white py-3.5 pl-11 pr-4 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-[#facc15] focus:ring-2 focus:ring-[#facc15]/30 shadow-xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-1.5">
                        {t("account.communityRole", "Rol în Comunitate")}
                      </label>
                      <select
                        value={communityRole}
                        onChange={(e) => setCommunityRole(e.target.value)}
                        className="w-full rounded-2xl border border-zinc-200 bg-white py-3.5 px-4 text-xs font-bold text-zinc-900 outline-none transition-all focus:border-[#facc15] focus:ring-2 focus:ring-[#facc15]/30 shadow-xs"
                      >
                        <option value="Maker">Maker</option>
                        <option value="Radioamator">{tr("Radioamator", "Amateur Radio Operator")}</option>
                        <option value="Inginer Hardware">{tr("Inginer Hardware", "Hardware Engineer")}</option>
                        <option value="Developer Embedded">{tr("Developer Embedded", "Embedded Developer")}</option>
                        <option value="Cyber Security Student">{tr("Cyber Security Student", "Cybersecurity Student")}</option>
                        <option value="Pasionat IoT">{tr("Pasionat IoT", "IoT Enthusiast")}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-1.5">
                      {tr("Biografie / Despre Tine", "Bio / About You")}
                    </label>
                    <div className="relative">
                      <textarea
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        rows={3}
                        placeholder={t("account.bioPlaceholder", "Spune câteva cuvinte despre pasiunile tale în electronică, proiectele la care lucrezi sau domeniile tale de interes...")}
                        className="w-full rounded-2xl border border-zinc-200 bg-white p-4 text-xs font-medium text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-[#facc15] focus:ring-2 focus:ring-[#facc15]/30 shadow-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-1.5">
                      {t("account.skills", "Specializări & Tehnologii (Separate prin virgulă)")}
                    </label>
                    <div className="relative flex items-center">
                      <Cpu className="pointer-events-none absolute left-4 h-4 w-4 text-zinc-400" />
                      <input
                        type="text"
                        value={skills}
                        onChange={(e) => setSkills(e.target.value)}
                        placeholder="ex: ESP32, C++, PCB Design, LoRa, RF, KiCad"
                        className="w-full rounded-2xl border border-zinc-200 bg-white py-3.5 pl-11 pr-4 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-[#facc15] focus:ring-2 focus:ring-[#facc15]/30 shadow-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-1.5">
                        {t("account.github", "Link GitHub (Opțional)")}
                      </label>
                      <div className="relative flex items-center">
                        <GithubIcon className="pointer-events-none absolute left-4 h-4 w-4 text-zinc-400" />
                        <input
                          type="text"
                          value={githubUrl}
                          onChange={(e) => setGithubUrl(e.target.value)}
                          placeholder="https://github.com/username"
                          className="w-full rounded-2xl border border-zinc-200 bg-white py-3.5 pl-11 pr-4 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-[#facc15] focus:ring-2 focus:ring-[#facc15]/30 shadow-xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-1.5">
                        {t("account.website", "Website Personal (Opțional)")}
                      </label>
                      <div className="relative flex items-center">
                        <Globe className="pointer-events-none absolute left-4 h-4 w-4 text-zinc-400" />
                        <input
                          type="text"
                          value={websiteUrl}
                          onChange={(e) => setWebsiteUrl(e.target.value)}
                          placeholder="https://siteul-tau.ro"
                          className="w-full rounded-2xl border border-zinc-200 bg-white py-3.5 pl-11 pr-4 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-[#facc15] focus:ring-2 focus:ring-[#facc15]/30 shadow-xs"
                        />
                      </div>
                    </div>
                  </div>

                  {profileMessage.text && (
                    <div
                      className={`flex items-center gap-2.5 rounded-2xl border p-3.5 text-xs font-bold animate-in fade-in ${
                        profileMessage.isError
                          ? "border-rose-200 bg-rose-50 text-rose-600"
                          : "border-emerald-200 bg-emerald-50 text-emerald-700"
                      }`}
                    >
                      {profileMessage.isError ? (
                        <AlertCircle className="h-4 w-4 shrink-0 text-rose-500" />
                      ) : (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      )}
                      <span>{profileMessage.text}</span>
                    </div>
                  )}

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      disabled={updatingProfile}
                      className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#facc15] hover:bg-[#ebd024] px-6 py-3.5 text-xs font-black text-black transition-all shadow-[0_8px_20px_rgba(250,204,21,0.3)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 cursor-pointer border border-[#eab308]"
                    >
                      {updatingProfile ? (
                        <>
                          <span>{tr("Se salvează...", "Saving...")}</span>
                          <Loader2 className="h-4 w-4 animate-spin text-black" />
                        </>
                      ) : (
                        <>
                          <Save className="h-4 w-4 stroke-[2.5]" />
                          <span>{t("account.save", "Salvează Profilul")}</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>

              {/* REALIZĂRI & INSIGNE AUTOMATE */}
              <UserBadgesSection />

              {/* CARD FAVORITE & RESURSE SALVATE */}
              <UserFavoritesSection />

              {/* CARD PORTOFOLIU & PROIECTE */}
              <div className="rounded-3xl p-6 sm:p-8 bg-white/90 backdrop-blur-xl border border-zinc-200/80 shadow-[0_10px_30px_rgba(0,0,0,0.03)] space-y-4">
                <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                  <h3 className="text-xs font-black text-zinc-950 uppercase tracking-wider flex items-center gap-2">
                    <FolderCode className="h-4 w-4 text-amber-500" />
                    <span>{t("account.portfolio", "Portofoliul Tău Tehnic")}</span>
                  </h3>
                  <span className="px-2.5 py-1 rounded-full bg-zinc-100 text-[10px] font-black text-zinc-600">
                    {projects.length} {projects.length === 1 ? tr("Proiect", "Project") : tr("Proiecte", "Projects")}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-zinc-50/80 p-4 rounded-2xl border border-zinc-200/60">
                  <div className="space-y-1 text-center sm:text-left">
                    <p className="text-xs font-black text-zinc-900">{t("account.downloadPortfolio", "Descarcă PDF Portofoliu")}</p>
                    <p className="text-[11px] font-semibold text-zinc-500">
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
              </div>

              {/* SECTION NEWSLETTER REZNEX */}
              <div className="space-y-2">
                <h3 className="text-xs font-black text-zinc-950 uppercase tracking-wider px-1">
                  {t("account.newsletterHeading", "Newsletter & Technical Updates")}
                </h3>
                <NewsletterWidget className="w-full" />
              </div>

              {/* FORMULAR 2: SCHIMBARE PAROLĂ CU STRENGTH METER */}
              <div className="rounded-3xl p-6 sm:p-8 bg-white/90 backdrop-blur-xl border border-zinc-200/80 shadow-[0_10px_30px_rgba(0,0,0,0.03)] space-y-5">
                <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                  <h3 className="text-xs font-black text-zinc-950 uppercase tracking-wider flex items-center gap-2">
                    <Lock className="h-4 w-4 text-amber-500" />
                    <span>{t("account.passwordSecurity", "Securitate Parolă")}</span>
                  </h3>
                </div>

                <form onSubmit={handleUpdatePassword} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-1.5">
                        {t("account.newPassword", "Noua Parolă")}
                      </label>
                      <div className="relative flex items-center">
                        <Lock className="pointer-events-none absolute left-4 h-4 w-4 text-zinc-400" />
                        <input
                          type={showNewPassword ? "text" : "password"}
                          minLength={12}
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="••••••••••••"
                          className="w-full rounded-2xl border border-zinc-200 bg-white py-3.5 pl-11 pr-11 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-[#facc15] focus:ring-2 focus:ring-[#facc15]/30 shadow-xs"
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                          className="absolute right-4 text-zinc-400 hover:text-zinc-700 transition-colors cursor-pointer"
                        >
                          {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>

                      {/* STRENGTH METER */}
                      {newPassword && (
                        <div className="mt-2 space-y-1">
                          <div className="h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full transition-all duration-300 ${passStrength.color}`}
                              style={{ width: `${passStrength.score}%` }}
                            />
                          </div>
                          <p className="text-[10px] font-extrabold text-zinc-500 flex justify-between">
                            <span>{tr("Complexitate:", "Strength:")}</span>
                            <span className="text-zinc-900">{passStrength.label}</span>
                          </p>
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-1.5">
                        {t("account.confirmPasswordLabel", "Confirmă Parola")}
                      </label>
                      <div className="relative flex items-center">
                        <Lock className="pointer-events-none absolute left-4 h-4 w-4 text-zinc-400" />
                        <input
                          type={showConfirmPassword ? "text" : "password"}
                          minLength={12}
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="••••••••••••"
                          className="w-full rounded-2xl border border-zinc-200 bg-white py-3.5 pl-11 pr-11 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-[#facc15] focus:ring-2 focus:ring-[#facc15]/30 shadow-xs"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-4 text-zinc-400 hover:text-zinc-700 transition-colors cursor-pointer"
                        >
                          {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>
                  </div>

                  {passwordMessage.text && (
                    <div
                      className={`flex items-center gap-2.5 rounded-2xl border p-3.5 text-xs font-bold animate-in fade-in ${
                        passwordMessage.isError
                          ? "border-rose-200 bg-rose-50 text-rose-600"
                          : "border-emerald-200 bg-emerald-50 text-emerald-700"
                      }`}
                    >
                      {passwordMessage.isError ? (
                        <AlertCircle className="h-4 w-4 shrink-0 text-rose-500" />
                      ) : (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      )}
                      <span>{passwordMessage.text}</span>
                    </div>
                  )}

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      disabled={updatingPassword}
                      className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#facc15] hover:bg-[#ebd024] px-6 py-3.5 text-xs font-black text-black transition-all shadow-[0_8px_20px_rgba(250,204,21,0.3)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 cursor-pointer border border-[#eab308]"
                    >
                      {updatingPassword ? (
                        <>
                          <span>{tr("Se schimbă...", "Updating...")}</span>
                          <Loader2 className="h-4 w-4 animate-spin text-black" />
                        </>
                      ) : (
                        <>
                          <KeyRound className="h-4 w-4 stroke-[2.5]" />
                          <span>{t("account.changePassword", "Schimbă Parola")}</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>

              {/* SECȚIUNE PASSKEYS */}
              <div className="rounded-3xl p-6 sm:p-8 bg-white/90 backdrop-blur-xl border border-zinc-200/80 shadow-[0_10px_30px_rgba(0,0,0,0.03)] space-y-5">
                <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                  <h3 className="text-xs font-black text-zinc-950 uppercase tracking-wider flex items-center gap-2">
                    <Fingerprint className="h-4 w-4 text-emerald-500" />
                    <span>{t("account.passkeys", "Passkeys (Autentificare Biometrică)")}</span>
                  </h3>
                </div>

                <div className="space-y-4">
                  <p className="text-xs text-zinc-500 font-semibold leading-relaxed">
                    {t("account.passwordHint", "Loghează-te mai rapid și mai sigur folosind recunoașterea facială, amprenta sau codul PIN (Face ID, Touch ID, Windows Hello).")}
                  </p>

                  {passkeyMessage.text && (
                    <div
                      className={`flex items-center gap-2.5 rounded-2xl border p-3.5 text-xs font-bold animate-in fade-in ${
                        passkeyMessage.isError
                          ? "border-rose-200 bg-rose-50 text-rose-600"
                          : "border-emerald-200 bg-emerald-50 text-emerald-700"
                      }`}
                    >
                      {passkeyMessage.isError ? (
                        <AlertCircle className="h-4 w-4 shrink-0 text-rose-500" />
                      ) : (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      )}
                      <span>{passkeyMessage.text}</span>
                    </div>
                  )}

                  {passkeys.length > 0 ? (
                    <ul className="space-y-3">
                      {passkeys.map((pk) => (
                        <li key={pk.id} className="flex items-center justify-between p-4 rounded-2xl border border-zinc-200 bg-zinc-50/50">
                          <div>
                            <p className="text-xs font-black text-zinc-900">{pk.friendly_name || "Dispozitiv Passkey"}</p>
                            <p className="text-[10px] font-bold text-zinc-400 mt-0.5">{t("account.addedOn", "Adăugat pe")}: {new Date(pk.created_at).toLocaleDateString()}</p>
                          </div>
                          <button
                            onClick={() => handleDeletePasskey(pk.id)}
                            className="p-2 text-zinc-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                            title={t("account.deletePasskey", "Delete passkey")}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="p-4 rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/50 text-center">
                      <p className="text-xs font-bold text-zinc-400">{t("account.noPasskeys", "Nu ai niciun passkey salvat.")}</p>
                    </div>
                  )}

                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      onClick={handleRegisterPasskey}
                      disabled={registeringPasskey}
                      className="inline-flex items-center justify-center gap-2 rounded-2xl bg-zinc-900 hover:bg-zinc-800 px-6 py-3.5 text-xs font-black text-white transition-all shadow-[0_8px_20px_rgba(0,0,0,0.15)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 cursor-pointer"
                    >
                      {registeringPasskey ? (
                        <>
                          <span>{t("account.adding", "Se adaugă...")}</span>
                          <Loader2 className="h-4 w-4 animate-spin text-white" />
                        </>
                      ) : (
                        <>
                          <Fingerprint className="h-4 w-4" />
                          <span>{t("account.addPasskey", "Adaugă Passkey Nou")}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

            </motion.div>
          </div>
        </div>
      </main>

      {/* MODAL CROPPER PROFESIONAL AVATAR (NO-STRETCH SCALE & PAN) */}
      {cropOpen && cropSrc && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-zinc-950/70 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-sm rounded-3xl bg-white border border-white p-6 shadow-2xl backdrop-blur-2xl">
            
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-xs font-black text-zinc-950 uppercase tracking-wider">{t("account.adjustProfilePhoto", "Ajustează Poza de Profil")}</h3>
              <button
                onClick={closeCropModal}
                className="rounded-xl p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900 transition-colors cursor-pointer"
                aria-label={t("account.close", "Închide")}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Container Vizualizare Fixă */}
            <div
              className="relative mx-auto touch-none select-none overflow-hidden rounded-2xl bg-zinc-900 shadow-inner flex items-center justify-center"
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

              {/* Suprapunere Cerc Mască cu Border Galben */}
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
                  <Loader2 className="h-6 w-6 animate-spin text-white" />
                </div>
              )}
            </div>

            {/* Slider Zoom Profesional */}
            <div className="mt-5 space-y-2 px-1">
              <div className="flex items-center justify-between text-[10px] font-black uppercase text-zinc-400">
                <span className="flex items-center gap-1"><ZoomOut size={12} /> {t("account.zoomOut", "Micșorează")}</span>
                <span className="flex items-center gap-1">{t("account.zoomIn", "Mărește")} <ZoomIn size={12} /></span>
              </div>
              <input
                type="range"
                min={1}
                max={3}
                step={0.01}
                value={zoom}
                onChange={(e) => setZoom(parseFloat(e.target.value))}
                className="w-full accent-[#facc15] bg-zinc-200 rounded-lg h-2 cursor-pointer"
                aria-label="Zoom"
              />
            </div>

            <p className="mt-2 text-center text-[10px] font-extrabold text-zinc-400 uppercase tracking-wider">
              {t("account.dragPhoto", "Trage imaginea pentru încadrare")}
            </p>

            {/* Butoane Acțiuni Modal */}
            <div className="mt-5 flex gap-3">
              <button
                onClick={closeCropModal}
                className="flex-1 rounded-2xl border border-zinc-200/80 py-3 text-xs font-extrabold text-zinc-700 hover:bg-zinc-100 transition cursor-pointer"
              >
                {t("account.cancel", "Anulează")}
              </button>
              <button
                onClick={handleCropConfirm}
                disabled={!imgLoaded}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-2xl bg-[#facc15] hover:bg-[#ebd024] py-3 text-xs font-black text-black shadow-[0_8px_20px_rgba(250,204,21,0.3)] transition cursor-pointer disabled:opacity-60 border border-[#eab308]"
              >
                <Check className="h-4 w-4 stroke-[2.5]" />
                <span>{t("account.applyPhoto", "Aplică Poza")}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
