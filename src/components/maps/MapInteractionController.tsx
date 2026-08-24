"use client";

import { useEffect } from "react";
import { useMap } from "react-leaflet";
import type { Handler } from "leaflet";

export default function MapInteractionController({ active }: { active: boolean }) {
  const map = useMap();

  useEffect(() => {
    const handlers: (Handler | undefined)[] = [
      map.dragging,
      map.scrollWheelZoom,
      map.doubleClickZoom,
      map.touchZoom,
      map.boxZoom,
      map.keyboard,
    ];

    handlers.forEach((handler) => {
      if (!handler) return;
      if (active) handler.enable();
      else handler.disable();
    });
  }, [active, map]);

  return null;
}
