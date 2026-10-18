"use client";
import { uploadVerifiedFile } from "@/lib/upload-client";

import React, { useState, useEffect, use } from "react";
import Link from "next/link";
import Image from "next/image";
import { Inter } from "next/font/google";
import AntennaCard, { AntennaPhoto } from "@/components/antennas/AntennaCard";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import BookmarkButton from "@/components/BookmarkButton";
import DownloadSpecPDFButton from "@/src/components/DownloadSpecPDFButton";
import EmbedWidgetModal from "@/src/components/EmbedWidgetModal";
import { useAuth } from "@/context/AuthContext";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import { useContentTranslations } from "@/lib/use-content-translations";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/context/ToastContext";
import { triggerHaptic } from "@/lib/audio-haptics";
import { INITIAL_ANTENNAS, AntennaItem } from "@/data/antennas-data";
import { AntennaTowerIcon } from "@/components/icons/ElectronicIcons";
import {
  Code2,
  Radio,
  MapPin,
  Share2,
  ChevronLeft,
  ChevronRight,
  Heart,
  Calendar,
  Zap,
  Maximize2,
  X,
  MessageCircle,
  Check,
  Globe,
  Pencil,
  Trash2,
  Upload,
  AlertTriangle,
  Save,
  ZoomIn,
  ZoomOut,
  RotateCw,
  RefreshCw,
} from "lucide-react";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans" });

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function AntennaDetailPage({ params }: PageProps) {
  const t = useTranslations();
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;
  const toast = useToast();
  const router = useRouter();
  const { locale } = useLocale();
  const isEnglish = locale === "en";
  const tr = (romanian: string, english: string) => isEnglish ? english : romanian;

  const { user } = useAuth();

  const [antenna, setAntenna] = useState<AntennaItem | null>(null);
  const antennaTranslations = useContentTranslations("antennas", antenna?.id ? [antenna.id] : [], locale);
  const displayTitle = antennaTranslations[String(antenna?.id)]?.title || antenna?.title || "";
  const displayDescription = antennaTranslations[String(antenna?.id)]?.description || antenna?.description || "";
  const displayLocation = antennaTranslations[String(antenna?.id)]?.location || antenna?.location;
  const displayAntennaType = antennaTranslations[String(antenna?.id)]?.antenna_type || antenna?.antenna_type;
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedImage, setSelectedImage] = useState<string>("");
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("reznex:image-viewer", { detail: { open: lightboxOpen } })
    );
    return () => {
      window.dispatchEvent(
        new CustomEvent("reznex:image-viewer", { detail: { open: false } })
      );
    };
  }, [lightboxOpen]);
  const [likesCount, setLikesCount] = useState<number>(0);
  const [hasLiked, setHasLiked] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [relatedAntennas, setRelatedAntennas] = useState<AntennaItem[]>([]);
  const relatedTranslations = useContentTranslations("antennas", relatedAntennas.map((item) => item.id), locale);

  // Stări pentru Editare, Ștergere și Embed
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEmbedModal, setShowEmbedModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSavingEdit, setIsSavingEdit] = useState(false);

  // Formular Editare State
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editLocation, setEditLocation] = useState("");
  const [editFrequency, setEditFrequency] = useState("");
  const [editBand, setEditBand] = useState("");
  const [editAntennaType, setEditAntennaType] = useState("");
  const [editImagesList, setEditImagesList] = useState<string[]>([]);
  const [isUploadingEditPhoto, setIsUploadingEditPhoto] = useState(false);

  // Stări avansate pentru Lightbox Premium
  const currentImgIndex = Math.max(0, antenna?.images.indexOf(selectedImage) ?? 0);
  const [zoomScale, setZoomScale] = useState<number>(1);
  const [rotation, setRotation] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragPosition, setDragPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    let isMounted = true;

    async function loadAntenna() {
      setLoading(true);
      try {
        // Încercăm să încărcăm din Supabase
        const { data, error } = await supabase
          .from("antennas")
          .select("*")
          .eq("slug", slug)
          .maybeSingle();

        if (data && !error) {
          let authorName = data.author_name || "Membru Reznex";
          let authorAvatar = data.author_avatar || "";

          if (data.user_id) {
            const { data: prof } = await supabase
              .from("public_profiles")
              .select("username, avatar_url")
              .eq("id", data.user_id)
              .maybeSingle();

            if (prof?.username) authorName = prof.username;
            if (prof?.avatar_url) authorAvatar = prof.avatar_url;
          }

          if (isMounted) {
            const formatted: AntennaItem = {
              id: data.id,
              user_id: data.user_id,
              author_name: authorName,
              author_avatar: authorAvatar,
              title: data.title,
              slug: data.slug,
              description: data.description,
              images: Array.isArray(data.images) && data.images.length > 0
                ? data.images
                : [],
              location: data.location,
              frequency: data.frequency,
              band: data.band,
              antenna_type: data.antenna_type,
              likes_count: data.likes_count || 0,
              created_at: data.created_at || new Date().toISOString(),
            };
            setAntenna(formatted);
            setSelectedImage(formatted.images[0] || "");
            setLikesCount(formatted.likes_count || 0);
          }
        } else {
          // Fallback la mock data INITIAL_ANTENNAS
          const found = INITIAL_ANTENNAS.find(
            (item) => item.slug === slug || item.id === slug
          );
          if (found && isMounted) {
            setAntenna(found);
            setSelectedImage(found.images[0] || "");
            setLikesCount(found.likes_count || 0);
          }
        }
      } catch (err) {
        console.error("Eroare la încărcarea antenei:", err);
        const found = INITIAL_ANTENNAS.find((item) => item.slug === slug);
        if (found && isMounted) {
          setAntenna(found);
          setSelectedImage(found.images[0] || "");
          setLikesCount(found.likes_count || 0);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadAntenna();

    return () => {
      isMounted = false;
    };
  }, [slug]);

  // Verificăm dacă utilizatorul a apreciat deja această antenă (Local + DB)
  useEffect(() => {
    if (!antenna?.id) return;

    if (typeof window !== "undefined") {
      const likedStr = localStorage.getItem("reznex_liked_antennas");
      const likedIds: string[] = likedStr ? JSON.parse(likedStr) : [];
      if (likedIds.includes(antenna.id)) {
        setHasLiked(true);
      }
    }

    async function checkDbLike() {
      if (user?.id && antenna?.id) {
        try {
          const { data: likeRecord } = await supabase
            .from("antenna_likes")
            .select("id")
            .eq("antenna_id", antenna.id)
            .eq("user_id", user.id)
            .maybeSingle();

          if (likeRecord) {
            setHasLiked(true);
          }
        } catch (e) {
          // Tabela opțională
        }
      }
    }
    checkDbLike();
  }, [antenna?.id, user?.id]);

  // Încărcare antene similare din Supabase
  useEffect(() => {
    async function loadRelated() {
      try {
        const { data } = await supabase
          .from("antennas")
          .select("*")
          .neq("slug", slug)
          .limit(3);

        if (data && data.length > 0) {
          const formatted: AntennaItem[] = data.map((d: any) => ({
            id: d.id,
            author_name: d.author_name || "Membru Reznex",
            author_avatar: d.author_avatar || "",
            title: d.title,
            slug: d.slug,
            description: d.description,
            images: Array.isArray(d.images) && d.images.length > 0 ? d.images : [],
            location: d.location,
            frequency: d.frequency,
            band: d.band,
            antenna_type: d.antenna_type,
            likes_count: d.likes_count || 0,
            created_at: d.created_at || new Date().toISOString(),
          }));
          setRelatedAntennas(formatted);
        } else {
          setRelatedAntennas([]);
        }
      } catch (e) {
        setRelatedAntennas([]);
      }
    }
    loadRelated();
  }, [slug]);

  // Resetare stare Zoom & Translație
  const resetZoom = () => {
    setZoomScale(1);
    setDragPosition({ x: 0, y: 0 });
    setRotation(0);
  };

  const handleOpenLightbox = (index?: number) => {
    if (index !== undefined && antenna?.images[index]) {
      setSelectedImage(antenna.images[index]);
    }
    resetZoom();
    setLightboxOpen(true);
    triggerHaptic("click");
  };

  const handleCloseLightbox = () => {
    setLightboxOpen(false);
    resetZoom();
    triggerHaptic("click");
  };

  const handleNextImage = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!antenna || antenna.images.length === 0) return;
    const nextIdx = (currentImgIndex + 1) % antenna.images.length;
    setSelectedImage(antenna.images[nextIdx]);
    resetZoom();
    triggerHaptic("click");
  };

  const handlePrevImage = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!antenna || antenna.images.length === 0) return;
    const prevIdx = (currentImgIndex - 1 + antenna.images.length) % antenna.images.length;
    setSelectedImage(antenna.images[prevIdx]);
    resetZoom();
    triggerHaptic("click");
  };

  // Suport pentru tasta ESC, Săgeți și Zoom prin Rotiță (Ctrl + Wheel)
  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleCloseLightbox();
      if (e.key === "ArrowRight") handleNextImage();
      if (e.key === "ArrowLeft") handlePrevImage();
    };

    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        setZoomScale((prev) => {
          const delta = e.deltaY < 0 ? 0.25 : -0.25;
          const newScale = Math.min(Math.max(0.8, prev + delta), 4);
          if (newScale === 1) setDragPosition({ x: 0, y: 0 });
          return newScale;
        });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("wheel", handleWheel);
    };
  }, [lightboxOpen, currentImgIndex, antenna]);

  // Verificare proprietar postare
  const isOwner = Boolean(
    user?.id && antenna?.user_id && user.id === antenna.user_id
  );

  const [likeBusy, setLikeBusy] = useState(false);
  useEffect(() => {
    let alive = true;
    if (!user?.id || !antenna?.id) { setHasLiked(false); return; }
    void supabase.from('antenna_votes').select('post_id').eq('post_id', antenna.id).eq('user_id', user.id).maybeSingle().then(({ data }) => { if (alive) setHasLiked(!!data); });
    return () => { alive = false; };
  }, [user?.id, antenna?.id]);
  const handleLike = async () => {
    if (!antenna || likeBusy) return;
    if (!user) { window.location.href = '/login?next=' + encodeURIComponent(window.location.pathname); return; }
    setLikeBusy(true);
    try {
      const result = hasLiked
        ? await supabase.from('antenna_votes').delete().eq('post_id', antenna.id).eq('user_id', user.id)
        : await supabase.from('antenna_votes').insert({ post_id: antenna.id, user_id: user.id });
      if (result.error) throw result.error;
      setHasLiked(!hasLiked); triggerHaptic('vote');
      const { data } = await supabase.from('antennas').select('likes_count').eq('id', antenna.id).single();
      if (data) setLikesCount(data.likes_count || 0);
    } catch { toast.error(tr('Aprecierea nu a fost salvată. Încearcă din nou.', 'Your like could not be saved. Please try again.')); }
    finally { setLikeBusy(false); }
  };

  const handleShare = () => {
    triggerHaptic("click");
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      toast.success(tr("Link copiat!", "Link copied!"), tr("Link-ul antenei a fost salvat în clipboard.", "The antenna link has been copied to your clipboard."));
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleWhatsAppShare = () => {
    triggerHaptic("click");
    if (typeof window !== "undefined" && antenna) {
      const text = encodeURIComponent(
        tr(`Vezi această antenă / stație radio pe Reznex Vault: ${antenna.title}\n${window.location.href}`, `Check out this antenna / radio station on Reznex: ${antenna.title}\n${window.location.href}`)
      );
      window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank");
    }
  };

  // Deschidere modal Editare
  const handleOpenEditModal = () => {
    if (!antenna) return;
    triggerHaptic("click");
    setEditTitle(antenna.title);
    setEditDescription(antenna.description);
    setEditLocation(antenna.location || "");
    setEditFrequency(antenna.frequency || "");
    setEditBand(antenna.band || "");
    setEditAntennaType(antenna.antenna_type || "Yagi Directivă");
    setEditImagesList(antenna.images || []);
    setShowEditModal(true);
  };

  // Upload foto în modalul de Editare
  const handleEditFileUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setIsUploadingEditPhoto(true);
    triggerHaptic("click");

    const newImages: string[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];

      const base64Url = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });

      try {
        const fileExt = file.name.split(".").pop() || "jpg";
        const fileName = `${user?.id || "anon"}/ant-${Date.now()}-${Math.random().toString(36).substring(2, 7)}.${fileExt}`;
        const { data, error } = await uploadVerifiedFile("antennas", fileName, file, { cacheControl: "3600", upsert: true });

        if (!error && data) {
          const { data: publicUrlData } = supabase.storage.from("antennas").getPublicUrl(fileName);
          if (publicUrlData?.publicUrl) {
            newImages.push(publicUrlData.publicUrl);
            continue;
          }
        }
      } catch (e) {
        // Fallback Base64
      }

      newImages.push(base64Url);
    }

    setEditImagesList((prev) => [...prev, ...newImages]);
    setIsUploadingEditPhoto(false);
    toast.success(tr("Foto adăugată!", "Photo added!"), tr(`${files.length} imagini au fost adăugate.`, `${files.length} photos have been added.`));
  };

  const handleRemoveEditImage = (idx: number) => {
    setEditImagesList((prev) => prev.filter((_, i) => i !== idx));
    triggerHaptic("click");
  };

  // Salvare Editare
  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!antenna) return;
    if (!editTitle.trim() || !editDescription.trim()) {
      toast.error(tr("Eroare Formular", "Form error"), tr("Titlul și descrierea sunt obligatorii!", "Title and description are required."));
      return;
    }
    if (editImagesList.length === 0) {
      toast.error(tr("Eroare Formular", "Form error"), tr("Trebuie să existe cel puțin o poză cu antena!", "Please add at least one photo of the antenna."));
      return;
    }

    setIsSavingEdit(true);
    triggerHaptic("send");

    const updatedFields = {
      title: editTitle.trim(),
      description: editDescription.trim(),
      location: editLocation.trim() || null,
      frequency: editFrequency.trim() || null,
      band: editBand.trim() || null,
      antenna_type: editAntennaType || null,
      images: editImagesList,
    };

    try {
      const { error } = await supabase
        .from("antennas")
        .update(updatedFields)
        .eq("id", antenna.id);

      if (error) {
        toast.error(tr("Eroare la Salvare", "Couldn't save"), error.message);
      } else {
        setAntenna((prev) =>
          prev
            ? {
                ...prev,
                title: editTitle.trim(),
                description: editDescription.trim(),
                location: editLocation.trim(),
                frequency: editFrequency.trim(),
                band: editBand.trim(),
                antenna_type: editAntennaType,
                images: editImagesList,
              }
            : null
        );

        if (editImagesList.length > 0) {
          setSelectedImage(editImagesList[0]);
        }

        toast.success(tr("Antenă actualizată!", "Antenna updated!"), tr("Modificările au fost salvate cu succes.", "Your changes have been saved."));
        setShowEditModal(false);
      }
    } catch (err: any) {
      toast.error(tr("Eroare neașteptată", "Something went wrong"), err.message || tr("A apărut o eroare la salvare.", "Something went wrong while saving."));
    } finally {
      setIsSavingEdit(false);
    }
  };

  // Ștergere Antenă
  const handleDeleteAntenna = async () => {
    if (!antenna) return;
    setIsDeleting(true);
    triggerHaptic("send");

    try {
      // 1. Ștergem aprecierile asociate
      await supabase.from("antenna_likes").delete().eq("antenna_id", antenna.id);

      // 2. Ștergem antena din Supabase
      const { error } = await supabase.from("antennas").delete().eq("id", antenna.id);

      if (error) {
        toast.error(tr("Eroare la ștergere", "Couldn't delete"), error.message);
        setIsDeleting(false);
      } else {
        toast.success(tr("Postare ștearsă!", "Post deleted!"), tr("Antena a fost eliminată definitiv din comunitate.", "The antenna has been permanently removed from the community."));
        setShowDeleteModal(false);
        router.push("/antene");
      }
    } catch (err: any) {
      toast.error(tr("Eroare la ștergere", "Couldn't delete"), err.message || tr("Nu s-a putut șterge postarea.", "The post couldn't be deleted."));
      setIsDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fafafa] dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 flex flex-col font-sans">
        <Navbar />
        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#facc15]/20 border border-[#facc15]/40 flex items-center justify-center animate-pulse">
              <AntennaTowerIcon className="w-6 h-6 text-amber-600 animate-spin dark:text-amber-300 " />
            </div>
            <p className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">{tr("Se încarcă detaliile antenei...", "Loading antenna details...")}</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!antenna) {
    return (
      <div className="min-h-screen bg-[#fafafa] dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 flex flex-col font-sans">
        <Navbar />
        <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 rounded-3xl bg-amber-50 border border-amber-200/80 flex items-center justify-center mb-6 shadow-xl shadow-amber-500/5 dark:bg-amber-950/30 dark:border-amber-400/25 ">
            <AntennaTowerIcon className="w-10 h-10 text-amber-500" />
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 mb-3 dark:text-zinc-100">
            {tr("Antena nu a fost găsită", "Antenna not found")}
          </h1>
          <p className="text-zinc-600 max-w-md mb-8 dark:text-zinc-400">
            {tr("Antena sau stația radio pe care o cauți nu există sau a fost eliminată din comunitate.", "The antenna or radio station you're looking for doesn't exist or has been removed from the community.")}
          </p>
          <Link
            href="/antene"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-zinc-900 text-amber-400 font-bold hover:bg-zinc-800 transition-all shadow-lg shadow-zinc-900/10"
          >
            <ChevronLeft className="w-4 h-4" />
            {tr("Înapoi la Catalogul de Antene", "Back to the Antenna Catalog")}
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const formattedDate = new Date(antenna.created_at).toLocaleDateString(isEnglish ? "en-US" : "ro-RO", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <MotionConfig reducedMotion="user">
    <div className={`${inter.variable} min-h-screen bg-[#fbfbfd] dark:bg-[#09090b] text-zinc-950 dark:text-zinc-100 flex flex-col font-sans antialiased selection:bg-[#facc15] selection:text-zinc-950`}>
      <Navbar />

      {/* LIGHTBOX MODAL HIGH-PRECISION ULTRA PREMIUM */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t("antennas.gallery", "Galerie foto")}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999999] bg-black/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-6 select-none overflow-hidden"
            onClick={handleCloseLightbox}
          >
            {/* HEADER LIGHTBOX */}
            <div
              className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 z-20 sm:flex sm:justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex min-w-0 items-center gap-3 bg-zinc-900/80 border border-white/10 px-4 py-2 rounded-2xl">
                <span className="truncate text-white font-medium text-xs">
                  {displayTitle}
                </span>
                <span className="shrink-0 text-zinc-400 text-xs font-medium">
                  ({currentImgIndex + 1} / {antenna.images.length || 1})
                </span>
              </div>

              {/* TOOLBAR COMANDĂ ZOOM & ROTAȚIE */}
              <div className="col-span-2 row-start-2 flex shrink-0 items-center justify-center gap-1 bg-zinc-900/80 border border-white/10 p-1.5 rounded-2xl">
                <button
                  type="button"
                  onClick={() => setZoomScale((prev) => Math.min(prev + 0.5, 4))}
                  className="min-h-11 min-w-11 p-2 text-zinc-300 hover:text-amber-400 hover:bg-white/10 rounded-xl transition-colors dark:hover:bg-zinc-900/10"
                  title={tr("Mărește (Zoom In)", "Zoom in")}
                >
                  <ZoomIn size={18} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setZoomScale((prev) => {
                      const next = Math.max(prev - 0.5, 0.8);
                      if (next === 1) setDragPosition({ x: 0, y: 0 });
                      return next;
                    })
                  }
                  className="min-h-11 min-w-11 p-2 text-zinc-300 hover:text-amber-400 hover:bg-white/10 rounded-xl transition-colors dark:hover:bg-zinc-900/10"
                  title={tr("Micșorează (Zoom Out)", "Zoom out")}
                >
                  <ZoomOut size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => setRotation((prev) => (prev + 90) % 360)}
                  className="min-h-11 min-w-11 p-2 text-zinc-300 hover:text-amber-400 hover:bg-white/10 rounded-xl transition-colors dark:hover:bg-zinc-900/10"
                  title={tr("Rotește 90°", "Rotate 90°")}
                >
                  <RotateCw size={18} />
                </button>
                <button
                  type="button"
                  onClick={resetZoom}
                  className="min-h-11 min-w-11 p-2 text-zinc-300 hover:text-amber-400 hover:bg-white/10 rounded-xl transition-colors dark:hover:bg-zinc-900/10"
                  title={tr("Resetează Zoom", "Reset zoom")}
                >
                  <RefreshCw size={18} />
                </button>
                <div className="w-px h-5 bg-white/10 mx-1 dark:bg-zinc-900/10" />
                <span className="text-[11px] font-mono text-zinc-400 px-2">
                  {Math.round(zoomScale * 100)}%
                </span>
              </div>

              {/* BUTON ÎNCHIDERE (X) */}
              <button
                type="button"
                onClick={handleCloseLightbox}
                className="col-start-2 row-start-1 h-11 w-11 shrink-0 rounded-full bg-zinc-900/80 hover:bg-zinc-700 text-white flex items-center justify-center border border-white/10 transition-colors"
                title={tr("Închide (ESC)", "Close (ESC)")}
              >
                <X size={20} />
              </button>
            </div>

            {/* ZONĂ PRINCIPALĂ VIZUALIZARE IMAGINE */}
            <div
              className="relative flex-1 w-full flex items-center justify-center my-2 overflow-hidden cursor-grab active:cursor-grabbing"
              onClick={(e) => e.stopPropagation()}
            >
              {/* SĂGEATĂ STÂNGA */}
              {antenna.images.length > 1 && (
                <button
                  type="button"
                  onClick={handlePrevImage}
                  aria-label={tr("Fotografia anterioară", "Previous photo")}
                  className="absolute left-2 sm:left-6 z-30 w-12 h-12 rounded-2xl bg-zinc-900/70 hover:bg-amber-400 hover:text-zinc-950 text-white flex items-center justify-center backdrop-blur-xl border border-white/10 transition-all shadow-2xl"
                >
                  <ChevronLeft size={24} />
                </button>
              )}

              {/* CONTAINER IMAGINE CU INTERACȚIUNI PAN & ZOOM */}
              <motion.div
                drag={zoomScale > 1}
                dragConstraints={{ left: -600, right: 600, top: -400, bottom: 400 }}
                dragElastic={0.05}
                onDragStart={() => setIsDragging(true)}
                onDragEnd={(_, info) => {
                  setIsDragging(false);
                  setDragPosition((prev) => ({
                    x: prev.x + info.offset.x,
                    y: prev.y + info.offset.y,
                  }));
                }}
                animate={{
                  x: dragPosition.x,
                  y: dragPosition.y,
                  scale: zoomScale,
                  rotate: rotation,
                }}
                transition={{ type: "spring", stiffness: 260, damping: 25 }}
                onClick={() => {
                  if (!isDragging) {
                    setZoomScale((prev) => (prev === 1 ? 2 : 1));
                    if (zoomScale !== 1) setDragPosition({ x: 0, y: 0 });
                  }
                }}
                className={`relative max-w-full max-h-[82vh] flex items-center justify-center ${
                  zoomScale === 1 ? "cursor-zoom-in" : "cursor-zoom-out"
                }`}
              >
                <Image
                  src={selectedImage || "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80"}
                  alt={displayTitle}
                  width={1920}
                  height={1080}
                  priority
                  unoptimized
                  className="max-w-full max-h-[80vh] w-auto h-auto object-contain rounded-2xl shadow-2xl pointer-events-none select-none"
                />
              </motion.div>

              {/* SĂGEATĂ DREAPTA */}
              {antenna.images.length > 1 && (
                <button
                  type="button"
                  onClick={handleNextImage}
                  aria-label={tr("Fotografia următoare", "Next photo")}
                  className="absolute right-2 sm:right-6 z-30 w-12 h-12 rounded-2xl bg-zinc-900/70 hover:bg-amber-400 hover:text-zinc-950 text-white flex items-center justify-center backdrop-blur-xl border border-white/10 transition-all shadow-2xl dark:hover:text-zinc-100 "
                >
                  <ChevronRight size={24} />
                </button>
              )}
            </div>

            {/* FOOTER LIGHTBOX (MINI-ALBUM THUMBNAILS) */}
            {antenna.images.length > 1 && (
              <div
                className="w-full flex items-center justify-center gap-2 py-2 overflow-x-auto z-20"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center gap-2 bg-zinc-900/80 backdrop-blur-xl p-2 rounded-2xl border border-white/10 max-w-full overflow-x-auto">
                  {antenna.images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setSelectedImage(img);
                        resetZoom();
                        triggerHaptic("click");
                      }}
                      className={`relative w-14 h-14 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                        currentImgIndex === idx
                          ? "border-amber-400 scale-105 shadow-lg shadow-amber-500/20"
                          : "border-transparent opacity-40 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${tr("Miniatură", "Thumbnail")} ${idx + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL EDITARE POSTARE (DOAR PENTRU PROPRIETAR) */}
      <AnimatePresence>
        {showEditModal && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowEditModal(false)}
              className="fixed inset-0 bg-zinc-950/50 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-2xl rounded-3xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#121215] text-zinc-900 dark:text-white p-6 sm:p-8 shadow-2xl z-10 space-y-6 my-auto max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 border-b border-zinc-100 dark:border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#facc15]/20 border border-[#facc15]/40 text-black dark:text-amber-300 flex items-center justify-center shadow-xs">
                    <Pencil className="w-5 h-5 text-amber-700 dark:text-amber-300 " />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">{tr("Editează Antena / Stația", "Edit Antenna / Station")}</h3>
                    <p className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">{tr("Modifică detaliile și pozele postării tale", "Update your post details and photos")}</p>
                  </div>
                </div>

                <button
                  onClick={() => setShowEditModal(false)}
                  className="p-2 rounded-full bg-zinc-100 dark:bg-white/10 text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSaveEdit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-900 dark:text-zinc-200 dark:text-zinc-200 mb-1.5">
                    {tr("Titlu Antenă / Stație", "Antenna / Station Title")} <span className="text-amber-600 dark:text-amber-300 ">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 rounded-2xl px-4 py-2.5 text-xs font-semibold text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#facc15]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-900 dark:text-zinc-200 dark:text-zinc-200 mb-1.5">
                    {tr("Descriere Detaliată", "Detailed Description")} <span className="text-amber-600 dark:text-amber-300 ">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 rounded-2xl px-4 py-2.5 text-xs font-semibold text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#facc15] leading-relaxed"
                  />
                </div>

                {/* INCARCARE POZE EDITARE */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-zinc-900 dark:text-zinc-200">
                    {tr("Poze Antenă / Stație", "Antenna / Station Photos")} <span className="text-amber-600 dark:text-amber-300 ">*</span>
                  </label>

                  <label
                    htmlFor="edit-photo-upload"
                    className="flex flex-col items-center justify-center w-full p-5 border-2 border-dashed border-amber-300 hover:border-amber-500 rounded-3xl bg-amber-50/40 hover:bg-amber-50/80 cursor-pointer transition-all text-center group shadow-xs dark:border-amber-400/25 dark:bg-amber-950/30 dark:hover:bg-amber-950/30 "
                  >
                    <Upload className="w-5 h-5 text-amber-700 mb-1 group-hover:scale-110 transition-transform dark:text-amber-300 " />
                    <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-200">
                      {isUploadingEditPhoto ? tr("Se încarcă pozele...", "Uploading photos...") : tr("Adaugă poze noi din telefon sau PC", "Add photos from your phone or computer")}
                    </p>
                    <input
                      id="edit-photo-upload"
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={(e) => handleEditFileUpload(e.target.files)}
                      className="hidden"
                    />
                  </label>

                  {editImagesList.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {editImagesList.map((img, idx) => (
                        <div key={idx} className="relative w-20 h-20 rounded-2xl overflow-hidden border border-zinc-200 shadow-xs bg-zinc-900 dark:border-white/10">
                          <img src={img} alt={`Foto ${idx + 1}`} className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => handleRemoveEditImage(idx)}
                            className="absolute top-1 right-1 p-1 bg-black/75 hover:bg-red-600 text-white rounded-full transition-colors"
                          >
                            <X size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* GRID SPECIFICATII EDITARE */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-900 dark:text-zinc-200 dark:text-zinc-200 mb-1.5">
                      {tr("Amplasare / Locație", "Location")}
                    </label>
                    <input
                      type="text"
                      value={editLocation}
                      onChange={(e) => setEditLocation(e.target.value)}
                      className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 rounded-2xl px-4 py-2.5 text-xs font-semibold text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#facc15]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-900 dark:text-zinc-200 dark:text-zinc-200 mb-1.5">
                      {tr("Frecvență de Operare", "Operating Frequency")}
                    </label>
                    <input
                      type="text"
                      value={editFrequency}
                      onChange={(e) => setEditFrequency(e.target.value)}
                      className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 rounded-2xl px-4 py-2.5 text-xs font-semibold text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#facc15]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-900 dark:text-zinc-200 dark:text-zinc-200 mb-1.5">
                      Banda de Operare
                    </label>
                    <input
                      type="text"
                      value={editBand}
                      onChange={(e) => setEditBand(e.target.value)}
                      className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 rounded-2xl px-4 py-2.5 text-xs font-semibold text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#facc15]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-900 dark:text-zinc-200 dark:text-zinc-200 mb-1.5">
                      {tr("Tip Antenă", "Antenna Type")}
                    </label>
                    <select
                      value={editAntennaType}
                      onChange={(e) => setEditAntennaType(e.target.value)}
                      className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 rounded-2xl px-4 py-2.5 text-xs font-semibold text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#facc15]"
                    >
                      <option value="Yagi Directivă">{tr("Yagi Directivă", "Directional Yagi")}</option>
                      <option value="Dipol Filar">Dipol Filar</option>
                      <option value="Verticală Omni">{tr("Verticală Omni", "Omnidirectional Vertical")}</option>
                      <option value="Magnetic Loop">Magnetic Loop</option>
                      <option value="Parabolică Satelit">{tr("Parabolică Satelit", "Satellite Dish")}</option>
                      <option value="Log-Periodică">{tr("Log-Periodică", "Log-Periodic")}</option>
                      <option value="Quad / Loop">Quad / Loop</option>
                      <option value="Stație Mobilă / Auto">{tr("Stație Mobilă / Auto", "Mobile / Vehicle Station")}</option>
                      <option value="Alt Tip RF">Alt Tip RF</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-100 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setShowEditModal(false)}
                    className="px-5 py-2.5 rounded-2xl border border-zinc-200 text-zinc-700 font-bold text-xs hover:bg-zinc-100 transition-colors dark:border-white/10 dark:text-zinc-200 dark:hover:bg-zinc-800"
                  >
                    {tr("Anulează", "Cancel")}
                  </button>

                  <button
                    type="submit"
                    disabled={isSavingEdit}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-zinc-950 text-[#facc15] font-semibold text-xs hover:bg-zinc-900 transition-all shadow-md"
                  >
                    <Save size={15} />
                    <span>{isSavingEdit ? tr("Se salvează...", "Saving...") : tr("Salvează Modificările", "Save Changes")}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL CONFIRMARE ȘTERGERE POSTARE */}
      <AnimatePresence>
        {showDeleteModal && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDeleteModal(false)}
              className="fixed inset-0 bg-zinc-950/60 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-md rounded-3xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#121215] text-zinc-900 dark:text-white p-6 sm:p-8 shadow-2xl z-10 text-center space-y-5 my-auto"
            >
              <div className="w-14 h-14 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center mx-auto shadow-sm dark:bg-rose-950/30 dark:border-rose-400/25 dark:text-rose-300 ">
                <AlertTriangle size={28} />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-zinc-950 dark:text-white">{tr("Ștergi această postare?", "Delete this post?")}</h3>
                <p className="text-xs text-zinc-600 font-semibold leading-relaxed dark:text-zinc-400">
                  {tr("Sigur dorești să ștergi postarea cu antena", "Are you sure you want to delete the antenna post")} <strong>&quot;{antenna.title}&quot;</strong>{tr("? Această acțiune este ireversibilă și va elimina postarea de peste tot.", "? This action can't be undone, and the post will be permanently removed.")}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowDeleteModal(false)}
                  className="py-3 px-4 rounded-2xl border border-zinc-200 text-zinc-700 font-bold text-xs hover:bg-zinc-100 transition-colors dark:border-white/10 dark:text-zinc-200 dark:hover:bg-zinc-800"
                >
                  {tr("Renunță", "Cancel")}
                </button>

                <button
                  type="button"
                  onClick={handleDeleteAntenna}
                  disabled={isDeleting}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs transition-all shadow-md"
                >
                  <Trash2 size={15} />
                  <span>{isDeleting ? tr("Se șterge...", "Deleting...") : tr("Șterge Definitiv", "Delete Permanently")}</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-5 pb-20 pt-8 sm:px-8 sm:pt-12">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 sm:mb-12">
          <Link href="/antene" className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100">
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />{tr("Toate antenele", "All antennas")}
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            {isOwner && <>
              <button onClick={handleOpenEditModal} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f5f5f7] dark:bg-[#18181b] border border-transparent dark:border-white/10 px-4 text-sm font-medium hover:bg-zinc-200 dark:hover:bg-[#222227] text-zinc-900 dark:text-zinc-100"><Pencil className="h-4 w-4" aria-hidden="true" />{tr("Editează", "Edit")}</button>
              <button onClick={() => { triggerHaptic("click"); setShowDeleteModal(true); }} className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium text-red-700 hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-950/30 "><Trash2 className="h-4 w-4" aria-hidden="true" />{tr("Șterge", "Delete")}</button>
            </>}
            <BookmarkButton item={{ id: antenna.id, title: displayTitle, category: t("antennas.rfSystem", "Sistem RF"), url: "/antene/" + antenna.slug }} variant="badge" className="min-h-11 !px-4 !font-medium" />
          </div>
        </div>

        <header className="mb-8 max-w-4xl sm:mb-10">
          <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-600 dark:text-zinc-400">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#f5f5f7] dark:bg-[#18181b] border border-transparent dark:border-white/10 px-3 py-1.5 text-zinc-900 dark:text-zinc-100"><Radio className="h-3.5 w-3.5" aria-hidden="true" />{displayAntennaType || t("antennas.rfSystem", "Sistem RF")}</span>
            {antenna.band && <span className="rounded-full bg-[#facc15]/15 px-3 py-1.5 text-amber-900 dark:text-amber-300 ">{antenna.band}</span>}
          </div>
          <h1 className="break-words text-[clamp(2rem,5vw,3.75rem)] font-semibold leading-[1.08] tracking-[-.035em] text-zinc-950 dark:text-white text-balance">{displayTitle}</h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-zinc-500 dark:text-zinc-400">
            <Link href={"/profile/" + encodeURIComponent(antenna.author_name || antenna.user_id || "")} className="flex min-w-0 items-center gap-2.5 font-medium text-zinc-800 underline-offset-4 hover:underline dark:text-zinc-200">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#f5f5f7] text-xs dark:bg-zinc-900">
                {antenna.author_avatar ? <AntennaPhoto src={antenna.author_avatar} alt="" className="h-full w-full object-cover" /> : antenna.author_name.charAt(0).toUpperCase()}
              </span>
              <span className="break-all">{antenna.author_name === "Membru Reznex" ? t("antennas.member", "Membru Reznex") : antenna.author_name}</span>
            </Link>
            <time dateTime={antenna.created_at} className="inline-flex items-center gap-2"><Calendar className="h-4 w-4" aria-hidden="true" />{formattedDate}</time>
          </div>
        </header>

        <div className="grid min-w-0 grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-x-8 lg:gap-y-10">
          <section aria-label={t("antennas.gallery", "Galerie foto")} className="min-w-0">
            <button type="button" disabled={!selectedImage} onClick={() => handleOpenLightbox(currentImgIndex)} aria-label={t("antennas.openPhoto", "Deschide fotografia pe tot ecranul")}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[24px] bg-[#f5f5f7] dark:bg-[#121215] border border-transparent dark:border-white/[0.08] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900 disabled:cursor-default sm:aspect-[16/10] sm:rounded-[32px]">
              <AntennaPhoto src={selectedImage} alt={displayTitle} eager className="h-full w-full object-contain transition-transform duration-500 motion-reduce:transition-none [@media(hover:hover)]:group-hover:scale-[1.015] motion-reduce:!transform-none" />
              {selectedImage && <span className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-white/95 dark:bg-black/85 px-3 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 shadow-sm"><Maximize2 className="h-4 w-4" aria-hidden="true" />{currentImgIndex + 1} / {antenna.images.length}</span>}
            </button>
            {antenna.images.length > 1 && <div className="mt-3 flex gap-2 overflow-x-auto p-1" role="group" aria-label={t("antennas.choosePhoto", "Alege fotografia")}>
              {antenna.images.map((src, index) => <button key={index} type="button" aria-pressed={selectedImage === src} aria-label={t("antennas.photo", "Fotografie") + " " + (index + 1)} onClick={() => { setSelectedImage(src); triggerHaptic("click"); }}
                className={"h-16 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-[border-color,opacity] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 sm:h-20 sm:w-24 " + (selectedImage === src ? "border-zinc-900 opacity-100" : "border-transparent opacity-60 hover:opacity-100")}>
                <AntennaPhoto src={src} alt="" className="h-full w-full object-cover" />
              </button>)}
            </div>}
          </section>

          <aside className="min-w-0 rounded-[28px] bg-[#f5f5f7] dark:bg-[#121215] border border-transparent dark:border-white/[0.08] p-6 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <h2 className="text-xl font-semibold tracking-[-.02em]">{t("antennas.specs", "Pe scurt. În detaliu.")}</h2>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{tr("Specificațiile acestei configurații", "This setup’s specifications")}</p>
            <dl className="mt-6 divide-y divide-zinc-200/80 dark:divide-white/10">
              {[
                { label: tr("Tip antenă", "Antenna type"), value: displayAntennaType, icon: Radio },
                { label: tr("Bandă de operare", "Operating band"), value: antenna.band, icon: Zap },
                { label: tr("Frecvență", "Frequency"), value: antenna.frequency, icon: Globe },
                { label: tr("Locație", "Location"), value: displayLocation, icon: MapPin },
              ].map(({ label, value, icon: Icon }) => <div key={label} className="py-4 first:pt-0">
                <dt className="mb-1.5 flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400"><Icon className="h-3.5 w-3.5" aria-hidden="true" />{label}</dt>
                <dd className="break-words text-[15px] font-medium leading-relaxed text-zinc-900 dark:text-white">{value || tr("Nespecificat", "Not specified")}</dd>
              </div>)}
            </dl>
            <div className="mt-4 border-t border-zinc-200/80 pt-5 dark:border-white/10">
              <DownloadSpecPDFButton item={{ id: antenna.id, slug: antenna.slug, title: displayTitle, type: "antenna", description: displayDescription, authorName: antenna.author_name, authorUsername: antenna.author_name, antennaType: displayAntennaType, frequency: antenna.frequency, band: antenna.band, location: displayLocation, imageUrl: selectedImage || antenna.images[0], imageUrls: antenna.images.slice(0, 4), createdAt: antenna.created_at }} />
            </div>
          </aside>

          <section aria-labelledby="antenna-story-title" className="min-w-0 px-1 lg:col-start-1">
            <h2 id="antenna-story-title" className="mb-5 text-2xl font-semibold tracking-[-.025em]">{t("antennas.story", "Configurația, explicată.")}</h2>
            <p className="whitespace-pre-line break-words text-base leading-[1.8] text-zinc-600 [overflow-wrap:anywhere] dark:text-zinc-400">{displayDescription}</p>
            <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-zinc-200/70 pt-6 dark:border-white/10">
              <button onClick={handleLike} disabled={likeBusy} aria-pressed={hasLiked} className={"inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors " + (hasLiked ? "bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-300 " : "bg-[#f5f5f7] dark:bg-[#18181b] border border-transparent dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-[#222227]")}>
                <Heart className={"h-4 w-4 " + (hasLiked ? "fill-current" : "")} aria-hidden="true" />{hasLiked ? tr("Apreciat", "Liked") : tr("Apreciază", "Like")}<span className="text-xs tabular-nums">{likesCount}</span>
              </button>
              <button onClick={handleShare} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f5f5f7] px-4 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800">
                {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Share2 className="h-4 w-4" aria-hidden="true" />}{copied ? tr("Copiat", "Copied") : tr("Distribuie", "Share")}
              </button>
              <button onClick={handleWhatsAppShare} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f5f5f7] px-4 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"><MessageCircle className="h-4 w-4" aria-hidden="true" />WhatsApp</button>
              <button onClick={() => { triggerHaptic("click"); setShowEmbedModal(true); }} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f5f5f7] px-4 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"><Code2 className="h-4 w-4" aria-hidden="true" />{tr("Încorporează", "Embed")}</button>
            </div>
          </section>
        </div>

        {relatedAntennas.length > 0 && <section className="mt-16 border-t border-zinc-200/70 pt-10 sm:mt-24 sm:pt-12 dark:border-white/10" aria-labelledby="related-antennas-title">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="related-antennas-title" className="text-2xl font-semibold tracking-[-.025em] sm:text-3xl">{t("antennas.keepExploring", "Mai departe, în comunitate.")}</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{tr("Alte antene și stații radio, construite sau documentate de membri.", "More antennas and radio stations built or documented by members.")}</p>
            </div>
            <Link href="/antene" className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-zinc-800 underline-offset-4 hover:underline dark:text-zinc-200">{tr("Vezi toate antenele", "View all antennas")}<ChevronRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {relatedAntennas.map((item) => {
              const translation = relatedTranslations[item.id];
              return <AntennaCard key={item.id} item={{ ...item, title: translation?.title || item.title, description: translation?.description || item.description, location: translation?.location || item.location, antenna_type: translation?.antenna_type || item.antenna_type }} />;
            })}
          </div>
        </section>}
      </main>


      {antenna && (
        <EmbedWidgetModal
          type="antenna"
          slug={antenna.slug}
          title={displayTitle}
          isOpen={showEmbedModal}
          onClose={() => setShowEmbedModal(false)}
        />
      )}

      <Footer />
    </div>
    </MotionConfig>
  );
}
