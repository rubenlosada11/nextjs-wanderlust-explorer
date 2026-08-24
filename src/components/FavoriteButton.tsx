"use client";

import { useFavorites } from "@/context/FavoritesContext";

interface FavoriteButtonProps {
  experienceId: string;
  className?: string;
}

export default function FavoriteButton({ experienceId, className }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(experienceId);

  return (
    <button
      type="button"
      aria-label={active ? "Remove from favorites" : "Add to favorites"}
      aria-pressed={active}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggleFavorite(experienceId);
      }}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow-sm ring-1 ring-black/5 transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${className ?? ""}`}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill={active ? "#c1502e" : "none"}
        stroke={active ? "#c1502e" : "#1c1a17"}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 21s-6.72-4.35-9.33-8.2C.8 9.77 1.9 6 5.4 5.2c2.02-.46 3.9.5 4.9 2.1a5 5 0 0 1 1.7-2.1c1.5-1.1 3.9-1.4 5.9.1 2.9 2.2 2.6 5.5.7 8.5C18.72 16.65 12 21 12 21z" />
      </svg>
    </button>
  );
}
