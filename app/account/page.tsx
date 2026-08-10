"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import DownloadPortfolioButton from "@/src/components/DownloadPortfolioButton";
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
  X,
  Check,
  Eye,
  EyeOff,
  Save,
  Sparkles,
} from "lucide-react";
import { supabase } from "@/lib/supabase";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

const USERNAME_REGEX = /^[a-zA-Z0-9_.]{3,20}$/;
const MAX_AVATAR_MB = 5;
const CROP_VIEWPORT = 260;
const OUTPUT_SIZE = 512;

// ─── ANIMAȚII FRAMER MOTION ───────────────────────────────────────────────

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const badgePopAnim: Variants = {
  hidden: { opacity: 0, scale: 0, y: 20, rotate: -10 },
  visible: (customDelay: number = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    rotate: 0,
    transition: { type: "spring", stiffness: 260, damping: 14, delay: customDelay },
  }),
};

// ─── BACKGROUND REZNEX ────────────────────────────────────────────────────

function ReznexBackgroundLogo() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center select-none">
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
      />
      <motion.div
        animate={{ rotate: [0, 360], scale: [1, 1.05, 1] }}
        transition={{
          rotate: { duration: 120, repeat: Infinity, ease: "linear" },
          scale: { duration: 12, repeat: Infinity, ease: "easeInOut" },
        }}
        className="w-[850px] h-[850px] sm:w-[1100px] sm:h-[1100px] relative opacity-[0.02] grayscale mix-blend-multiply"
      >
        <Image src="/vercel.svg" alt="Reznex Logo Background" fill priority className="object-contain" />
      </motion.div>
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-[#c8f044]/10 blur-[180px] rounded-full" />
    </div>
  );
}

// ─── BADGE LIQUID GLASS ───────────────────────────────────────────────────

function ScatteredGlassBadge({
  children,
  className = "",
  variant = "lime",
  rotateDeg = 0,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "lime" | "pink" | "dark" | "glass";
  rotateDeg?: number;
  delay?: number;
}) {
  const bgStyles = {
    lime: "bg-[#c8f044] text-black font-extrabold shadow-[0_12px_35px_rgba(200,240,68,0.45)] border border-[#e1f88a]",
    pink: "bg-[#ff9e99]/90 backdrop-blur-2xl text-black font-extrabold shadow-[0_12px_35px_rgba(255,158,153,0.35)] border border-[#ffc4c1]",
    dark: "bg-zinc-900/90 backdrop-blur-2xl text-white font-extrabold shadow-[0_14px_40px_rgba(0,0,0,0.6)] border border-white/20",
    glass: "bg-white/85 backdrop-blur-2xl text-zinc-950 font-extrabold shadow-[0_12px_35px_rgba(255,255,255,0.4)] border border-white",
  };

  return (
    <motion.div
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10px" }}
      variants={badgePopAnim}
      className={`absolute z-30 pointer-events-auto select-none cursor-pointer ${className}`}
    >
      <motion.div
        animate={{ y: [0, -8, 0], rotate: [rotateDeg, rotateDeg + 3, rotateDeg] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: delay * 0.2 }}
        whileHover={{ scale: 1.1, rotate: 0 }}
        className={`px-4 py-2 rounded-full text-xs sm:text-sm flex items-center gap-2 ${bgStyles[variant]}`}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </motion.div>
    </motion.div>
  );
}

function getFriendlyProfileError(err: any): string {
  const raw = (err?.message || "") as string;
  const lowered = raw.toLowerCase();
  const isDuplicate =
    err?.code === "23505" ||
    lowered.includes("duplicate key") ||
    lowered.includes("already exists") ||
    lowered.includes("username");

  if (isDuplicate) {
    return "Acest nume de utilizator este deja folosit. Te rugăm să alegi altul.";
  }
  return raw || "Nu s-a putut actualiza profilul. Încearcă din nou.";
}

// ─── PAGINA PRINCIPALĂ ACCOUNT ─────────────────────────────────────────────

