"use client";

import Link from "next/link";
import { useFavorites } from "@/context/FavoritesContext";
import { EXPERIENCES } from "@/data/experiences";
import ExperienceGrid from "@/components/ExperienceGrid";

export default function FavoritesView() {
  const { favoriteIds } = useFavorites();
  const favorites = EXPERIENCES.filter((experience) => favoriteIds.includes(experience.id));

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="font-display text-4xl text-foreground sm:text-5xl">Your favorites</h1>
      <p className="mt-3 text-muted">
        {favorites.length} saved {favorites.length === 1 ? "experience" : "experiences"}. Tap the
        heart on any card to remove it.
      </p>

      <div className="mt-8">
        {favorites.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-surface px-6 py-16 text-center">
            <p className="font-display text-xl text-foreground">No favorites yet</p>
            <p className="max-w-sm text-sm text-muted">
              Browse experiences and tap the heart icon to save the ones you love — they will show
              up here.
            </p>
            <Link
              href="/experiences"
              className="mt-2 rounded-full bg-accent px-5 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
            >
              Browse experiences
            </Link>
          </div>
        ) : (
          <ExperienceGrid experiences={favorites} />
        )}
      </div>
    </div>
  );
}
