import type { Metadata } from "next";
import FavoritesView from "@/components/favorites/FavoritesView";

export const metadata: Metadata = {
  title: "Favorites | Wanderlust Explorer",
  description: "The travel experiences you have saved for later.",
};

export default function FavoritesPage() {
  return <FavoritesView />;
}
