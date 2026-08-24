import Image from "next/image";
import Link from "next/link";
import { EXPERIENCES } from "@/data/experiences";
import { splitTitle } from "@/lib/splitTitle";
import type { Experience } from "@/types/experience";

export default function DetailRelatedExperiences({ current }: { current: Experience }) {
  const related = EXPERIENCES.filter(
    (experience) => experience.category === current.category && experience.id !== current.id
  ).slice(0, 2);

  if (related.length === 0) return null;

  return (
    <div className="mt-4 rounded-2xl border border-border bg-surface p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">
        You Might Also Like
      </p>
      <div className="mt-2 flex flex-col gap-2">
        {related.map((experience) => {
          const { main } = splitTitle(experience.title);
          return (
            <Link
              key={experience.id}
              href={`/experiences/${experience.id}`}
              className="flex items-center gap-3 rounded-xl p-1 transition-colors hover:bg-black/[.03]"
            >
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg">
                <Image src={experience.imageUrl} alt={main} fill sizes="56px" className="object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">{main}</p>
                <p className="text-xs text-muted">{experience.destination}</p>
              </div>
              <span className="shrink-0 text-sm font-semibold text-foreground">
                ${experience.price}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
