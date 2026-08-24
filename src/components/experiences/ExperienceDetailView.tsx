"use client";

import Image from "next/image";
import Link from "next/link";
import FavoriteButton from "@/components/FavoriteButton";
import type { Experience } from "@/types/experience";

export default function ExperienceDetailView({ experience }: { experience: Experience }) {
  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <Link href="/experiences" className="text-sm font-medium text-muted hover:text-accent">
        ← Back to Experiences
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[3fr_2fr]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
          <Image
            src={experience.imageUrl}
            alt={experience.title}
            fill
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-cover"
            priority
          />
        </div>

        <div className="flex flex-col gap-5">
          <span className="w-fit rounded-full bg-accent/10 px-3 py-1 text-xs font-medium uppercase tracking-wide text-accent">
            {experience.category}
          </span>
          <h1 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
            {experience.title}
          </h1>
          <p className="text-muted">{experience.destination}</p>

          <div className="flex items-center gap-6 border-y border-border py-4">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted">Rating</p>
              <p className="text-lg font-semibold text-foreground">★ {experience.rating.toFixed(1)}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-muted">Duration</p>
              <p className="text-lg font-semibold text-foreground">{experience.duration}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-muted">Price</p>
              <p className="text-lg font-semibold text-foreground">${experience.price}</p>
            </div>
          </div>

          <p className="leading-relaxed text-foreground/90">{experience.description}</p>

          <div className="flex items-center gap-3 pt-2">
            <FavoriteButton experienceId={experience.id} />
            <span className="text-sm text-muted">Save this experience to your favorites</span>
          </div>
        </div>
      </div>
    </div>
  );
}
