"use client";
import { uploadVerifiedFile } from "@/lib/upload-client";

import React, { useState, useEffect, use } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import BookmarkButton from "@/components/BookmarkButton";
import DownloadSpecPDFButton from "@/src/components/DownloadSpecPDFButton";
import EmbedWidgetModal from "@/src/components/EmbedWidgetModal";
import { useAuth } from "@/context/AuthContext";
import { useLocale } from "@/context/LocaleContext";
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
  Layers,
  Maximize2,
  X,
  MessageCircle,
  Check,
  ShieldCheck,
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

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function AntennaDetailPage({ params }: PageProps) {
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
  const [currentImgIndex, setCurrentImgIndex] = useState<number>(0);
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

  // Sincronizare index imagine curentă pentru Lightbox
  useEffect(() => {
    if (antenna && antenna.images.length > 0) {
      const idx = antenna.images.findIndex((img) => img === selectedImage);
      setCurrentImgIndex(idx >= 0 ? idx : 0);
    }
  }, [selectedImage, antenna]);

  // Resetare stare Zoom & Translație
  const resetZoom = () => {
    setZoomScale(1);
    setDragPosition({ x: 0, y: 0 });
    setRotation(0);
  };

  const handleOpenLightbox = (index?: number) => {
    if (index !== undefined && antenna?.images[index]) {
      setCurrentImgIndex(index);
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
    setCurrentImgIndex(nextIdx);
    setSelectedImage(antenna.images[nextIdx]);
    resetZoom();
    triggerHaptic("click");
  };

  const handlePrevImage = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!antenna || antenna.images.length === 0) return;
    const prevIdx = (currentImgIndex - 1 + antenna.images.length) % antenna.images.length;
    setCurrentImgIndex(prevIdx);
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
      <div className="min-h-screen bg-[#fafafa] text-zinc-900 flex flex-col font-sans">
        <Navbar />
        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#facc15]/20 border border-[#facc15]/40 flex items-center justify-center animate-pulse">
              <AntennaTowerIcon className="w-6 h-6 text-amber-600 animate-spin" />
            </div>
            <p className="text-sm font-semibold text-zinc-500">{tr("Se încarcă detaliile antenei...", "Loading antenna details...")}</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!antenna) {
    return (
      <div className="min-h-screen bg-[#fafafa] text-zinc-900 flex flex-col font-sans">
        <Navbar />
        <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 rounded-3xl bg-amber-50 border border-amber-200/80 flex items-center justify-center mb-6 shadow-xl shadow-amber-500/5">
            <AntennaTowerIcon className="w-10 h-10 text-amber-500" />
          </div>
          <h1 className="text-3xl font-black tracking-tight text-zinc-900 mb-3">
            {tr("Antena nu a fost găsită", "Antenna not found")}
          </h1>
          <p className="text-zinc-600 max-w-md mb-8">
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
    <div className="min-h-screen bg-[#fafafa] text-zinc-900 flex flex-col font-sans selection:bg-[#facc15] selection:text-zinc-950">
      <Navbar />

      {/* LIGHTBOX MODAL HIGH-PRECISION ULTRA PREMIUM */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999999] bg-black/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-6 select-none overflow-hidden"
            onClick={handleCloseLightbox}
          >
            {/* HEADER LIGHTBOX */}
            <div
              className="w-full flex items-center justify-between z-20 gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 bg-zinc-900/80 backdrop-blur-xl border border-white/10 px-4 py-2 rounded-2xl">
                <span className="text-amber-400 font-bold text-xs uppercase tracking-wider">
                  {displayTitle}
                </span>
                <span className="text-zinc-500 text-xs font-semibold">
                  ({currentImgIndex + 1} / {antenna.images.length || 1})
                </span>
              </div>

              {/* TOOLBAR COMANDĂ ZOOM & ROTAȚIE */}
              <div className="flex items-center gap-2 bg-zinc-900/80 backdrop-blur-xl border border-white/10 p-1.5 rounded-2xl">
                <button
                  type="button"
                  onClick={() => setZoomScale((prev) => Math.min(prev + 0.5, 4))}
                  className="p-2 text-zinc-300 hover:text-amber-400 hover:bg-white/10 rounded-xl transition-colors"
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
                  className="p-2 text-zinc-300 hover:text-amber-400 hover:bg-white/10 rounded-xl transition-colors"
                  title={tr("Micșorează (Zoom Out)", "Zoom out")}
                >
                  <ZoomOut size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => setRotation((prev) => (prev + 90) % 360)}
                  className="p-2 text-zinc-300 hover:text-amber-400 hover:bg-white/10 rounded-xl transition-colors"
                  title={tr("Rotește 90°", "Rotate 90°")}
                >
                  <RotateCw size={18} />
                </button>
                <button
                  type="button"
                  onClick={resetZoom}
                  className="p-2 text-zinc-300 hover:text-amber-400 hover:bg-white/10 rounded-xl transition-colors"
                  title={tr("Resetează Zoom", "Reset zoom")}
                >
                  <RefreshCw size={18} />
                </button>
                <div className="w-px h-5 bg-white/10 mx-1" />
                <span className="text-[11px] font-mono text-zinc-400 px-2">
                  {Math.round(zoomScale * 100)}%
                </span>
              </div>

              {/* BUTON ÎNCHIDERE (X) */}
              <button
                type="button"
                onClick={handleCloseLightbox}
                className="w-11 h-11 rounded-2xl bg-zinc-900/80 hover:bg-rose-600 text-white flex items-center justify-center border border-white/10 backdrop-blur-xl transition-all shadow-xl"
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
                  className="absolute right-2 sm:right-6 z-30 w-12 h-12 rounded-2xl bg-zinc-900/70 hover:bg-amber-400 hover:text-zinc-950 text-white flex items-center justify-center backdrop-blur-xl border border-white/10 transition-all shadow-2xl"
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
                        setCurrentImgIndex(idx);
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
              className="relative w-full max-w-2xl rounded-3xl border border-zinc-200 bg-white text-zinc-900 p-6 sm:p-8 shadow-2xl z-10 space-y-6 my-auto max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 border-b border-zinc-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#facc15]/20 border border-[#facc15]/40 text-black flex items-center justify-center shadow-xs">
                    <Pencil className="w-5 h-5 text-amber-700" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-zinc-950">{tr("Editează Antena / Stația", "Edit Antenna / Station")}</h3>
                    <p className="text-[11px] font-semibold text-zinc-500">{tr("Modifică detaliile și pozele postării tale", "Update your post details and photos")}</p>
                  </div>
                </div>

                <button
                  onClick={() => setShowEditModal(false)}
                  className="p-2 rounded-full bg-zinc-100 text-zinc-400 hover:text-zinc-950 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSaveEdit} className="space-y-4">
                <div>
                  <label className="block text-xs font-black text-zinc-900 mb-1.5">
                    {tr("Titlu Antenă / Stație", "Antenna / Station Title")} <span className="text-amber-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-2.5 text-xs font-semibold text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#facc15]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-zinc-900 mb-1.5">
                    {tr("Descriere Detaliată", "Detailed Description")} <span className="text-amber-600">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-2.5 text-xs font-semibold text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#facc15] leading-relaxed"
                  />
                </div>

                {/* INCARCARE POZE EDITARE */}
                <div className="space-y-2">
                  <label className="block text-xs font-black text-zinc-900">
                    {tr("Poze Antenă / Stație", "Antenna / Station Photos")} <span className="text-amber-600">*</span>
                  </label>

                  <label
                    htmlFor="edit-photo-upload"
                    className="flex flex-col items-center justify-center w-full p-5 border-2 border-dashed border-amber-300 hover:border-amber-500 rounded-3xl bg-amber-50/40 hover:bg-amber-50/80 cursor-pointer transition-all text-center group shadow-xs"
                  >
                    <Upload className="w-5 h-5 text-amber-700 mb-1 group-hover:scale-110 transition-transform" />
                    <p className="text-xs font-black text-zinc-900">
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
                        <div key={idx} className="relative w-20 h-20 rounded-2xl overflow-hidden border border-zinc-200 shadow-xs bg-zinc-900">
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
                    <label className="block text-xs font-black text-zinc-900 mb-1.5">
                      {tr("Amplasare / Locație", "Location")}
                    </label>
                    <input
                      type="text"
                      value={editLocation}
                      onChange={(e) => setEditLocation(e.target.value)}
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-2.5 text-xs font-semibold text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#facc15]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black text-zinc-900 mb-1.5">
                      {tr("Frecvență de Operare", "Operating Frequency")}
                    </label>
                    <input
                      type="text"
                      value={editFrequency}
                      onChange={(e) => setEditFrequency(e.target.value)}
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-2.5 text-xs font-semibold text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#facc15]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black text-zinc-900 mb-1.5">
                      Banda de Operare
                    </label>
                    <input
                      type="text"
                      value={editBand}
                      onChange={(e) => setEditBand(e.target.value)}
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-2.5 text-xs font-semibold text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#facc15]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black text-zinc-900 mb-1.5">
                      {tr("Tip Antenă", "Antenna Type")}
                    </label>
                    <select
                      value={editAntennaType}
                      onChange={(e) => setEditAntennaType(e.target.value)}
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-2.5 text-xs font-semibold text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#facc15]"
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

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-100">
                  <button
                    type="button"
                    onClick={() => setShowEditModal(false)}
                    className="px-5 py-2.5 rounded-2xl border border-zinc-200 text-zinc-700 font-bold text-xs hover:bg-zinc-100 transition-colors"
                  >
                    {tr("Anulează", "Cancel")}
                  </button>

                  <button
                    type="submit"
                    disabled={isSavingEdit}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-zinc-950 text-[#facc15] font-black text-xs hover:bg-zinc-900 transition-all shadow-md"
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
              className="relative w-full max-w-md rounded-3xl border border-zinc-200 bg-white text-zinc-900 p-6 sm:p-8 shadow-2xl z-10 text-center space-y-5 my-auto"
            >
              <div className="w-14 h-14 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center mx-auto shadow-sm">
                <AlertTriangle size={28} />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-black text-zinc-950">{tr("Ștergi această postare?", "Delete this post?")}</h3>
                <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                  {tr("Sigur dorești să ștergi postarea cu antena", "Are you sure you want to delete the antenna post")} <strong>&quot;{antenna.title}&quot;</strong>{tr("? Această acțiune este ireversibilă și va elimina postarea de peste tot.", "? This action can't be undone, and the post will be permanently removed.")}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowDeleteModal(false)}
                  className="py-3 px-4 rounded-2xl border border-zinc-200 text-zinc-700 font-bold text-xs hover:bg-zinc-100 transition-colors"
                >
                  {tr("Renunță", "Cancel")}
                </button>

                <button
                  type="button"
                  onClick={handleDeleteAntenna}
                  disabled={isDeleting}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-black text-xs transition-all shadow-md"
                >
                  <Trash2 size={15} />
                  <span>{isDeleting ? tr("Se șterge...", "Deleting...") : tr("Șterge Definitiv", "Delete Permanently")}</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full relative z-10">
        {/* BREADCRUMB & ACȚIUNI */}
        <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 mb-6 sm:mb-8 min-w-0">
          <Link
            href="/antene"
            onClick={() => triggerHaptic("click")}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white text-zinc-700 font-bold text-xs sm:text-sm border border-zinc-200/80 hover:border-amber-400 hover:text-amber-600 transition-all shadow-xs group shrink-0 whitespace-nowrap"
          >
            <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 shrink-0" />
            <span>{tr("Înapoi la Antene", "Back to Antennas")}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {/* BUTOANE DE EDITARE ȘI ȘTERGERE DOAR PENTRU PROPRIETAR */}
            {isOwner && (
              <>
                <button
                  onClick={handleOpenEditModal}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300/80 font-extrabold text-xs transition-all shadow-xs whitespace-nowrap cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>{tr("Editează", "Edit")}</span>
                </button>

                <button
                  onClick={() => { triggerHaptic("click"); setShowDeleteModal(true); }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-extrabold text-xs transition-all shadow-xs whitespace-nowrap cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                  <span>{tr("Șterge", "Delete")}</span>
                </button>
              </>
            )}

            <BookmarkButton
              item={{
                id: antenna.id,
                title: displayTitle,
                category: "Antene & Stații RF",
                url: `/antene/${antenna.slug}`,
              }}
              variant="button"
            />
          </div>
        </div>

        {/* HEADER SECTION */}
        <div className="mb-8 sm:mb-10 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-4 max-w-full">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 text-amber-800 text-xs font-bold border border-amber-300/40 shrink-0">
              <Radio className="w-3.5 h-3.5 text-amber-600" />
              {displayAntennaType || "Sistem RF"}
            </span>

            {antenna.band && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-100 text-zinc-800 text-xs font-bold border border-zinc-200 shrink-0">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                {antenna.band}
              </span>
            )}

            {displayLocation && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-100 text-zinc-700 text-xs font-semibold border border-zinc-200 max-w-full min-w-0">
                <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span className="truncate">{displayLocation}</span>
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-zinc-900 tracking-tight leading-[1.15] mb-4">
            {displayTitle}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-500 border-b border-zinc-200/70 pb-6">
            <div className="flex items-center gap-3">
              <Link
                href={`/profile/${antenna.author_name || antenna.user_id}`}
                className="flex items-center gap-2.5 group hover:opacity-90 transition-opacity"
                title={tr(`Vezi profilul creatorului ${antenna.author_name}`, `View ${antenna.author_name}'s profile`)}
              >
                {antenna.author_avatar ? (
                  <img
                    src={antenna.author_avatar}
                    alt={antenna.author_name}
                    className="w-8 h-8 rounded-full object-cover border border-amber-400/40 shadow-xs group-hover:border-amber-500 transition-colors"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 to-amber-200 flex items-center justify-center font-bold text-zinc-900 text-xs shadow-xs group-hover:ring-2 group-hover:ring-amber-400 transition-all">
                    {antenna.author_name.charAt(0).toUpperCase()}
                  </div>
                )}
                <span className="font-extrabold text-zinc-900 group-hover:text-amber-600 transition-colors">{antenna.author_name}</span>
              </Link>

              <Link
                href={`/profile/${antenna.author_name || antenna.user_id}`}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-400/20 hover:bg-amber-400/30 text-amber-900 border border-amber-300/80 text-xs font-black transition-all shadow-xs"
              >
                <span>{tr("Vezi Profil", "View profile")}</span>
                <ChevronRight className="w-3.5 h-3.5 text-amber-800" />
              </Link>
            </div>

            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-zinc-400" />
              <span>{formattedDate}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-amber-500" />
              <span>{tr("Verificat de Comunitate", "Community verified")}</span>
            </div>
          </div>
        </div>

        {/* MAIN GRID CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* GALERIE FOTO & DESCRIERE (8 COLOANE) */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            {/* IMAGINE PRINCIPALĂ */}
            <div className="relative rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-200 shadow-xl group">
              <div
                className="aspect-[16/10] sm:aspect-[16/9] w-full relative cursor-pointer"
                onClick={() => handleOpenLightbox(0)}
              >
                <Image
                  src={selectedImage || "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80"}
                  alt={displayTitle}
                  fill
                  priority
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-6">
                  <span className="text-white text-xs font-semibold backdrop-blur-md bg-black/40 px-3 py-1.5 rounded-full">
                    {tr("Apasă pentru zoom", "Tap to zoom")}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenLightbox(0);
                    }}
                    className="p-3 rounded-2xl bg-white/20 hover:bg-white text-white hover:text-zinc-900 backdrop-blur-md transition-all"
                  >
                    <Maximize2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* MINIALBUM FOTO DACA SUNT MAI MULTE IMAGINI */}
            {antenna.images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {antenna.images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setSelectedImage(imgUrl);
                      handleOpenLightbox(idx);
                    }}
                    className={`relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 transition-all shrink-0 ${
                      selectedImage === imgUrl
                        ? "border-[#facc15] ring-4 ring-[#facc15]/20 scale-105"
                        : "border-zinc-200 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={imgUrl}
                      alt={`Foto ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* DESCRIERE DETALIATĂ */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-zinc-200/80 shadow-xs">
              <h2 className="text-xl font-extrabold text-zinc-900 mb-4 flex items-center gap-2">
                <Layers className="w-5 h-5 text-amber-500" />
                {tr("Descriere Tehnică & Mod de Operare", "Technical Description & Operating Mode")}
              </h2>
              <div className="prose prose-zinc max-w-none text-zinc-700 leading-relaxed font-normal whitespace-pre-line text-base sm:text-lg">
                {displayDescription}
              </div>
            </div>

            {/* ACTION BAR (LIKE & SHARE) */}
            <div className="bg-gradient-to-r from-amber-500/10 via-amber-400/5 to-transparent rounded-3xl p-4 sm:p-6 border border-amber-300/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3 shrink-0">
                <button
                  onClick={handleLike}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl font-bold text-xs sm:text-sm transition-all shadow-sm cursor-pointer ${
                    hasLiked
                      ? "bg-rose-500 text-white shadow-rose-500/20"
                      : "bg-white text-zinc-800 border border-zinc-200 hover:border-rose-300 hover:text-rose-600"
                  }`}
                >
                  <Heart className={`w-4 h-4 ${hasLiked ? "fill-white" : ""}`} />
                  <span>{hasLiked ? tr("Apreciat", "Liked") : tr("Apreciază", "Like")}</span>
                  <span className="px-2 py-0.5 rounded-full bg-black/10 text-xs font-black">
                    {likesCount}
                  </span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <DownloadSpecPDFButton
                  item={{
                    id: antenna.id,
                    slug: antenna.slug,
                    title: displayTitle,
                    type: "antenna",
                    description: displayDescription,
                    authorName: antenna.author_name,
                    authorUsername: antenna.author_name,
                    antennaType: antenna.antenna_type,
                    frequency: antenna.frequency,
                    band: antenna.band,
                    location: displayLocation,
                    imageUrl: selectedImage || antenna.images[0],
                    imageUrls: antenna.images.slice(0, 4),
                    createdAt: antenna.created_at,
                  }}
                />

                <button
                  type="button"
                  onClick={() => { triggerHaptic("click"); setShowEmbedModal(true); }}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-2xl bg-zinc-900 text-amber-400 font-bold text-xs hover:bg-zinc-800 transition-all shadow-sm cursor-pointer"
                  title={tr("Încorporează widget pe site-ul tău sau pe GitHub", "Embed this widget on your website or GitHub")}
                >
                  <Code2 className="w-4 h-4 text-amber-400" />
                  <span>Widget Embed</span>
                </button>

                <button
                  onClick={handleWhatsAppShare}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-2xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition-all shadow-sm cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </button>

                <button
                  onClick={handleShare}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-2xl bg-zinc-900 text-amber-400 font-bold text-xs hover:bg-zinc-800 transition-all shadow-sm cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
                  <span>{copied ? "Copiat!" : "Distribuie Link"}</span>
                </button>
              </div>
            </div>
          </div>

          {/* SPECIFICAȚII TEHNICE SIDEBAR (4 COLOANE) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-zinc-200/80 shadow-lg shadow-zinc-900/5 flex flex-col gap-6 sticky top-24">
              <div className="flex items-center gap-3 border-b border-zinc-100 pb-4">
                <div className="w-10 h-10 rounded-2xl bg-amber-400/20 flex items-center justify-center text-amber-600 font-bold">
                  <Radio className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-zinc-900">{tr("Specificații Antenă", "Antenna Specifications")}</h3>
                  <p className="text-xs text-zinc-500">{tr("Parametri principali de emisie-recepție", "Key transmit and receive parameters")}</p>
                </div>
              </div>

              <div className="space-y-4">
                {/* TIP ANTENA */}
                <div className="flex flex-col gap-1 p-3.5 rounded-2xl bg-zinc-50/80 border border-zinc-100">
                  <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                    {tr("Tip Antenă", "Antenna Type")}
                  </span>
                  <span className="text-sm font-bold text-zinc-900 flex items-center gap-1.5">
                    <Radio className="w-4 h-4 text-amber-500" />
                    {displayAntennaType || tr("Nespecificat", "Not specified")}
                  </span>
                </div>

                {/* BANDA DE OPERARE */}
                <div className="flex flex-col gap-1 p-3.5 rounded-2xl bg-zinc-50/80 border border-zinc-100">
                  <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                    Banda de Operare
                  </span>
                  <span className="text-sm font-bold text-zinc-900 flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-amber-500" />
                    {antenna.band || tr("Nespecificată", "Not specified")}
                  </span>
                </div>

                {/* FRECVENȚĂ */}
                <div className="flex flex-col gap-1 p-3.5 rounded-2xl bg-zinc-50/80 border border-zinc-100">
                  <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                    {tr("Frecvență de Operare", "Operating Frequency")}
                  </span>
                  <span className="text-sm font-bold text-zinc-900 font-mono flex items-center gap-1.5">
                    <Globe className="w-4 h-4 text-amber-500" />
                    {antenna.frequency || tr("Nespecificată", "Not specified")}
                  </span>
                </div>

                {/* LOCAȚIE */}
                <div className="flex flex-col gap-1 p-3.5 rounded-2xl bg-zinc-50/80 border border-zinc-100">
                  <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                    {tr("Amplasare / Locație", "Location")}
                  </span>
                  <span className="text-sm font-bold text-zinc-900 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-amber-500" />
                    {displayLocation || tr("Nespecificată", "Not specified")}
                  </span>
                </div>
              </div>

              {/* AUTOR BANNER */}
              <Link
                href={`/profile/${antenna.author_name || antenna.user_id}`}
                className="mt-2 p-4 rounded-2xl bg-gradient-to-br from-zinc-900 to-zinc-950 text-white flex items-center justify-between gap-3 group hover:border hover:border-amber-400/50 transition-all cursor-pointer shadow-md"
                title={tr(`Vezi profilul lui ${antenna.author_name}`, `View ${antenna.author_name}'s profile`)}
              >
                <div className="flex items-center gap-3 min-w-0">
                  {antenna.author_avatar ? (
                    <img
                      src={antenna.author_avatar}
                      alt={antenna.author_name}
                      className="w-10 h-10 rounded-full object-cover border border-amber-400/40 shrink-0"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-amber-400 text-zinc-950 flex items-center justify-center font-black text-sm shrink-0">
                      {antenna.author_name.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div className="overflow-hidden">
                    <p className="text-[10px] text-amber-400 font-extrabold uppercase tracking-wider">{tr("Publicat de", "Published by")}</p>
                    <p className="text-sm font-extrabold truncate group-hover:text-amber-300 transition-colors">{antenna.author_name}</p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-400 text-zinc-950 text-xs font-black shrink-0 group-hover:bg-amber-300 transition-all shadow-xs">
                  <span>{tr("Vezi Profil", "View profile")}</span>
                  <ChevronRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* ALTE ANTENE RECOMANDATE */}
        {relatedAntennas.length > 0 && (
          <div className="mt-20 pt-10 border-t border-zinc-200/80">
            <div className="flex items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl font-black text-zinc-900 tracking-tight">
                  {tr("Alte Antene & Stații RF", "More Antennas & RF Stations")}
                </h2>
                <p className="text-sm text-zinc-500">
                  {tr("Descoperă alte proiecte și configurații din comunitatea Reznex.", "Explore more projects and setups from the Reznex community.")}
                </p>
              </div>
              <Link
                href="/antene"
                className="text-xs font-extrabold text-amber-600 hover:text-amber-700 flex items-center gap-1"
              >
                {tr("Vezi Toate", "View all")}
                <ChevronLeft className="w-4 h-4 rotate-180" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedAntennas.map((item) => (
                <Link
                  key={item.id}
                  href={`/antene/${item.slug}`}
                  onClick={() => triggerHaptic("click")}
                  className="group bg-white rounded-3xl overflow-hidden border border-zinc-200/80 hover:border-amber-400/80 hover:shadow-xl transition-all flex flex-col"
                >
                  <div className="aspect-[16/10] w-full relative bg-zinc-900 overflow-hidden">
                    <Image
                      src={item.images[0] || "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-bold border border-white/20">
                        {item.antenna_type || "RF"}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 flex flex-col flex-1 justify-between gap-3">
                    <h3 className="font-extrabold text-zinc-900 group-hover:text-amber-600 transition-colors line-clamp-2 text-sm">
                      {item.title}
                    </h3>
                    <div className="flex items-center justify-between text-xs text-zinc-500 pt-2 border-t border-zinc-100">
                      <span className="font-semibold text-zinc-700">{item.author_name}</span>
                      {item.band && <span className="font-bold text-amber-600">{item.band}</span>}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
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
  );
}
