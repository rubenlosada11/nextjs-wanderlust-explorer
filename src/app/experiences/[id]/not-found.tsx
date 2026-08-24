import Link from "next/link";

export default function ExperienceNotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-6 py-24 text-center">
      <p className="font-display text-3xl text-foreground">Experience not found</p>
      <p className="text-muted">
        This experience may have been removed or the link is incorrect. Head back to explore
        everything else Wanderlust Explorer has to offer.
      </p>
      <Link
        href="/experiences"
        className="mt-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
      >
        Back to Experiences
      </Link>
    </div>
  );
}
