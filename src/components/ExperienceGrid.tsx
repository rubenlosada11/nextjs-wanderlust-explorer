import ExperienceCard from "@/components/ExperienceCard";
import EmptyState from "@/components/EmptyState";
import type { Experience } from "@/types/experience";

interface ExperienceGridProps {
  experiences: Experience[];
  onReset?: () => void;
}

export default function ExperienceGrid({ experiences, onReset }: ExperienceGridProps) {
  if (experiences.length === 0) {
    return <EmptyState onReset={onReset} />;
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {experiences.map((experience) => (
        <ExperienceCard key={experience.id} experience={experience} />
      ))}
    </div>
  );
}
