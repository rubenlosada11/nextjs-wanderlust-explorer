import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EXPERIENCES } from "@/data/experiences";
import ExperienceDetailView from "@/components/experiences/ExperienceDetailView";

export async function generateMetadata(
  props: PageProps<"/experiences/[id]">
): Promise<Metadata> {
  const { id } = await props.params;
  const experience = EXPERIENCES.find((item) => item.id === id);

  return {
    title: experience ? `${experience.title} | Wanderlust Explorer` : "Experience not found",
  };
}

export default async function ExperienceDetailPage(props: PageProps<"/experiences/[id]">) {
  const { id } = await props.params;
  const experience = EXPERIENCES.find((item) => item.id === id);

  if (!experience) {
    notFound();
  }

  return <ExperienceDetailView experience={experience} />;
}
