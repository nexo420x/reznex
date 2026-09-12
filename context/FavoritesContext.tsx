"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/context/AuthContext";
import { useDynamicIsland } from "@/context/DynamicIslandContext";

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

  // 1. Încarcă favoritele la mount (din localStorage și din Supabase dacă e logat)
  useEffect(() => {
    let initialFavs: FavoriteItem[] = [];

    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (stored) {
          initialFavs = JSON.parse(stored);
        }
      } catch (e) {
        console.error("Eroare la citirea favoritelor din localStorage:", e);
      }
    }

    // Dacă utilizatorul este logat, încercăm să citim din metadata contului Supabase
    if (user) {
      const userFavs = user?.user_metadata?.favorites;
      if (Array.isArray(userFavs) && userFavs.length > 0) {
        // Combinăm favoritele din Supabase cu cele din localStorage fără duplicate
        const map = new Map<string, FavoriteItem>();
        initialFavs.forEach((f) => map.set(f.id, f));
        userFavs.forEach((f: FavoriteItem) => map.set(f.id, f));
        initialFavs = Array.from(map.values());
      }
    }

    setFavorites(initialFavs);
    setLoading(false);
  }, [user]);

  // Sincronizează în localStorage și Supabase
  const syncFavorites = useCallback(
    async (newFavs: FavoriteItem[]) => {
      setFavorites(newFavs);

      if (typeof window !== "undefined") {
        try {
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newFavs));
        } catch (e) {
          console.error("Eroare la salvarea favoritelor în localStorage:", e);
        }
      }

      // Dacă utilizatorul e logat, actualizăm și în Supabase user_metadata
      if (user) {
        try {
          await supabase.auth.updateUser({
            data: { favorites: newFavs },
          });
        } catch (e) {
          console.error("Eroare la sincronizarea favoritelor în Supabase:", e);
        }
      }
    },
    [user]
  );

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
        showIsland({
          title: "Eliminat din Favorite",
          detail: item.title,
          type: "favorite",
        });
      } else {
        const newItem: FavoriteItem = {
          ...item,
          addedAt: new Date().toISOString(),
        };
        updated = [newItem, ...favorites];
        showIsland({
          title: "Salvat la Favorite!",
          detail: item.title,
          type: "favorite",
        });
      }

      await syncFavorites(updated);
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

