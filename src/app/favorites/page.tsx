import type { Metadata } from "next";
import { FavoritesView } from "@/features/favorites/components/favorites-view";

export const metadata: Metadata = {
  title: "Favorites",
  description: "The countries you saved in this browser.",
};

export default function FavoritesPage() {
  return (
    <>
      <div className="mb-8 max-w-2xl">
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">Favorites</h1>
        <p className="mt-3 text-lg text-ink-muted">Countries you starred, saved in this browser.</p>
      </div>
      <FavoritesView />
    </>
  );
}
