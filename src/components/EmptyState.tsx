interface EmptyStateProps {
  title?: string;
  description?: string;
  onReset?: () => void;
  resetLabel?: string;
}

export default function EmptyState({
  title = "No results found",
  description = "Try adjusting your search or filters — nothing matches that combination yet.",
  onReset,
  resetLabel = "Clear filters",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-surface px-6 py-16 text-center">
      <p className="font-display text-xl text-foreground">{title}</p>
      <p className="max-w-sm text-sm text-muted">{description}</p>
      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="mt-2 rounded-full bg-accent px-5 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
        >
          {resetLabel}
        </button>
      )}
    </div>
  );
}
