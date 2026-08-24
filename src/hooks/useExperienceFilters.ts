"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { EXPERIENCES } from "@/data/experiences";

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function useExperienceFilters() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const search = searchParams.get("search") ?? "";
  const category = searchParams.get("category") ?? "";
  const destination = searchParams.get("destination") ?? "";

  const results = useMemo(() => {
    const pattern = search.trim() ? new RegExp(escapeRegExp(search.trim()), "i") : null;

    return EXPERIENCES.filter((experience) => {
      if (pattern && !pattern.test(experience.title)) return false;
      if (category && experience.category !== category) return false;
      if (destination && experience.destination !== destination) return false;
      return true;
    });
  }, [search, category, destination]);

  const setParam = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams]
  );

  const clearFilters = useCallback(() => {
    router.replace(pathname, { scroll: false });
  }, [pathname, router]);

  return {
    search,
    category,
    destination,
    results,
    setSearch: (value: string) => setParam("search", value),
    setCategory: (value: string) => setParam("category", value),
    setDestination: (value: string) => setParam("destination", value),
    clearFilters,
    hasActiveFilters: Boolean(search || category || destination),
  };
}
