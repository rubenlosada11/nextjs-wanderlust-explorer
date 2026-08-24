import Image from "next/image";
import Link from "next/link";
import ExperienceCard from "@/components/ExperienceCard";
import { CATEGORIES, EXPERIENCES } from "@/data/experiences";
import type { Category } from "@/types/experience";

const CATEGORY_COPY: Record<Category, string> = {
  Adventure: "Adrenaline-fueled treks, dives, and expeditions.",
  Culture: "Heritage walks, artisans, and living history.",
  Food: "Markets, kitchens, and dishes worth the detour.",
  Wellness: "Retreats and rituals to slow down and reset.",
  Nature: "Wild landscapes, from glaciers to coral reefs.",
};

export default function HomePage() {
  const featured = [...EXPERIENCES].sort((a, b) => b.rating - a.rating).slice(0, 4);

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 lg:grid-cols-2 lg:items-center lg:py-24">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
              100 curated experiences
            </p>
            <h1 className="mt-4 font-display text-4xl leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
              Travel further than the guidebook.
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted">
              Wanderlust Explorer helps you discover, compare, and save hand-picked adventure,
              culture, food, wellness, and nature experiences from destinations around the world.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/experiences"
                className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
              >
                Explore experiences
              </Link>
              <Link
                href="/experiences?category=Adventure"
                className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                Start with Adventure
              </Link>
            </div>
          </div>

          <div className="relative h-72 overflow-hidden rounded-3xl sm:h-96 lg:h-[28rem]">
            <Image
              src="https://picsum.photos/seed/wanderlust-hero/1200/1400"
              alt="Traveler overlooking a mountain valley at sunrise"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <h2 className="font-display text-2xl text-foreground">Explore by category</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-5">
          {CATEGORIES.map((category) => (
            <Link
              key={category}
              href={`/experiences?category=${category}`}
              className="group rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-accent"
            >
              <p className="font-display text-lg text-foreground group-hover:text-accent">
                {category}
              </p>
              <p className="mt-1 text-xs text-muted">{CATEGORY_COPY[category]}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-2xl text-foreground">Top-rated experiences</h2>
          <Link href="/experiences" className="text-sm font-medium text-accent hover:underline">
            View all
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((experience) => (
            <ExperienceCard key={experience.id} experience={experience} />
          ))}
        </div>
      </section>
    </div>
  );
}
