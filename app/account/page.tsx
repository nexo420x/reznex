"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { createClient } from "@/lib/supabase";
import Navbar from "@/src/components/Navbar";
import {
  User, Mail, Lock, Camera, Loader2, CheckCircle2, AlertTriangle,
  ShieldCheck, ZoomIn, X, Check, Eye, EyeOff, Save, Sparkles
} from "lucide-react";
import Image from "next/image";

const USERNAME_REGEX = /^[a-zA-Z0-9_.]{3,20}$/;
const MAX_AVATAR_MB = 5;
const CROP_VIEWPORT = 260; // dimensiune afișată a zonei de crop, în px
const OUTPUT_SIZE = 512;   // dimensiunea imaginii finale, în px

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

export default function AccountPage() {
  const [loading, setLoading] = useState(true);
  const [updatingProfile, setUpdatingProfile] = useState(false);
  const [updatingPassword, setUpdatingPassword] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  const [username, setUsername] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [email, setEmail] = useState("");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [profileMessage, setProfileMessage] = useState({ text: "", isError: false });
  const [passwordMessage, setPasswordMessage] = useState({ text: "", isError: false });

  // --- State pentru cropper ---
  const [cropOpen, setCropOpen] = useState(false);
  const [cropSrc, setCropSrc] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [naturalSize, setNaturalSize] = useState({ w: 0, h: 0 });
  const [imgLoaded, setImgLoaded] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const imgElRef = useRef<HTMLImageElement>(null);
  const dragRef = useRef<{ startX: number; startY: number; startOffX: number; startOffY: number } | null>(null);

  const supabase = createClient();

  useEffect(() => {
    async function getProfile() {
      try {
        const { data: { session } } = await supabase.auth.getSession();

        if (!session) {
          window.location.href = "/login";
          return;
        }

        setEmail(session.user.email || "");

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
      } catch (err) {
        console.error("Eroare la încărcarea profilului:", err);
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

  // --- Trimite fișierul (deja recadrat) în Supabase Storage ---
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

  // --- Selectarea fișierului deschide cropper-ul ---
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
      <div className="flex min-h-screen items-center justify-center bg-white text-slate-900">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-slate-950" />
          <p className="text-xs font-medium text-slate-500">Se încarcă datele profilului...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-cyan-500 selection:text-white">
      <Navbar />

      <main className="relative min-h-[calc(100vh-4rem)] overflow-hidden px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {/* Ambient Liquid Glows */}
        <div className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 h-[600px] w-[600px] rounded-full bg-gradient-to-tr from-cyan-200/40 to-blue-200/30 blur-[150px]" />
        <div className="pointer-events-none absolute top-1/2 right-10 h-[400px] w-[400px] rounded-full bg-slate-100/80 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-5xl space-y-8">
          
          {/* Header Pagina */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-md">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                  Setări Cont
                </h1>
                <p className="mt-0.5 text-xs font-medium text-slate-500">
                  Gestionează datele de identificare și securitatea profilului tău Reznex.
                </p>
              </div>
            </div>
            
            <div className="hidden sm:block">
              <Image
                src="/logo.png"
                alt="Reznex Logo"
                width={140}
                height={40}
                priority
                className="h-24 w-auto object-contain opacity-80"
              />
            </div>
          </div>

          {/* Structură Principală Grid */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">

            {/* Coloana Stânga: Card Avatar & Identitate */}
            <div className="lg:col-span-4">
              <div className="sticky top-24 flex flex-col items-center rounded-3xl border border-slate-100 bg-white/80 p-6 text-center shadow-[0_20px_50px_rgba(0,0,0,0.04)] backdrop-blur-xl">
                
                {/* Frame Avatar cu efect de hover */}
                <div
                  className="relative group cursor-pointer"
                  onClick={() => !uploadingAvatar && fileInputRef.current?.click()}
                >
                  <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 opacity-20 blur group-hover:opacity-40 transition-opacity" />
                  
                  <div className="relative h-28 w-28 overflow-hidden rounded-full border-4 border-white bg-slate-50 shadow-inner flex items-center justify-center">
                    {avatarUrl ? (
                      <img src={avatarUrl} alt="Avatar" className="h-full w-full object-cover" />
                    ) : (
                      <User className="h-12 w-12 text-slate-300" />
                    )}

                    {uploadingAvatar && (
                      <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-xs">
                        <Loader2 className="h-7 w-7 animate-spin text-slate-950" />
                      </div>
                    )}

                    {!uploadingAvatar && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center rounded-full bg-slate-950/40 opacity-0 transition-all duration-200 group-hover:opacity-100 backdrop-blur-[2px]">
                        <Camera className="h-6 w-6 text-white" />
                        <span className="mt-1 text-[10px] font-bold text-white uppercase tracking-wider">Schimbă</span>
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

                <h2 className="mt-4 text-lg font-black tracking-tight text-slate-950">
                  {username || "Utilizator"}
                </h2>
                <p className="text-xs font-medium text-slate-400 break-all max-w-[220px]">
                  {email}
                </p>

                <div className="mt-6 w-full rounded-2xl border border-slate-100 bg-slate-50/60 p-3.5 text-xs font-medium text-slate-500 flex items-center gap-2.5">
                  <Sparkles className="h-4 w-4 shrink-0 text-cyan-600" />
                  <span>Apasă pe avatar pentru a recadra o poză nouă.</span>
                </div>
              </div>
            </div>

            {/* Coloana Dreaptă: Formular Profil + Formular Parolă */}
            <div className="lg:col-span-8 space-y-6">

              {/* Formular 1: Informații Profil */}
              <form onSubmit={handleUpdateProfile} className="rounded-3xl border border-slate-100 bg-white/80 p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.04)] backdrop-blur-xl space-y-5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <h3 className="text-base font-extrabold text-slate-950 flex items-center gap-2">
                    <User className="h-4 w-4 text-slate-400" />
                    <span>Informații Profil</span>
                  </h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-slate-800">
                      Adresă Email (Fixă)
                    </label>
                    <div className="relative flex items-center">
                      <Mail className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        value={email}
                        disabled
                        className="w-full rounded-2xl border border-slate-200/60 bg-slate-100/70 py-3 pl-10 pr-4 text-xs font-medium text-slate-400 outline-none cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-slate-800">
                      Nume Utilizator (Username)
                    </label>
                    <div className="relative flex items-center">
                      <User className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full rounded-2xl border border-slate-200/80 bg-slate-50/50 py-3 pl-10 pr-4 text-xs text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-slate-950 focus:bg-white focus:ring-2 focus:ring-slate-950/5"
                        placeholder="ex: maker_ionescu"
                        maxLength={20}
                      />
                    </div>
                    <p className="mt-1.5 text-[11px] font-medium text-slate-400">
                      3-20 caractere: doar litere, cifre, „_” sau „.”
                    </p>
                  </div>
                </div>

                {profileMessage.text && (
                  <div
                    className={`flex items-center gap-2.5 rounded-2xl border p-3.5 text-xs font-medium animate-in fade-in ${
                      profileMessage.isError
                        ? "border-rose-200 bg-rose-50/80 text-rose-600"
                        : "border-emerald-200 bg-emerald-50/80 text-emerald-700"
                    }`}
                  >
                    {profileMessage.isError ? (
                      <AlertTriangle className="h-4 w-4 shrink-0 text-rose-500" />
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
                    className="flex items-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-xs font-bold text-white shadow-md hover:bg-slate-800 transition-all active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {updatingProfile ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Se salvează...</span>
                      </>
                    ) : (
                      <>
                        <Save className="h-4 w-4" />
                        <span>Salvează modificările</span>
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* Formular 2: Securitate Parolă */}
              <form onSubmit={handleUpdatePassword} className="rounded-3xl border border-slate-100 bg-white/80 p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.04)] backdrop-blur-xl space-y-5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <h3 className="text-base font-extrabold text-slate-950 flex items-center gap-2">
                    <Lock className="h-4 w-4 text-slate-400" />
                    <span>Securitate Cont</span>
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-slate-800">
                      Noua Parolă
                    </label>
                    <div className="relative flex items-center">
                      <Lock className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400" />
                      <input
                        type={showNewPassword ? "text" : "password"}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full rounded-2xl border border-slate-200/80 bg-slate-50/50 py-3 pl-10 pr-10 text-xs text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-slate-950 focus:bg-white focus:ring-2 focus:ring-slate-950/5"
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3.5 text-slate-400 hover:text-slate-700 transition-colors"
                      >
                        {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-slate-800">
                      Confirmă Noua Parolă
                    </label>
                    <div className="relative flex items-center">
                      <Lock className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400" />
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full rounded-2xl border border-slate-200/80 bg-slate-50/50 py-3 pl-10 pr-10 text-xs text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-slate-950 focus:bg-white focus:ring-2 focus:ring-slate-950/5"
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3.5 text-slate-400 hover:text-slate-700 transition-colors"
                      >
                        {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                </div>

                {passwordMessage.text && (
                  <div
                    className={`flex items-center gap-2.5 rounded-2xl border p-3.5 text-xs font-medium animate-in fade-in ${
                      passwordMessage.isError
                        ? "border-rose-200 bg-rose-50/80 text-rose-600"
                        : "border-emerald-200 bg-emerald-50/80 text-emerald-700"
                    }`}
                  >
                    {passwordMessage.isError ? (
                      <AlertTriangle className="h-4 w-4 shrink-0 text-rose-500" />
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
                    className="flex items-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-xs font-bold text-white shadow-md hover:bg-slate-800 transition-all active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {updatingPassword ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Se modifică...</span>
                      </>
                    ) : (
                      <>
                        <Lock className="h-4 w-4" />
                        <span>Schimbă parola</span>
                      </>
                    )}
                  </button>
                </div>
              </form>

            </div>
          </div>
        </div>
      </main>

      {/* Modal de recadrare avatar (Liquid Style) */}
      {cropOpen && cropSrc && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-sm rounded-3xl bg-white/95 p-6 shadow-2xl backdrop-blur-xl border border-slate-100">
            
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-black text-slate-950">Ajustează încadrarea</h3>
              <button
                onClick={closeCropModal}
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                aria-label="Închide"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              className="relative mx-auto touch-none select-none overflow-hidden rounded-2xl bg-slate-950 shadow-inner"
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

              {/* Ghid circular cu mască dinamică */}
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white/90 shadow-2xl"
                style={{
                  width: CROP_VIEWPORT - 8,
                  height: CROP_VIEWPORT - 8,
                  boxShadow: "0 0 0 9999px rgba(15, 23, 42, 0.65)",
                }}
              />

              {!imgLoaded && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Loader2 className="h-6 w-6 animate-spin text-white/80" />
                </div>
              )}
            </div>

            <div className="mt-5 flex items-center gap-3 px-1">
              <ZoomIn className="h-4 w-4 shrink-0 text-slate-400" />
              <input
                type="range"
                min={1}
                max={3}
                step={0.01}
                value={zoom}
                onChange={(e) => setZoom(parseFloat(e.target.value))}
                className="w-full accent-slate-950"
                aria-label="Zoom"
              />
            </div>

            <p className="mt-2 text-center text-[11px] font-medium text-slate-400">
              Trage imaginea cu cursorul pentru a o poziționa perfect
            </p>

            <div className="mt-5 flex gap-3">
              <button
                onClick={closeCropModal}
                className="flex-1 rounded-2xl border border-slate-200/80 py-3 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
              >
                Anulează
              </button>
              <button
                onClick={handleCropConfirm}
                disabled={!imgLoaded}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-2xl bg-slate-950 py-3 text-xs font-bold text-white shadow-md hover:bg-slate-800 transition active:scale-[0.98] disabled:opacity-60"
              >
                <Check className="h-4 w-4" />
                <span>Salvează</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}