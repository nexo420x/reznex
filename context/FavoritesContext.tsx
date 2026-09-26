"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/context/AuthContext";
import { useDynamicIsland } from "@/context/DynamicIslandContext";
import { pendingBookmark, clearPendingBookmark } from "@/lib/pending-bookmark";
import { useToast } from "@/context/ToastContext";

export type FavoriteItem = {
  id: string;
  title: string;
  category: string;
  url: string;
  icon?: string;
  addedAt?: string;
};

type FavoritesContextType = {
  favorites: FavoriteItem[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (item: FavoriteItem) => Promise<boolean>; // returnează true dacă s-a adăugat, false dacă s-a șters
  removeFavorite: (id: string) => Promise<void>;
  loading: boolean;
};

const LOCAL_STORAGE_KEY = "reznex_user_favorites";

const FavoritesContext = createContext<FavoritesContextType>({
  favorites: [],
  isFavorite: () => false,
  toggleFavorite: async () => false,
  removeFavorite: async () => {},
  loading: true,
});

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { showIsland } = useDynamicIsland();
  const toast = useToast();

  const userId = user?.id as string | undefined;
  const toastRef = React.useRef(toast);
  useEffect(() => { toastRef.current = toast; }, [toast]);

  useEffect(() => {
    let cancelled = false;
    // Account changes invalidate the external storage snapshot until it is loaded.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    async function load() {
      let items: FavoriteItem[] = [];
      const storageKey = userId ? LOCAL_STORAGE_KEY + ':' + userId : LOCAL_STORAGE_KEY + ':guest';
      try {
        const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
        if (Array.isArray(stored)) items = stored;
      } catch { /* Local storage is optional. */ }
      try {
        if (userId) {
          const { data, error } = await supabase.auth.getUser();
          if (error || data.user?.id !== userId) throw error || new Error('Session changed');
          const remote = data.user.user_metadata.favorites;
          items = Array.isArray(remote) ? remote : [];
          const pending = pendingBookmark();
          if (pending) {
            const merged = items.some(item => item.id === pending.id) ? items : [{ ...pending, addedAt: new Date().toISOString() }, ...items];
            const { error: saveError } = await supabase.auth.updateUser({ data: { favorites: merged } });
            if (saveError) throw saveError;
            items = merged;
            clearPendingBookmark();
            if (!cancelled) toastRef.current.success('Salvat!', pending.title);
          }
        }
        if (!cancelled) {
          setFavorites(items);
          try { localStorage.setItem(storageKey, JSON.stringify(items)); } catch { /* Optional cache. */ }
        }
      } catch {
        if (!cancelled) {
          setFavorites(items);
          toastRef.current.error('Sincronizarea nu a reușit', 'Verifică conexiunea și apasă din nou pe salvare.');
        }
      } finally { if (!cancelled) setLoading(false); }
    }
    void load();
    return () => { cancelled = true; };
  }, [userId]);

  const syncFavorites = useCallback(async (newFavs: FavoriteItem[]) => {
    if (userId) {
      const { error } = await supabase.auth.updateUser({ data: { favorites: newFavs } });
      if (error) throw error;
      clearPendingBookmark();
    }
    setFavorites(newFavs);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY + ':' + (userId || 'guest'), JSON.stringify(newFavs));
    } catch { /* Optional cache. */ }
  }, [userId]);

  const isFavorite = useCallback(
    (id: string) => {
      return favorites.some((f) => f.id === id);
    },
    [favorites]
  );

  const toggleFavorite = useCallback(
    async (item: FavoriteItem): Promise<boolean> => {
      const exists = favorites.some((f) => f.id === item.id);
      let updated: FavoriteItem[];

      if (exists) {
        updated = favorites.filter((f) => f.id !== item.id);
      } else {
        const newItem: FavoriteItem = {
          ...item,
          addedAt: new Date().toISOString(),
        };
        updated = [newItem, ...favorites];
      }

      await syncFavorites(updated);
      showIsland({ title: exists ? "Eliminat din Favorite" : "Salvat la Favorite!", detail: item.title, type: "favorite" });
      return !exists; // true = adăugat, false = șters
    },
    [favorites, syncFavorites, showIsland]
  );

  const removeFavorite = useCallback(
    async (id: string) => {
      const favItem = favorites.find((f) => f.id === id);
      const updated = favorites.filter((f) => f.id !== id);
      if (favItem) {
        showIsland({
          title: "Eliminat din Favorite",
          detail: favItem.title,
          type: "favorite",
        });
      }
      await syncFavorites(updated);
    },
    [favorites, syncFavorites, showIsland]
  );

  return (
    <FavoritesContext.Provider
      value={{ favorites, isFavorite, toggleFavorite, removeFavorite, loading }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export const useFavorites = () => useContext(FavoritesContext);
