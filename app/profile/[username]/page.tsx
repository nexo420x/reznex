"use client";
import FollowMaker from "@/components/pwa/FollowMaker";

import React, { useEffect, useState, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import { supabase } from "@/lib/supabase";
import { computeUserBadges } from "@/src/lib/badges";
import { BadgeCard } from "@/src/components/BadgeCard";
import { AntennaTowerIcon } from "@/components/icons/ElectronicIcons";
import { useTranslations } from "@/context/LocaleContext";
import {
  User,
  Radio,
  MapPin,
  Globe,
  Code2,
  CalendarDays,
  Cpu,
  FolderCode,
  Sparkles,
  ExternalLink,
  Share2,
  Check,
  ArrowLeft,
  Loader2,
  Award,
  Layers,
  Wrench,
  Shield,
  FileText,
  Lock,
  ShieldCheck
} from "lucide-react";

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

interface ProfileData {
  id: string;
  username: string;
  full_name?: string;
  avatar_url?: string;
  bio?: string;
  callsign?: string;
  location?: string;
  github_url?: string;
  website_url?: string;
  skills?: string[];
  role?: string;
  community_role?: string;
  is_private?: boolean;
  created_at?: string;
}

interface ProjectData {
  id: string;
  slug?: string;
  title: string;
  description?: string;
  image_url?: string;
  gallery?: string[];
  difficulty?: string;
  category?: string;
  created_at?: string;
}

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

export default function PublicProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const resolvedParams = use(params);
  const t = useTranslations();
  const rawIdentifier = decodeURIComponent(resolvedParams.username || "");

  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [antennas, setAntennas] = useState<any[]>([]);
  const [copiedLink, setCopiedLink] = useState(false);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProfileAndProjects() {
      try {
        setLoading(true);

        const { data: sessionData } = await supabase.auth.getSession();
        if (sessionData?.session?.user) {
          setCurrentUserId(sessionData.session.user.id);
        }

        if (!rawIdentifier) {
          setLoading(false);
          return;
        }

        // 1. Căutăm profilul mai întâi după username, apoi după ID
        let profileRes = await supabase
          .from("public_profiles")
          .select("id,username,avatar_url,is_private,full_name,bio,callsign,location,github_url,website_url,skills,community_role,created_at")
          .eq("username", rawIdentifier)
          .maybeSingle();

        if (!profileRes.data) {
          profileRes = await supabase
            .from("public_profiles")
            .select("id,username,avatar_url,is_private,full_name,bio,callsign,location,github_url,website_url,skills,community_role,created_at")
            .eq("id", rawIdentifier)
            .maybeSingle();
        }

        if (profileRes.data) {
          setProfile(profileRes.data);

          // Încărcăm datele autorului doar dacă contul NU este privat SAU utilizatorul conectat este proprietarul contului
          const isOwner = sessionData?.session?.user?.id === profileRes.data.id;
          const isAccountPrivate = profileRes.data.is_private !== false;

          if (!isAccountPrivate || isOwner) {
            // 2. Încărcăm proiectele create de acest utilizator
            const { data: userProjects, error: projErr } = await supabase
              .from("projects")
              .select("id, slug, title, description, image_url, gallery, difficulty, category, created_at")
              .eq("user_id", profileRes.data.id)
              .order("created_at", { ascending: false });

            if (projErr) {
              console.error("Eroare la preluare proiecte autor:", projErr);
            } else if (userProjects) {
              setProjects(userProjects);
            }

            // 3. Încărcăm antenele publicate de acest utilizator
            const { data: userAntennas, error: antErr } = await supabase
              .from("antennas")
              .select("id, slug, title, description, images, location, frequency, band, antenna_type, likes_count, created_at")
              .eq("user_id", profileRes.data.id)
              .order("created_at", { ascending: false });

            if (!antErr && userAntennas) {
              setAntennas(userAntennas);
            }
          }
        }
      } catch (err) {
        console.error("Eroare la încărcarea profilului public:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchProfileAndProjects();
  }, [rawIdentifier]);

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  if (loading) {
    return (
      <div className={`${inter.variable} min-h-screen bg-zinc-50 text-zinc-950 font-sans flex items-center justify-center`}>
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-zinc-900" />
          <p className="text-xs font-black text-zinc-500 uppercase tracking-widest">{t("profile.loading", "Se încarcă profilul Reznex...")}</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className={`${inter.variable} min-h-screen bg-[#fafafa] text-zinc-950 font-sans relative flex flex-col justify-between`}>
        <ReznexBackgroundLogo />
        <Navbar />

        <main className="relative z-10 pt-32 pb-16 px-4 flex-1 flex items-center justify-center text-center">
          <div className="max-w-md mx-auto space-y-4 bg-white/90 backdrop-blur-xl p-8 rounded-3xl border border-zinc-200 shadow-xl">
            <div className="w-16 h-16 rounded-full bg-zinc-100 mx-auto flex items-center justify-center text-zinc-400">
              <User className="h-8 w-8" />
            </div>
            <h1 className="text-2xl font-black text-zinc-950">{t("profile.notFound", "Profil Negăsit")}</h1>
            <p className="text-xs font-bold text-zinc-500">
              {t("profile.userNotFound", "Utilizatorul {handle} nu există sau nu și-a configurat un profil public.").replace("{handle}", `@${rawIdentifier}`)}
            </p>
            <div className="pt-2">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-zinc-900 text-white text-xs font-black hover:bg-zinc-800 transition-all shadow-md"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{t("profile.backToProjects", "Înapoi la Proiecte")}</span>
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const displayName = profile.full_name || profile.username || "Maker Reznex";
  const displayHandle = profile.username ? `@${profile.username}` : `ID #${profile.id.slice(0, 8)}`;
  const skillsArray = Array.isArray(profile.skills)
    ? profile.skills
    : typeof profile.skills === "string"
    ? (profile.skills as string).split(",").map((s) => s.trim()).filter(Boolean)
    : [];

  const isOwner = Boolean(currentUserId && profile && currentUserId === profile.id);
  const isPrivateAccount = profile.is_private !== false;

  // ECRAN PROFIL PRIVAT PENTRU VIZITATORI
  if (isPrivateAccount && !isOwner) {
    return (
      <div className={`${inter.variable} min-h-screen bg-[#fafafa] text-zinc-950 font-sans selection:bg-[#facc15] selection:text-black relative flex flex-col justify-between`}>
        <ReznexBackgroundLogo />
        <Navbar />

        <main className="relative z-10 pt-32 pb-16 px-4 flex-1 flex items-center justify-center">
          <div className="max-w-xl w-full mx-auto text-center space-y-6 rounded-3xl bg-white/95 backdrop-blur-2xl border border-amber-500/30 p-8 sm:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.04)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 blur-[90px] pointer-events-none rounded-full" />
            
            <div className="relative z-10 space-y-4">
              <div className="w-20 h-20 rounded-full bg-amber-500/10 border border-amber-500/30 mx-auto flex items-center justify-center text-amber-600 shadow-xs">
                <Lock className="h-10 w-10 text-amber-500" />
              </div>

              <div className="flex justify-center pt-1">
                <div className="relative h-24 w-24 rounded-full border-4 border-white bg-zinc-100 overflow-hidden shadow-md flex items-center justify-center">
                  {profile.avatar_url ? (
                    <img src={profile.avatar_url} alt={displayName} className="h-full w-full object-cover opacity-90" />
                  ) : (
                    <User className="h-12 w-12 text-zinc-400" />
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <h1 className="text-2xl font-black text-zinc-950">{displayName}</h1>
                <p className="text-xs font-mono font-bold text-zinc-400">{displayHandle}</p>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-900 text-xs font-black uppercase tracking-wider">
                <ShieldCheck className="h-4 w-4 text-amber-600" />
                <span>{t("profile.private", "Cont Privat")}</span>
              </div>

              <p className="text-xs sm:text-sm font-medium text-zinc-600 leading-relaxed max-w-md mx-auto pt-2">
                {t("profile.privateDescription", "Reznex respectă intimitatea utilizatorilor. Profilul lui {name} este setat pe privat. Informațiile personale, biografia, rețelele sociale și proiectele sunt protejate.").replace("{name}", displayName)}
              </p>

              <div className="pt-4 flex items-center justify-center gap-3">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-zinc-950 text-white text-xs font-black hover:bg-zinc-800 transition-all shadow-md"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>{t("profile.backToCommunity", "Back to the community")}</span>
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className={`${inter.variable} min-h-screen bg-[#fafafa] text-zinc-950 font-sans selection:bg-[#facc15] selection:text-black relative flex flex-col justify-between`}>
      <ReznexBackgroundLogo />
      <Navbar />

      <main className="relative z-10 pt-28 pb-16 px-4 sm:px-6 lg:px-8 flex-1">
        <div className="max-w-5xl mx-auto space-y-8">
          
          {/* BANNER PROPRIETAR CONT PRIVAT */}
          {isPrivateAccount && isOwner && (
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs font-bold text-amber-950 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
              <div className="flex items-center gap-2.5">
                <Lock className="h-5 w-5 text-amber-600 shrink-0" />
                <span>{t("profile.privateBanner", "Your profile is currently {status}. Only you can see this information. You can change it to Public anytime from Account Settings.").replace("{status}", t("profile.privateDefault", "Private (Default)"))}</span>
              </div>
              <Link href="/account" className="shrink-0 px-3.5 py-2 rounded-xl bg-amber-600 text-white text-[11px] font-black hover:bg-amber-700 transition shadow-xs">
                {t("profile.accountSettings", "Setări Cont")}
              </Link>
            </div>
          )}
          
          {/* BANNER TOP & ACȚIUNI */}
          <div className="flex items-center justify-between">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-bold text-zinc-500 hover:text-zinc-900 transition-colors bg-white/80 px-3.5 py-2 rounded-xl border border-zinc-200/80 shadow-xs"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{t("profile.exploreCommunity", "Explorează Comunitatea")}</span>
            </Link>

            <button
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/90 hover:bg-zinc-100 border border-zinc-200 text-xs font-black text-zinc-800 shadow-xs transition-all cursor-pointer"
            >
              {copiedLink ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" />
                  <span>{t("profile.linkCopied", "Link Copiat!")}</span>
                </>
              ) : (
                <>
                  <Share2 className="h-4 w-4 text-zinc-600" />
                  <span>{t("profile.shareProfile", "Distribuie Profilul")}</span>
                </>
              )}
            </button>
          </div>

          {/* CARDUL PRINCIPAL DE PROFIL PUBLIC */}
          <div className="relative rounded-3xl bg-white/95 backdrop-blur-2xl border border-zinc-200/80 p-6 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.04)] overflow-hidden space-y-8">
            
            {/* GLOW DECORATIV REZNEX GOLD */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#facc15]/15 blur-[100px] pointer-events-none rounded-full" />

            {/* SECTIUNEA DE HEADER PROFIL */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-10 text-center sm:text-left">
              
              {/* AVATAR PUBLIC */}
              <div className="relative shrink-0">
                <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-[#facc15] via-amber-400 to-yellow-200 blur-sm opacity-80" />
                <div className="relative h-28 w-28 sm:h-32 sm:w-32 rounded-full border-4 border-white bg-zinc-100 overflow-hidden shadow-lg flex items-center justify-center">
                  {profile.avatar_url ? (
                    <img src={profile.avatar_url} alt={displayName} className="h-full w-full object-cover" />
                  ) : (
                    <User className="h-14 w-14 text-zinc-400" />
                  )}
                </div>
              </div>

              {/* DETALII IDENTITATE */}
              <div className="space-y-3 flex-1">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                  <h1 className="text-2xl sm:text-3xl font-black text-zinc-950 tracking-tight">
                    {displayName}
                  </h1>
                  <FollowMaker makerId={profile.id}/>
                  
                  {/* BADGE ROL */}
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 text-white text-[11px] font-black uppercase tracking-wider shadow-xs">
                    <Sparkles className="h-3 w-3 text-[#facc15]" />
                    <span>{profile.community_role || profile.role || "Maker"}</span>
                  </span>

                  {/* BADGE CALLSIGN (INDICATIV RADIO) */}
                  {profile.callsign && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-900 text-[11px] font-black uppercase tracking-wider">
                      <Radio className="h-3 w-3 text-amber-600" />
                      <span>{profile.callsign}</span>
                    </span>
                  )}
                </div>

                <p className="text-xs font-mono font-bold text-zinc-400">
                  {displayHandle}
                </p>

                {/* META INFO: LOCAȚIE & WEB */}
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 pt-1 text-xs font-bold text-zinc-600">
                  {profile.location && (
                    <div className="flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-rose-500 shrink-0" />
                      <span>{profile.location}</span>
                    </div>
                  )}

                  {profile.github_url && (
                    <a
                      href={profile.github_url.startsWith("http") ? profile.github_url : `https://${profile.github_url}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 hover:text-zinc-950 transition-colors"
                    >
                      <GithubIcon className="h-4 w-4 text-zinc-800 shrink-0" />
                      <span>GitHub</span>
                      <ExternalLink className="h-3 w-3 text-zinc-400" />
                    </a>
                  )}

                  {profile.website_url && (
                    <a
                      href={profile.website_url.startsWith("http") ? profile.website_url : `https://${profile.website_url}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 hover:text-zinc-950 transition-colors"
                    >
                      <Globe className="h-4 w-4 text-amber-600 shrink-0" />
                      <span>Website Personal</span>
                      <ExternalLink className="h-3 w-3 text-zinc-400" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* BIOGRAFIE */}
            {profile.bio && (
              <div className="pt-4 border-t border-zinc-100 space-y-2">
                <h3 className="text-xs font-black text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                  <FileText className="h-3.5 w-3.5 text-zinc-500" />
                  <span>{t("profile.aboutUser", "Despre {name}").replace("{name}", profile.full_name?.split(" ")[0] || profile.username)}</span>
                </h3>
                <p className="text-xs sm:text-sm font-medium text-zinc-700 leading-relaxed bg-zinc-50/80 p-4 rounded-2xl border border-zinc-200/60 whitespace-pre-line">
                  {profile.bio}
                </p>
              </div>
            )}

            {/* SKILLS / TEHNOLOGII */}
            {skillsArray.length > 0 && (
              <div className="pt-4 border-t border-zinc-100 space-y-2.5">
                <h3 className="text-xs font-black text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Cpu className="h-3.5 w-3.5 text-amber-500" />
                  <span>{t("profile.specializations", "Specializări &amp; Tehnologii")}</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillsArray.map((skill, index) => (
                    <span
                      key={`${skill}-${index}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-zinc-100 border border-zinc-200/80 text-xs font-bold text-zinc-800 shadow-2xs"
                    >
                      <Wrench className="h-3 w-3 text-zinc-400" />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* INSIGNE & DISTINCȚII REZNEX */}
            {(() => {
              const userBadges = computeUserBadges(profile, projects.length);
              const unlockedBadges = userBadges.filter((b) => b.isUnlocked);
              if (unlockedBadges.length === 0) return null;

              return (
                <div className="pt-4 border-t border-zinc-100 space-y-2.5">
                  <h3 className="text-xs font-black text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                    <Award className="h-3.5 w-3.5 text-amber-500" />
                    <span>{t("profile.badges", "Insigne &amp; Realizări")} ({unlockedBadges.length})</span>
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {unlockedBadges.map((item) => (
                      <BadgeCard key={item.badge.id} item={item} compact={true} />
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>

          {/* SECȚIUNEA DE PROIECTE PUBLICATE */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FolderCode className="h-5 w-5 text-amber-500" />
                <h2 className="text-xl font-black text-zinc-950 tracking-tight">
                  {t("profile.projectsPublished", "Proiecte Publicate")} ({projects.length})
                </h2>
              </div>
            </div>

            {projects.length === 0 ? (
              <div className="rounded-3xl bg-white/80 backdrop-blur-xl border border-zinc-200/80 p-10 text-center space-y-3 shadow-xs">
                <Layers className="h-10 w-10 text-zinc-300 mx-auto" />
                <h3 className="text-sm font-black text-zinc-800">{t("profile.noProjectsYet", "Niciun proiect publicat încă")}</h3>
                <p className="text-xs font-medium text-zinc-500 max-w-sm mx-auto">
                  {t("profile.noProjectsYetDesc", "Acest maker nu a încărcat încă proiecte publice pe Reznex. Reveniți mai târziu!")}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((proj) => {
                  const targetSlug = proj.slug || proj.id;
                  const cover = proj.image_url || (Array.isArray(proj.gallery) ? proj.gallery[0] : null);

                  return (
                    <Link
                      key={proj.id}
                      href={`/projects/${targetSlug}`}
                      className="group rounded-3xl bg-white backdrop-blur-xl border border-zinc-200/80 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
                    >
                      <div>
                        {/* COPERTA PROIECT */}
                        <div className="relative h-44 w-full bg-zinc-100 overflow-hidden">
                          {cover ? (
                            <img
                              src={cover}
                              alt={proj.title}
                              className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-zinc-100 text-zinc-400">
                              <FolderCode className="h-10 w-10 stroke-1" />
                            </div>
                          )}
                          {proj.difficulty && (
                            <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-zinc-950/80 text-white text-[10px] font-black uppercase tracking-wider backdrop-blur-md">
                              {proj.difficulty}
                            </div>
                          )}
                        </div>

                        {/* DETALII PROIECT */}
                        <div className="p-5 space-y-2">
                          {proj.category && (
                            <span className="text-[10px] font-black text-amber-600 uppercase tracking-widest">
                              {proj.category}
                            </span>
                          )}
                          <h3 className="text-base font-black text-zinc-950 group-hover:text-amber-600 transition-colors line-clamp-1">
                            {proj.title}
                          </h3>
                          {proj.description && (
                            <p className="text-xs font-medium text-zinc-500 line-clamp-2 leading-relaxed">
                              {proj.description}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="p-5 pt-0 flex items-center justify-end">
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-zinc-950 group-hover:text-amber-600 transition-colors">
                          <span>{t("projects.viewProject", "Vezi proiectul")}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* SECȚIUNEA DE ANTENE & STAȚII RF PUBLICATE */}
          <div className="space-y-6 pt-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-600">
                  <AntennaTowerIcon className="w-4.5 h-4.5 text-amber-600" />
                </div>
                <h2 className="text-xl font-black text-zinc-950 tracking-tight">
                  {t("profile.antennasPublished", "Antene și stații RF publicate")} ({antennas.length})
                </h2>
              </div>

              {antennas.length > 0 && (
                <Link
                  href="/antene"
                  className="text-xs font-black text-amber-600 hover:text-amber-700 flex items-center gap-1"
                >
                  <span>{t("profile.viewAllSystems", "Vezi toate sistemele")}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>

            {antennas.length === 0 ? (
              <div className="rounded-3xl bg-white/80 backdrop-blur-xl border border-zinc-200/80 p-8 text-center space-y-2 shadow-xs">
                <Radio className="h-9 w-9 text-zinc-300 mx-auto" />
                <h3 className="text-sm font-black text-zinc-800">{t("profile.noAntennasYet", "Nicio antenă publicată încă")}</h3>
                <p className="text-xs font-medium text-zinc-500 max-w-sm mx-auto">
                  {t("profile.noAntennasYetDesc", "Acest maker nu a publicat încă antene sau stații radio pe Reznex.")}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {antennas.map((ant) => {
                  const targetSlug = ant.slug || ant.id;
                  const cover = Array.isArray(ant.images) && ant.images.length > 0 ? ant.images[0] : null;

                  return (
                    <Link
                      key={ant.id}
                      href={`/antene/${targetSlug}`}
                      className="group rounded-3xl bg-white backdrop-blur-xl border border-zinc-200/80 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
                    >
                      <div>
                        {/* COPERTA ANTENĂ */}
                        <div className="relative h-44 w-full bg-zinc-900 overflow-hidden">
                          {cover ? (
                            <img
                              src={cover}
                              alt={ant.title}
                              className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-zinc-900 text-zinc-600">
                              <AntennaTowerIcon className="h-10 w-10 stroke-1 text-amber-500" />
                            </div>
                          )}
                          {ant.band && (
                            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-zinc-950/80 text-[#facc15] text-[10px] font-black uppercase tracking-wider backdrop-blur-md border border-zinc-800">
                              {ant.band}
                            </div>
                          )}
                          {ant.antenna_type && (
                            <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/90 text-zinc-900 text-[10px] font-black uppercase tracking-wider backdrop-blur-md">
                              {ant.antenna_type}
                            </div>
                          )}
                        </div>

                        {/* DETALII ANTENĂ */}
                        <div className="p-5 space-y-2">
                          <h3 className="text-base font-black text-zinc-950 group-hover:text-amber-600 transition-colors line-clamp-1">
                            {ant.title}
                          </h3>
                          {ant.description && (
                            <p className="text-xs font-medium text-zinc-500 line-clamp-2 leading-relaxed">
                              {ant.description}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="p-5 pt-0 flex items-center justify-between border-t border-zinc-100/60 mt-3 pt-3">
                        {ant.location ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-zinc-500 truncate max-w-[170px]">
                            <MapPin className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                            <span className="truncate">{ant.location}</span>
                          </span>
                        ) : (
                          <span />
                        )}

                        <span className="inline-flex items-center gap-1 text-xs font-bold text-zinc-950 group-hover:text-amber-600 transition-colors shrink-0">
                          <span>{t("profile.details", "Details")}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}
