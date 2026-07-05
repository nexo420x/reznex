"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { createClient } from "@/lib/supabase";
import Navbar from "@/src/components/Navbar";
import {
  User, Mail, Lock, Camera, Loader2, CheckCircle2, AlertTriangle,
  ShieldCheck, ZoomIn, X, Check,
} from "lucide-react";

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

  // --- Selectarea fișierului deschide cropper-ul, nu face upload direct ---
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

  // Re-clampăm offsetul de fiecare dată când se schimbă zoom-ul, ca imaginea
  // să nu lase spații goale în afara cercului.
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
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-7 w-7 animate-spin text-gray-900" />
          <p className="text-sm text-gray-400">Se încarcă profilul...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <main className="min-h-[calc(100vh-4rem)] bg-gray-50/50 px-4 py-10 text-gray-900 sm:px-6 sm:py-12">
        <div className="mx-auto max-w-3xl space-y-6 sm:space-y-8">

          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-gray-400" />
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl">Setări Cont</h1>
              <p className="mt-0.5 text-sm text-gray-500">Gestionează datele de profil și securitatea contului tău Reznex.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3">

            <div className="flex flex-col items-center rounded-2xl border border-gray-200 bg-white p-6 shadow-sm h-fit">
              <div
                className="relative group cursor-pointer"
                onClick={() => !uploadingAvatar && fileInputRef.current?.click()}
              >
                <div className="absolute -inset-1.5 rounded-full bg-gradient-to-br from-gray-200 via-gray-100 to-transparent opacity-70 blur-sm" />

                <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-white bg-gray-100 shadow-md flex items-center justify-center">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="Avatar" className="h-full w-full object-cover" />
                  ) : (
                    <User className="h-10 w-10 text-gray-400" />
                  )}

                  {uploadingAvatar && (
                    <div className="absolute inset-0 flex items-center justify-center bg-white/70">
                      <Loader2 className="h-6 w-6 animate-spin text-gray-900" />
                    </div>
                  )}

                  {!uploadingAvatar && (
                    <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40 opacity-0 transition group-hover:opacity-100">
                      <Camera className="h-5 w-5 text-white" />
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
              <h2 className="mt-4 font-semibold text-gray-950">{username || "Utilizator"}</h2>
              <p className="mt-1 max-w-[180px] text-center text-xs text-gray-400">
                {uploadingAvatar ? "Se încarcă imaginea..." : "Apasă pe imagine pentru a o schimba"}
              </p>
            </div>

            <div className="md:col-span-2 space-y-6">

              <form onSubmit={handleUpdateProfile} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm space-y-4">
                <h3 className="text-base font-semibold text-gray-950">Informații Profil</h3>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">Adresă Email (Permanentă)</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={email}
                      disabled
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-10 py-2.5 text-sm text-gray-400 outline-none cursor-not-allowed"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">Nume Utilizator (Username)</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-white px-10 py-2.5 text-sm text-gray-900 outline-none transition focus:border-gray-400"
                      placeholder="ex: maker_ionescu"
                      maxLength={20}
                    />
                  </div>
                  <p className="mt-1.5 text-xs text-gray-400">3-20 caractere: litere, cifre, „_” sau „.”</p>
                </div>

                {profileMessage.text && (
                  <div
                    className={`flex gap-2 rounded-xl border p-3 text-sm font-medium animate-fade-in ${
                      profileMessage.isError
                        ? "border-red-100 bg-red-50/50 text-red-700"
                        : "border-emerald-100 bg-emerald-50/50 text-emerald-700"
                    }`}
                  >
                    {profileMessage.isError ? (
                      <AlertTriangle className="h-5 w-5 shrink-0 text-red-500" />
                    ) : (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                    )}
                    <span>{profileMessage.text}</span>
                  </div>
                )}

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={updatingProfile}
                    className="rounded-xl bg-gray-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-gray-800 hover:shadow disabled:opacity-50 disabled:hover:bg-gray-900"
                  >
                    {updatingProfile ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Se salvează...
                      </span>
                    ) : (
                      "Salvează modificările"
                    )}
                  </button>
                </div>
              </form>

              <form onSubmit={handleUpdatePassword} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm space-y-4">
                <h3 className="text-base font-semibold text-gray-950">Securitate Cont</h3>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">Noua Parolă</label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-white px-10 py-2.5 text-sm text-gray-900 outline-none transition focus:border-gray-400"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">Confirmă Noua Parolă</label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-white px-10 py-2.5 text-sm text-gray-900 outline-none transition focus:border-gray-400"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                {passwordMessage.text && (
                  <div
                    className={`flex gap-2 rounded-xl border p-3 text-sm font-medium animate-fade-in ${
                      passwordMessage.isError
                        ? "border-red-100 bg-red-50/50 text-red-700"
                        : "border-emerald-100 bg-emerald-50/50 text-emerald-700"
                    }`}
                  >
                    {passwordMessage.isError ? (
                      <AlertTriangle className="h-5 w-5 shrink-0 text-red-500" />
                    ) : (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                    )}
                    <span>{passwordMessage.text}</span>
                  </div>
                )}

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={updatingPassword}
                    className="rounded-xl bg-gray-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-gray-800 hover:shadow disabled:opacity-50 disabled:hover:bg-gray-900"
                  >
                    {updatingPassword ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Se modifică...
                      </span>
                    ) : (
                      "Schimbă parola"
                    )}
                  </button>
                </div>
              </form>

            </div>
          </div>
        </div>
      </main>

      {/* Modal de recadrare avatar */}
      {cropOpen && cropSrc && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-950/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-semibold text-gray-950">Ajustează încadrarea</h3>
              <button
                onClick={closeCropModal}
                className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                aria-label="Închide"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              className="relative mx-auto touch-none select-none overflow-hidden rounded-2xl bg-gray-900"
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

              {/* Ghid circular + zonă dimată în afara cercului */}
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white/80"
                style={{
                  width: CROP_VIEWPORT - 8,
                  height: CROP_VIEWPORT - 8,
                  boxShadow: "0 0 0 9999px rgba(10,10,15,0.55)",
                }}
              />

              {!imgLoaded && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Loader2 className="h-6 w-6 animate-spin text-white/70" />
                </div>
              )}
            </div>

            <div className="mt-5 flex items-center gap-3">
              <ZoomIn className="h-4 w-4 shrink-0 text-gray-400" />
              <input
                type="range"
                min={1}
                max={3}
                step={0.01}
                value={zoom}
                onChange={(e) => setZoom(parseFloat(e.target.value))}
                className="w-full accent-gray-900"
                aria-label="Zoom"
              />
            </div>

            <p className="mt-3 text-center text-xs text-gray-400">Trage imaginea pentru a o repoziționa</p>

            <div className="mt-5 flex gap-3">
              <button
                onClick={closeCropModal}
                className="flex-1 rounded-xl border border-gray-200 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
              >
                Anulează
              </button>
              <button
                onClick={handleCropConfirm}
                disabled={!imgLoaded}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gray-900 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800 disabled:opacity-50"
              >
                <Check className="h-4 w-4" />
                Salvează
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-2px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.2s ease-out;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-fade-in { animation: none; }
        }
      `}</style>
    </>
  );
}