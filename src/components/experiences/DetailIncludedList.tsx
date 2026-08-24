import type { Category } from "@/types/experience";

const INCLUDED_BY_CATEGORY: Record<Category, string[]> = {
  Adventure: [
    "Certified guide (probably)",
    "Safety gear, mostly functional",
    "Bragging rights",
    "Post-trip nap not included",
  ],
  Culture: [
    "Local guide with strong opinions",
    "One (1) verified fact",
    "Gift shop temptation",
    "Historical accuracy: negotiable",
  ],
  Food: [
    "All the food you can regret",
    "Napkins, generously provided",
    "Recipe: still a secret",
    "Stretchy pants recommended",
  ],
  Wellness: [
    "Guided breathing",
    "Temporary inner peace",
    "Enforced phone silence",
    "Crystals: decorative only",
  ],
  Nature: [
    "Expert guide",
    "Bug spray recommended",
    "Views: guaranteed",
    "Wi-Fi: absolutely not",
  ],
};

export default function DetailIncludedList({ category }: { category: Category }) {
  const items = INCLUDED_BY_CATEGORY[category];

  return (
    <div className="mt-4 rounded-2xl border border-border bg-surface p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">
        What&apos;s Included
      </p>
      <ul className="mt-2 space-y-1.5">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm text-foreground">
            <span className="mt-0.5 text-accent" aria-hidden="true">
              ✓
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
