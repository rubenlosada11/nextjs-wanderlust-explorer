import type { Review } from "@/types/experience";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="shrink-0 text-sm font-semibold text-foreground" aria-label={`${rating} out of 5 stars`}>
      {"★".repeat(rating)}
      <span className="text-border">{"★".repeat(5 - rating)}</span>
    </span>
  );
}

export default function ExperienceReviews({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) return null;

  const average = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;

  return (
    <div className="mt-10">
      <div className="flex items-baseline justify-between">
        <h2 className="font-display text-xl text-foreground">Traveler Reviews</h2>
        <p className="text-sm text-muted">
          {average.toFixed(1)} average · {reviews.length}{" "}
          {reviews.length === 1 ? "review" : "reviews"}, unedited
        </p>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {reviews.map((review) => (
          <article key={review.id} className="rounded-2xl border border-border bg-surface p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-semibold text-accent">
                {initials(review.author)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">{review.author}</p>
                <p className="text-xs text-muted">{review.date}</p>
              </div>
              <StarRating rating={review.rating} />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-foreground/90">{review.comment}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
