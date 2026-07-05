"use client";

import { useEffect, useState, useRef } from "react";
import { createClient } from "@/lib/supabase";
import Navbar from "@/src/components/Navbar";
import { User, Mail, Lock, Camera, Loader2, CheckCircle2, AlertTriangle } from "lucide-react";

export default function AccountPage() {
  const [loading, setLoading] = useState(true);
  const [updatingProfile, setUpdatingProfile] = useState(false);
  const [updatingPassword, setUpdatingPassword] = useState(false);
  
  // Profile states (Tabela profiles)
  const [username, setUsername] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [email, setEmail] = useState(""); // Doar pentru afișare (read-only în UI pentru siguranță)

  // Password states (Supabase Auth)
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Feedback states
  const [profileMessage, setProfileMessage] = useState({ text: "", isError: false });
  const [passwordMessage, setPasswordMessage] = useState({ text: "", isError: false });

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Inițializăm clientul Supabase în interiorul componentei
  const supabase = createClient();

  // 1. Încărcăm datele utilizatorului la mount
  useEffect(() => {
    async function getProfile() {
      try {
        const { data: { session } } = await supabase.auth.getSession();

        if (!session) {
          window.location.href = "/login";
          return;
        }

        setEmail(session.user.email || "");

        // Preluăm username-ul și avatarul din tabela profiles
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

  // 2. Salvare modificări profil (Username)
  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileMessage({ text: "", isError: false });

    if (username.trim().length < 3) {
      setProfileMessage({ text: "Username-ul trebuie să aibă cel puțin 3 caractere.", isError: true });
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
          username: username.trim(),
          avatar_url: avatarUrl,
          updated_at: new Date().toISOString(),
        });

      if (error) throw error;
      setProfileMessage({ text: "Profilul a fost actualizat cu succes!", isError: false });
    } catch (err: any) {
      setProfileMessage({ text: err.message || "Nu s-a putut actualiza profilul.", isError: true });
    } finally {
      setUpdatingProfile(false);
    }
  };

  // 3. Schimbare Parolă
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
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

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

  // 4. Încărcare Avatar (Imagine) în Supabase Storage
  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      if (!e.target.files || e.target.files.length === 0) return;
      
      setLoading(true);
      const file = e.target.files[0];
      const fileExt = file.name.split(".").pop();
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) return;

      const filePath = `${user.id}-${Math.random()}.${fileExt}`;

      // Urcăm fișierul în bucket-ul numit 'avatars' (trebuie să existe în Supabase)
      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(filePath, file, { upsert: true });

      if (uploadError) throw uploadError;

      // Preluăm URL-ul public al imaginii urcate
      const { data: { publicUrl } } = supabase.storage
        .from("avatars")
        .getPublicUrl(filePath);

      setAvatarUrl(publicUrl);

      // Salvăm URL-ul și în tabela profiles
      await supabase
        .from("profiles")
        .upsert({
          id: user.id,
          avatar_url: publicUrl,
          updated_at: new Date().toISOString(),
        });

      setProfileMessage({ text: "Imaginea de profil a fost actualizată!", isError: false });
    } catch (err: any) {
      setProfileMessage({ text: "Eroare la încărcarea imaginii.", isError: true });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <Loader2 className="h-8 w-8 animate-spin text-gray-900" />
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <main className="min-h-[calc(100vh-4rem)] bg-gray-50/50 px-6 py-12 text-gray-900">
        <div className="mx-auto max-w-3xl space-y-8">
          
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl">Setări Cont</h1>
            <p className="mt-1 text-sm text-gray-500">Gestionează datele de profil și securitatea contului tău Reznex.</p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            
            {/* Secțiunea Stânga: Avatar */}
            <div className="flex flex-col items-center rounded-2xl border border-gray-200 bg-white p-6 shadow-sm h-fit">
              <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                <div className="h-24 w-24 overflow-hidden rounded-full border border-gray-200 bg-gray-100 flex items-center justify-center">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="Avatar" className="h-full w-full object-cover" />
                  ) : (
                    <User className="h-10 w-10 text-gray-400" />
                  )}
                </div>
                <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40 opacity-0 transition group-hover:opacity-100">
                  <Camera className="h-5 w-5 text-white" />
                </div>
              </div>
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={handleAvatarUpload} 
              />
              <h2 className="mt-4 font-medium text-gray-950">{username || "Utilizator"}</h2>
              <p className="text-xs text-gray-400 mt-1">Apasă pe imagine pentru a o schimba</p>
            </div>

            {/* Secțiunea Dreapta: Formulare */}
            <div className="md:col-span-2 space-y-6">
              
              {/* Formular Detalii Profil */}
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
                    />
                  </div>
                </div>

                {profileMessage.text && (
                  <div className={`flex gap-2 rounded-xl border p-3 text-sm font-medium ${profileMessage.isError ? "border-red-100 bg-red-50/50 text-red-700" : "border-emerald-100 bg-emerald-50/50 text-emerald-700"}`}>
                    {profileMessage.isError ? <AlertTriangle className="h-5 w-5 shrink-0 text-red-500" /> : <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />}
                    <span>{profileMessage.text}</span>
                  </div>
                )}

                <div className="flex justify-end">
                  <button 
                    type="submit" 
                    disabled={updatingProfile}
                    className="rounded-xl bg-gray-900 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-gray-800 disabled:opacity-50"
                  >
                    {updatingProfile ? "Se salvează..." : "Salvează modificările"}
                  </button>
                </div>
              </form>

              {/* Formular Schimbare Parolă */}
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
                  <div className={`flex gap-2 rounded-xl border p-3 text-sm font-medium ${passwordMessage.isError ? "border-red-100 bg-red-50/50 text-red-700" : "border-emerald-100 bg-emerald-50/50 text-emerald-700"}`}>
                    {passwordMessage.isError ? <AlertTriangle className="h-5 w-5 shrink-0 text-red-500" /> : <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />}
                    <span>{passwordMessage.text}</span>
                  </div>
                )}

                <div className="flex justify-end">
                  <button 
                    type="submit" 
                    disabled={updatingPassword}
                    className="rounded-xl bg-gray-900 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-gray-800 disabled:opacity-50"
                  >
                    {updatingPassword ? "Se modifică..." : "Schimbă parola"}
                  </button>
                </div>
              </form>

            </div>
          </div>
        </div>
      </main>
    </>
  );
}