import Image from "next/image";
import Link from "next/link";
import FavoriteButton from "@/components/FavoriteButton";
import { splitTitle } from "@/lib/splitTitle";
import type { Experience } from "@/types/experience";

export default function ExperienceCard({ experience }: { experience: Experience }) {
  const { main: title } = splitTitle(experience.title);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl bg-surface ring-1 ring-border transition-shadow hover:shadow-lg hover:shadow-black/5">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Link href={`/experiences/${experience.id}`} className="block h-full w-full">
          <Image
            src={experience.imageUrl}
            alt={title}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
        <FavoriteButton experienceId={experience.id} className="absolute right-3 top-3" />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-foreground">
          {experience.category}
        </span>
        <p className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-1.5 pt-5 text-[11px] italic text-white/90">
          {experience.imageCaption}
        </p>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <Link
          href={`/experiences/${experience.id}`}
          className="font-display text-lg leading-snug text-foreground transition-colors hover:text-accent"
        >
          {title}
        </Link>
        <p className="text-sm text-muted">{experience.destination}</p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground">
            <span aria-hidden="true">★</span> {experience.rating.toFixed(1)}
          </span>
          <span className="text-sm font-semibold text-foreground">${experience.price}</span>
        </div>
      </div>
    </article>
  );
}
