"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import SearchBar from "@/components/SearchBar";
import FilterBar from "@/components/FilterBar";
import ExperienceGrid from "@/components/ExperienceGrid";
import { useExperienceFilters } from "@/hooks/useExperienceFilters";
import { CATEGORIES, DESTINATIONS, EXPERIENCES } from "@/data/experiences";

const ExperiencesMap = dynamic(() => import("@/components/maps/ExperiencesMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[520px] w-full items-center justify-center rounded-2xl border border-border bg-surface text-sm text-muted">
      Loading map…
    </div>
  ),
});

type ViewMode = "grid" | "map";

export default function ExperiencesView() {
  const {
    search,
    category,
    destination,
    results,
    setSearch,
    setCategory,
    setDestination,
    clearFilters,
    hasActiveFilters,
  } = useExperienceFilters();
  const [view, setView] = useState<ViewMode>("grid");

  useEffect(() => {
    document.title = hasActiveFilters
      ? `Experiences (${results.length}) | Wanderlust Explorer`
      : "Experiences | Wanderlust Explorer";
  }, [hasActiveFilters, results.length]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="max-w-2xl">
        <h1 className="font-display text-4xl text-foreground sm:text-5xl">Explore experiences</h1>
        <p className="mt-3 text-muted">
          Browse {EXPERIENCES.length} curated adventure, culture, food, wellness, and nature
          experiences from around the world — search by name or narrow things down with the
          filters below.
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-border bg-surface p-4 sm:p-6">
        <SearchBar value={search} onChange={setSearch} />
        <FilterBar
          category={category}
          destination={destination}
          categories={CATEGORIES}
          destinations={DESTINATIONS}
          onCategoryChange={setCategory}
          onDestinationChange={setDestination}
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">
          {results.length} {results.length === 1 ? "experience" : "experiences"} found
        </p>
        <div className="flex items-center gap-4">
          <div className="flex rounded-full border border-border bg-surface p-1 text-sm" role="group" aria-label="View mode">
            <button
              type="button"
              onClick={() => setView("grid")}
              aria-pressed={view === "grid"}
              className={`rounded-full px-3 py-1.5 font-medium transition-colors ${
                view === "grid" ? "bg-accent text-accent-foreground" : "text-muted hover:text-foreground"
              }`}
            >
              Grid
            </button>
            <button
              type="button"
              onClick={() => setView("map")}
              aria-pressed={view === "map"}
              className={`rounded-full px-3 py-1.5 font-medium transition-colors ${
                view === "map" ? "bg-accent text-accent-foreground" : "text-muted hover:text-foreground"
              }`}
            >
              Map
            </button>
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="text-sm font-medium text-accent hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      <div className="mt-6">
        {view === "grid" ? (
          <ExperienceGrid experiences={results} onReset={clearFilters} />
        ) : (
          <ExperiencesMap experiences={results} />
        )}
      </div>
    </div>
  );
}