export default function AccountPage() {
  const [loading, setLoading] = useState(true);
  const [updatingProfile, setUpdatingProfile] = useState(false);
  const [updatingPassword, setUpdatingPassword] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  const [userId, setUserId] = useState("");
  const [username, setUsername] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [email, setEmail] = useState("");
  const [projects, setProjects] = useState<any[]>([]);

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [profileMessage, setProfileMessage] = useState({ text: "", isError: false });
  const [passwordMessage, setPasswordMessage] = useState({ text: "", isError: false });

  // --- State Cropper ---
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

      // 1. Preluăm datele de profil
      const { data, error } = await supabase
        .from("profiles")
        .select("username, avatar_url")
        .eq("id", session.user.id)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setUsername(data.username || "");
        setAvatarUrl(data.avatar_url || "");
      }

 // 2. PRELUARE PROIECTE
const { data: userProjects, error: projectsErr } = await supabase
  .from("projects")
  .select("*")
  .eq("user_id", session.user.id)
  .order("created_at", { ascending: false });

console.log("ID Utilizator Curent:", session.user.id);
console.log("Proiecte returnate din Supabase:", userProjects);
console.log("Eroare Supabase (dacă există):", projectsErr);

if (!projectsErr && userProjects) {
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
        text: "Username-ul trebuie să aibă 3-20 caractere: litere, cifre, „_” sau „.”.",
        isError: true,
      });
      return;
    }

    setUpdatingProfile(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Utilizator neautentificat");

      const { error } = await supabase
        .from("profiles")
        .upsert({
          id: user.id,
          username: trimmed,
          avatar_url: avatarUrl,
          updated_at: new Date().toISOString(),
        });

      if (error) throw error;
      setUsername(trimmed);
      setProfileMessage({ text: "Profilul a fost actualizat cu succes!", isError: false });
    } catch (err: any) {
      setProfileMessage({ text: getFriendlyProfileError(err), isError: true });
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

    if (newPassword.length < 6) {
      setPasswordMessage({ text: "Parola trebuie să aibă cel puțin 6 caractere.", isError: true });
      return;
    }

    setUpdatingPassword(true);

    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw error;

      setPasswordMessage({ text: "Parola a fost modificată cu succes!", isError: false });
      setNewPassword("");
      setConfirmPassword("");
    } catch (err: any) {
      setPasswordMessage({ text: err.message || "Nu s-a putut modifica parola.", isError: true });
    } finally {
      setUpdatingPassword(false);
    }
  };

  const uploadAvatarFile = async (file: File | Blob) => {
    try {
      setUploadingAvatar(true);
      setProfileMessage({ text: "", isError: false });

      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const filePath = `${user.id}-${Math.random()}.jpg`;

      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(filePath, file, { upsert: true, contentType: "image/jpeg" });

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

      setProfileMessage({ text: "Imaginea de profil a fost actualizată!", isError: false });
    } catch (err: any) {
      setProfileMessage({ text: "Eroare la încărcarea imaginii. Încearcă din nou.", isError: true });
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];

    if (!file.type.startsWith("image/")) {
      setProfileMessage({ text: "Fișierul trebuie să fie o imagine.", isError: true });
      return;
    }
    if (file.size > MAX_AVATAR_MB * 1024 * 1024) {
      setProfileMessage({ text: `Imaginea trebuie să aibă sub ${MAX_AVATAR_MB}MB.`, isError: true });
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

  const clampOffset = useCallback(
    (nx: number, ny: number, currentZoom: number) => {
      if (!naturalSize.w || !naturalSize.h) return { x: 0, y: 0 };
      const baseScale = Math.max(CROP_VIEWPORT / naturalSize.w, CROP_VIEWPORT / naturalSize.h);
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
    [naturalSize]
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

  const handleCropConfirm = () => {
    const img = imgElRef.current;
    if (!img || !naturalSize.w || !naturalSize.h) return;

    const baseScale = Math.max(CROP_VIEWPORT / naturalSize.w, CROP_VIEWPORT / naturalSize.h);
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
      0.92
    );
  };

  const dispW = naturalSize.w ? naturalSize.w * Math.max(CROP_VIEWPORT / naturalSize.w, CROP_VIEWPORT / naturalSize.h) * zoom : 0;
  const dispH = naturalSize.h ? naturalSize.h * Math.max(CROP_VIEWPORT / naturalSize.w, CROP_VIEWPORT / naturalSize.h) * zoom : 0;

  if (loading) {
    return (
      <div className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans flex items-center justify-center`}>
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-zinc-900" />
          <p className="text-xs font-bold text-zinc-500">Se încarcă datele contului...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans selection:bg-[#c8f044] selection:text-black relative flex flex-col justify-between`}>
      <ReznexBackgroundLogo />
      <Navbar />

      <main className="relative z-10 pt-28 pb-16 px-4 sm:px-6 lg:px-8 flex-1">
        <div className="max-w-5xl mx-auto space-y-8">
          
          {/* HEADER HERO */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="text-center space-y-3"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-200 bg-white/80 shadow-xs backdrop-blur-md">
              <ShieldCheck className="h-4 w-4 text-zinc-900" />
              <span className="text-[11px] font-black uppercase tracking-widest text-zinc-500">
                panou de control
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-950">
              setările contului tău.
            </h1>

            <p className="text-xs sm:text-sm font-semibold text-zinc-500 leading-relaxed max-w-md mx-auto">
              actualizează-ți datele profilului public și securitatea parolei Reznex.
            </p>
          </motion.div>

          {/* GRID PRINCIPAL */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">

            {/* COLOANA STÂNGA: CARD AVATAR & IDENTITATE */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="lg:col-span-4 relative"
            >
              <ScatteredGlassBadge variant="lime" className="-top-4 -right-2" rotateDeg={-4} delay={0.1}>
                <Sparkles size={14} /> Profil Activ
              </ScatteredGlassBadge>

              <div className="rounded-3xl p-6 sm:p-8 bg-white/85 backdrop-blur-2xl border border-white shadow-[0_15px_45px_rgba(0,0,0,0.03)] flex flex-col items-center text-center sticky top-24">
                
                {/* AVATAR INTERACTIV */}
                <div
                  className="relative group cursor-pointer"
                  onClick={() => !uploadingAvatar && fileInputRef.current?.click()}
                >
                  <div className="absolute -inset-1 rounded-full bg-[#c8f044] opacity-50 blur-md group-hover:opacity-100 transition-opacity" />
                  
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
                      <div className="absolute inset-0 flex flex-col items-center justify-center rounded-full bg-zinc-950/70 text-white opacity-0 transition-all duration-200 group-hover:opacity-100 backdrop-blur-[2px]">
                        <Camera className="h-6 w-6 text-[#c8f044]" />
                        <span className="mt-1 text-[10px] font-extrabold uppercase tracking-wider">Schimbă</span>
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
                  {username || "Utilizator"}
                </h2>
                <p className="text-xs font-semibold text-zinc-400 break-all max-w-[200px] mt-0.5">
                  {email}
                </p>

                <div className="mt-6 w-full rounded-2xl border border-zinc-200/80 bg-white/60 p-3 text-xs font-bold text-zinc-500 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 shrink-0 text-zinc-900" />
                  <span>Apasă pe avatar pentru a încărca o poză nouă.</span>
                </div>

                {/* BUTON DESCARCĂ PORTOFOLIU PDF */}
<div className="mt-4 w-full flex justify-center">
  <DownloadPortfolioButton 
    user={{
      id: userId, // Folosește UUID-ul complet
      full_name: username || "petru",
      role: "Inginer / Maker Reznex"
    }} 
    projects={projects} 
  />
</div>

              </div>
            </motion.div>

            {/* COLOANA DREAPTĂ: FORMULARE */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="lg:col-span-8 space-y-6"
            >

              {/* FORMULAR 1: INFORMAȚII PROFIL */}
              <div className="rounded-3xl p-6 sm:p-8 bg-white/85 backdrop-blur-2xl border border-white shadow-[0_15px_45px_rgba(0,0,0,0.03)] space-y-5">
                <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                  <h3 className="text-sm font-black text-zinc-950 uppercase tracking-wider flex items-center gap-2">
                    <User className="h-4 w-4 text-zinc-900" />
                    <span>Informații Profil</span>
                  </h3>
                </div>

                <form onSubmit={handleUpdateProfile} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-1.5">
                      Adresă Email (Permanentă)
                    </label>
                    <div className="relative flex items-center">
                      <Mail className="pointer-events-none absolute left-4 h-4 w-4 text-zinc-400" />
                      <input
                        type="text"
                        value={email}
                        disabled
                        className="w-full rounded-2xl border border-zinc-200/50 bg-zinc-100/70 py-3.5 pl-11 pr-4 text-xs font-bold text-zinc-400 cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-1.5">
                      Nume Utilizator (Username)
                    </label>
                    <div className="relative flex items-center">
                      <User className="pointer-events-none absolute left-4 h-4 w-4 text-zinc-400" />
                      <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="ex: maker_ionescu"
                        maxLength={20}
                        className="w-full rounded-2xl border border-zinc-200/80 bg-white/80 py-3.5 pl-11 pr-4 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 shadow-xs"
                      />
                    </div>
                    <p className="mt-1 text-[11px] font-semibold text-zinc-400">
                      3-20 caractere: litere, cifre, „_” sau „.”
                    </p>
                  </div>

                  {profileMessage.text && (
                    <div
                      className={`flex items-center gap-2.5 rounded-2xl border p-3.5 text-xs font-bold animate-in fade-in ${
                        profileMessage.isError
                          ? "border-rose-200 bg-rose-50/80 text-rose-600"
                          : "border-emerald-200 bg-emerald-50/80 text-emerald-700"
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
                      className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#c8f044] hover:bg-[#b5db30] px-6 py-3.5 text-xs font-black text-black transition-all shadow-[0_10px_25px_rgba(200,240,68,0.35)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 cursor-pointer"
                    >
                      {updatingProfile ? (
                        <>
                          <span>Se salvează...</span>
                          <Loader2 className="h-4 w-4 animate-spin text-black" />
                        </>
                      ) : (
                        <>
                          <Save className="h-4 w-4 stroke-[2.5]" />
                          <span>Salvează Modificările</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>

              {/* FORMULAR 2: SCHIMBARE PAROLĂ */}
              <div className="rounded-3xl p-6 sm:p-8 bg-white/85 backdrop-blur-2xl border border-white shadow-[0_15px_45px_rgba(0,0,0,0.03)] space-y-5">
                <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                  <h3 className="text-sm font-black text-zinc-950 uppercase tracking-wider flex items-center gap-2">
                    <Lock className="h-4 w-4 text-zinc-900" />
                    <span>Securitate Parolă</span>
                  </h3>
                </div>

                <form onSubmit={handleUpdatePassword} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-1.5">
                        Noua Parolă
                      </label>
                      <div className="relative flex items-center">
                        <Lock className="pointer-events-none absolute left-4 h-4 w-4 text-zinc-400" />
                        <input
                          type={showNewPassword ? "text" : "password"}
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="••••••••••••"
                          className="w-full rounded-2xl border border-zinc-200/80 bg-white/80 py-3.5 pl-11 pr-11 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 shadow-xs"
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                          className="absolute right-4 text-zinc-400 hover:text-zinc-700 transition-colors cursor-pointer"
                        >
                          {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-1.5">
                        Confirmă Parola
                      </label>
                      <div className="relative flex items-center">
                        <Lock className="pointer-events-none absolute left-4 h-4 w-4 text-zinc-400" />
                        <input
                          type={showConfirmPassword ? "text" : "password"}
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="••••••••••••"
                          className="w-full rounded-2xl border border-zinc-200/80 bg-white/80 py-3.5 pl-11 pr-11 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 shadow-xs"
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
                          ? "border-rose-200 bg-rose-50/80 text-rose-600"
                          : "border-emerald-200 bg-emerald-50/80 text-emerald-700"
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
                      className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#c8f044] hover:bg-[#b5db30] px-6 py-3.5 text-xs font-black text-black transition-all shadow-[0_10px_25px_rgba(200,240,68,0.35)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 cursor-pointer"
                    >
                      {updatingPassword ? (
                        <>
                          <span>Se schimba...</span>
                          <Loader2 className="h-4 w-4 animate-spin text-black" />
                        </>
                      ) : (
                        <>
                          <Lock className="h-4 w-4 stroke-[2.5]" />
                          <span>Schimbă Parola</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>

            </motion.div>
          </div>
        </div>
      </main>

      {/* MODAL CROPPER AVATAR */}
      {cropOpen && cropSrc && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-zinc-950/60 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-sm rounded-3xl bg-white/95 border border-white p-6 shadow-2xl backdrop-blur-2xl">
            
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-black text-zinc-950">Ajustează Poză Profil</h3>
              <button
                onClick={closeCropModal}
                className="rounded-xl p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900 transition-colors cursor-pointer"
                aria-label="Închide"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              className="relative mx-auto touch-none select-none overflow-hidden rounded-2xl bg-zinc-900 shadow-inner"
              style={{ width: CROP_VIEWPORT, height: CROP_VIEWPORT, cursor: "grab" }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            >
              <img
                ref={imgElRef}
                src={cropSrc}
                alt=""
                draggable={false}
                onLoad={(e) => {
                  const el = e.currentTarget;
                  setNaturalSize({ w: el.naturalWidth, h: el.naturalHeight });
                  setImgLoaded(true);
                }}
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  width: dispW || "auto",
                  height: dispH || "auto",
                  transform: `translate(-50%, -50%) translate(${offset.x}px, ${offset.y}px)`,
                  visibility: imgLoaded ? "visible" : "hidden",
                }}
              />

              <div
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-[#c8f044]"
                style={{
                  width: CROP_VIEWPORT - 8,
                  height: CROP_VIEWPORT - 8,
                  boxShadow: "0 0 0 9999px rgba(0, 0, 0, 0.65)",
                }}
              />

              {!imgLoaded && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Loader2 className="h-6 w-6 animate-spin text-white" />
                </div>
              )}
            </div>

            <div className="mt-5 flex items-center gap-3 px-1">
              <ZoomIn className="h-4 w-4 shrink-0 text-zinc-400" />
              <input
                type="range"
                min={1}
                max={3}
                step={0.01}
                value={zoom}
                onChange={(e) => setZoom(parseFloat(e.target.value))}
                className="w-full accent-[#c8f044] bg-zinc-200 rounded-lg h-1.5 cursor-pointer"
                aria-label="Zoom"
              />
            </div>

            <p className="mt-2 text-center text-[11px] font-semibold text-zinc-400">
              Trage imaginea pentru a o poziționa în cerc
            </p>

            <div className="mt-5 flex gap-3">
              <button
                onClick={closeCropModal}
                className="flex-1 rounded-2xl border border-zinc-200/80 py-3 text-xs font-bold text-zinc-700 hover:bg-zinc-100 transition cursor-pointer"
              >
                Anulează
              </button>
              <button
                onClick={handleCropConfirm}
                disabled={!imgLoaded}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-2xl bg-[#c8f044] hover:bg-[#b5db30] py-3 text-xs font-black text-black shadow-[0_8px_20px_rgba(200,240,68,0.35)] transition cursor-pointer disabled:opacity-60"
              >
                <Check className="h-4 w-4 stroke-[2.5]" />
                <span>Confirmat</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}