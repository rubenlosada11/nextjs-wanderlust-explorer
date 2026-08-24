const PROMO_LINES = [
  "Save 15% if you pretend you knew about this trip yesterday.",
  "Book today and unlock a mystery discount we haven't calculated yet.",
  "Early birds save 10%. Late birds get a firm handshake.",
  "Free cancellation, because commitment is hard for all of us.",
  "Two travelers, one price, zero explanations needed.",
];

export default function DetailPromoBanner({ seed }: { seed: number }) {
  const line = PROMO_LINES[seed % PROMO_LINES.length];

  return (
    <div className="mt-4 rounded-2xl border border-accent/30 bg-accent/10 p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-accent">
        Limited-Time Offer
      </p>
      <p className="mt-1 text-sm text-foreground">{line}</p>
      <p className="mt-2 text-xs text-muted">Terms apply, mostly to us.</p>
    </div>
  );
}
