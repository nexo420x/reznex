"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Star, Bookmark } from "lucide-react";
import { useFavorites, FavoriteItem } from "@/context/FavoritesContext";
import { useToast } from "@/context/ToastContext";
import { triggerHaptic } from "@/lib/audio-haptics";
import { useTranslations } from "@/context/LocaleContext";
import { useAuth } from "@/context/AuthContext";
import { authHref, currentDestination } from "@/lib/auth-navigation";
import { rememberBookmark } from "@/lib/pending-bookmark";

type BookmarkButtonProps = {
  item: FavoriteItem;
  variant?: "button" | "icon" | "badge";
  className?: string;
  showText?: boolean;
};

export default function BookmarkButton({
  item,
  variant = "button",
  className = "",
  showText = true,
}: BookmarkButtonProps) {
  const { isFavorite, toggleFavorite, loading: favoritesLoading } = useFavorites();
  const { user, loading: authLoading } = useAuth();
  const toast = useToast();
  const t = useTranslations();
  const [isProcessing, setIsProcessing] = useState(false);

  const favorited = isFavorite(item.id);

  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isProcessing || authLoading || favoritesLoading) return;
    if (!user) {
      try {
        rememberBookmark(item);
        window.location.assign(authHref(currentDestination(), "bookmark"));
      } catch {
        toast.error("Salvarea nu a început", "Permite stocarea în browser pentru a păstra resursa în timpul autentificării.");
      }
      return;
    }
    setIsProcessing(true);

    try {
      const added = await toggleFavorite(item);

      if (added) {
        triggerHaptic("vote");
        toast.success(
          t("bookmark.addedTitle", "Adăugat la Favorite!"),
          t("bookmark.addedDescription", `„${item.title}” a fost salvată în profilul tău.`).replace("{title}", item.title)
        );
      } else {
        triggerHaptic("click");
        toast.info(
          t("bookmark.removedTitle", "Eliminat din Favorite"),
          t("bookmark.removedDescription", `„${item.title}” a fost ștearsă din lista ta.`).replace("{title}", item.title)
        );
      }
    } catch (err) {
      console.error("Eroare la schimbarea stării favoritelor:", err);
      toast.error("Resursa nu a fost salvată", "Verifică conexiunea și încearcă din nou.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (variant === "icon") {
    return (
      <motion.button
        type="button"
        onClick={handleClick}
        whileTap={{ scale: 0.85 }}
        whileHover={{ scale: 1.1 }}
        className={`relative inline-flex items-center justify-center p-2.5 rounded-2xl border transition-all duration-200 cursor-pointer ${
          favorited
            ? "bg-[#c8f044] text-black border-[#b5e033] shadow-[0_4px_16px_rgba(200,240,68,0.4)]"
            : "bg-white/80 backdrop-blur-md text-zinc-600 border-zinc-200/80 hover:bg-zinc-100 hover:text-zinc-900 shadow-xs dark:bg-zinc-900/80 dark:text-zinc-400 dark:border-white/10 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 "
        } ${className}`}
        title={favorited ? t("bookmark.remove", "Elimină din favorite") : t("bookmark.save", "Salvează la favorite")}
      >
        <motion.div
          animate={{ scale: favorited ? [1, 1.3, 1] : 1, rotate: favorited ? [0, 15, 0] : 0 }}
          transition={{ duration: 0.3 }}
        >
          <Bookmark className={`h-4 w-4 ${favorited ? "fill-black" : ""}`} />
        </motion.div>
      </motion.button>
    );
  }

  if (variant === "badge") {
    return (
      <motion.button
        type="button"
        onClick={handleClick}
        whileTap={{ scale: 0.92 }}
        whileHover={{ scale: 1.04 }}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black transition-all cursor-pointer ${
          favorited
            ? "bg-[#c8f044] text-black border border-[#b5e033] shadow-xs"
            : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 hover:text-zinc-900 border border-zinc-200/60 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 dark:border-white/10 "
        } ${className}`}
      >
        <Star className={`h-3.5 w-3.5 ${favorited ? "fill-black text-black" : "text-zinc-500 dark:text-zinc-400 "}`} />
        <span>{favorited ? t("bookmark.saved", "Salvat") : t("bookmark.saveShort", "Salvează")}</span>
      </motion.button>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      whileTap={{ scale: 0.96 }}
      whileHover={{ scale: 1.02 }}
      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-black transition-all duration-200 cursor-pointer ${
        favorited
          ? "bg-[#c8f044] text-black border border-[#b5e033] shadow-[0_8px_20px_rgba(200,240,68,0.35)]"
          : "bg-white/90 backdrop-blur-xl text-zinc-800 border border-zinc-200/80 hover:border-zinc-300 hover:bg-white shadow-xs dark:bg-zinc-900/90 dark:text-zinc-200 dark:border-white/10 dark:hover:border-white/10 dark:hover:bg-zinc-900 "
      } ${className}`}
    >
      <motion.div
        animate={{ scale: favorited ? [1, 1.35, 1] : 1 }}
        transition={{ duration: 0.3 }}
      >
        <Star className={`h-4 w-4 ${favorited ? "fill-black text-black" : "text-amber-500"}`} />
      </motion.div>
      {showText && (
        <span>{favorited ? t("bookmark.savedProfile", "Salvat în Profil") : !user ? (item.category === "Proiecte" ? "Salvează proiectul gratuit" : /^\/(learn|rfid|smarthome|cybersecurity)\//.test(item.url) ? "Păstrează lecția gratuit" : "Păstrează resursa gratuit") : t("bookmark.add", "Adaugă la Favorite")}</span>
      )}
    </motion.button>
  );
}
