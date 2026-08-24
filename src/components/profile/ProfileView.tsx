"use client";

import Image from "next/image";
import { useFavorites } from "@/context/FavoritesContext";
import { EXPERIENCES } from "@/data/experiences";

const STATIC_STATS = [
  { label: "Trips planned", value: "12" },
  { label: "Countries explored", value: "9" },
  { label: "Member since", value: "2022" },
];

export default function ProfileView() {
  const { favoriteIds } = useFavorites();
  const favoriteDestinations = Array.from(
    new Set(
      EXPERIENCES.filter((experience) => favoriteIds.includes(experience.id)).map(
        (experience) => experience.destination
      )
    )
  );

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full ring-2 ring-accent/20">
          <Image
            src="https://github.com/rubenlosada11.png"
            alt="Rubén Losada"
            fill
            sizes="96px"
            className="object-cover"
          />
        </div>
        <div>
          <h1 className="font-display text-3xl text-foreground">Rubén Losada</h1>
          <p className="text-muted">Based in Leganés, Madrid</p>
        </div>
      </div>

      <p className="mt-6 max-w-2xl leading-relaxed text-foreground/90">
        From Leganés (Madrid) with a passport full of stamps: I’m a film and sports fan who travels to chase real stories—local markets, neighborhood matches, and sunrise hikes—always picking up a few phrases in the local language along the way. Wanderlust Explorer is where I plan what’s next.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {STATIC_STATS.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-border bg-surface p-4 text-center">
            <p className="font-display text-2xl text-foreground">{stat.value}</p>
            <p className="mt-1 text-xs uppercase tracking-wide text-muted">{stat.label}</p>
          </div>
        ))}
        <div className="rounded-2xl border border-border bg-surface p-4 text-center">
          <p className="font-display text-2xl text-foreground">{favoriteIds.length}</p>
          <p className="mt-1 text-xs uppercase tracking-wide text-muted">Saved favorites</p>
        </div>
      </div>

      {favoriteDestinations.length > 0 && (
        <div className="mt-10">
          <h2 className="font-display text-xl text-foreground">Destinations on your radar</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {favoriteDestinations.map((destination) => (
              <li
                key={destination}
                className="rounded-full border border-border bg-surface px-3 py-1 text-sm text-muted"
              >
                {destination}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
