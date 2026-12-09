"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { toast } from "sonner";
import { favoritesStore, type Favorite } from "../store";

export function useFavorites(): readonly Favorite[] {
  return useSyncExternalStore(
    favoritesStore.subscribe,
    favoritesStore.getSnapshot,
    favoritesStore.getServerSnapshot,
  );
}

export function useFavoriteCodes(): string[] {
  const favorites = useFavorites();
  return useMemo(() => favorites.map((favorite) => favorite.code), [favorites]);
}

export function useIsFavorite(code: string): boolean {
  return useFavorites().some((favorite) => favorite.code === code);
}

/** Adiciona/remove um favorito e confirma com um toast (com "Undo" na remoção). */
export function useToggleFavorite() {
  return useCallback((country: { code: string; name: string }) => {
    const existing = favoritesStore.getSnapshot().find((f) => f.code === country.code);

    if (existing) {
      favoritesStore.remove(country.code);
      toast(`Removed ${country.name} from favorites`, {
        action: { label: "Undo", onClick: () => favoritesStore.restore(existing) },
      });
    } else {
      favoritesStore.add(country.code);
      toast.success(`Saved ${country.name} to favorites`);
    }
  }, []);
}
