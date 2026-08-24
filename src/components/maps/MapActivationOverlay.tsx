"use client";

export default function MapActivationOverlay({ onActivate }: { onActivate: () => void }) {
  return (
    <button
      type="button"
      onClick={onActivate}
      aria-label="Click to enable map scrolling and dragging"
      className="absolute inset-0 z-[1200] flex cursor-pointer items-center justify-center rounded-2xl bg-black/10 backdrop-blur-[1px] transition-colors hover:bg-black/15"
    >
      <span className="rounded-full bg-white/95 px-4 py-2 text-sm font-medium text-foreground shadow-md">
        Click to explore the map
      </span>
    </button>
  );
}
