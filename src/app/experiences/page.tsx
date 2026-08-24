import type { Metadata } from "next";
import { Suspense } from "react";
import ExperiencesView from "@/components/experiences/ExperiencesView";

export const metadata: Metadata = {
  title: "Experiences | Wanderlust Explorer",
  description: "Search and filter curated travel experiences from around the world.",
};

export default function ExperiencesPage() {
  return (
    <Suspense fallback={null}>
      <ExperiencesView />
    </Suspense>
  );
}
