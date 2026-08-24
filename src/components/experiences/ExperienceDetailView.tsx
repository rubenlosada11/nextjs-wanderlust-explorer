"use client";

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import FavoriteButton from "@/components/FavoriteButton";
import DetailPromoBanner from "@/components/experiences/DetailPromoBanner";
import DetailIncludedList from "@/components/experiences/DetailIncludedList";
import DetailRelatedExperiences from "@/components/experiences/DetailRelatedExperiences";
import ExperienceReviews from "@/components/experiences/ExperienceReviews";
import { DESTINATION_COORDINATES } from "@/data/destinationCoordinates";
import { EXPERIENCES } from "@/data/experiences";
import { splitTitle } from "@/lib/splitTitle";
import type { Experience } from "@/types/experience";

const LocationMap = dynamic(() => import("@/components/maps/LocationMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-border bg-surface text-sm text-muted">
      Loading map…
    </div>
  ),
});

export default function ExperienceDetailView({ experience }: { experience: Experience }) {
  const { main: title, joke } = splitTitle(experience.title);
  const coordinates = DESTINATION_COORDINATES[experience.destination];
  const experienceIndex = EXPERIENCES.findIndex((item) => item.id === experience.id);
  const fillerVariant = experienceIndex % 3;

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <Link href="/experiences" className="text-sm font-medium text-muted hover:text-accent">
        ← Back to Experiences
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[3fr_2fr]">
        <div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image
              src={experience.imageUrl}
              alt={title}
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover"
              priority
            />
          </div>
          <p className="mt-2 text-xs italic text-muted">{experience.imageCaption}</p>

          {fillerVariant === 0 && <DetailPromoBanner seed={experienceIndex} />}
          {fillerVariant === 1 && <DetailIncludedList category={experience.category} />}
          {fillerVariant === 2 && <DetailRelatedExperiences current={experience} />}
        </div>

        <div className="flex flex-col gap-5">
          <span className="w-fit rounded-full bg-accent/10 px-3 py-1 text-xs font-medium uppercase tracking-wide text-accent">
            {experience.category}
          </span>
          <div>
            <h1 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
              {title}
            </h1>
            {joke && <p className="mt-1 text-sm italic text-muted">{joke}</p>}
          </div>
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

          <blockquote className="rounded-2xl border border-border bg-surface p-4 text-sm leading-relaxed text-foreground/90">
            {experience.reviewSnippet}
          </blockquote>

          <div className="flex items-center gap-3 pt-2">
            <FavoriteButton experienceId={experience.id} />
            <span className="text-sm text-muted">Save this experience to your favorites</span>
          </div>
        </div>
      </div>

      {coordinates && (
        <div className="mt-10">
          <h2 className="font-display text-xl text-foreground">Where this happens</h2>
          <p className="mt-1 text-sm text-muted">
            Approximate location — the guide&apos;s sense of direction may vary.
          </p>
          <div className="mt-4">
            <LocationMap lat={coordinates.lat} lng={coordinates.lng} label={experience.destination} />
          </div>
        </div>
      )}

      <ExperienceReviews reviews={experience.reviews} />
    </div>
  );
}
