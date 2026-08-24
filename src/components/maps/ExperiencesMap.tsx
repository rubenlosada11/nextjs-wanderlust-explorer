"use client";

import "leaflet/dist/leaflet.css";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import Link from "next/link";
import { createPinIcon } from "@/components/maps/pinIcon";
import { useMapActivation } from "@/components/maps/useMapActivation";
import MapActivationOverlay from "@/components/maps/MapActivationOverlay";
import MapInteractionController from "@/components/maps/MapInteractionController";
import { DESTINATION_COORDINATES } from "@/data/destinationCoordinates";
import { CATEGORIES } from "@/data/experiences";
import type { Experience } from "@/types/experience";
import EmptyState from "@/components/EmptyState";

const pinIcon = createPinIcon();

function jitteredPosition(lat: number, lng: number, category: Experience["category"]): [number, number] {
  const index = CATEGORIES.indexOf(category);
  const angle = (index / CATEGORIES.length) * 2 * Math.PI;
  const radius = 0.045;
  return [lat + Math.sin(angle) * radius, lng + Math.cos(angle) * radius];
}

interface MapPoint {
  experience: Experience;
  lat: number;
  lng: number;
}

export default function ExperiencesMap({ experiences }: { experiences: Experience[] }) {
  const { active, activate, deactivate } = useMapActivation();

  const points: MapPoint[] = experiences.flatMap((experience) => {
    const coords = DESTINATION_COORDINATES[experience.destination];
    if (!coords) return [];
    const [lat, lng] = jitteredPosition(coords.lat, coords.lng, experience.category);
    return [{ experience, lat, lng }];
  });

  if (points.length === 0) {
    return (
      <EmptyState
        title="No pins to show"
        description="Nothing matches these filters yet, so the map is as empty as your search results."
      />
    );
  }

  return (
    <div className="relative" onMouseLeave={deactivate}>
      <MapContainer
        center={[20, 10]}
        zoom={2}
        minZoom={2}
        dragging={false}
        scrollWheelZoom={false}
        doubleClickZoom={false}
        touchZoom={false}
        boxZoom={false}
        keyboard={false}
        className="h-[520px] w-full rounded-2xl"
      >
        <MapInteractionController active={active} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {points.map(({ experience, lat, lng }) => (
          <Marker key={experience.id} position={[lat, lng]} icon={pinIcon}>
            <Popup>
              <div className="flex w-48 flex-col gap-1">
                <p className="text-sm font-semibold text-neutral-900">
                  {experience.title.split(" (")[0]}
                </p>
                <p className="text-xs text-neutral-500">{experience.destination}</p>
                <Link
                  href={`/experiences/${experience.id}`}
                  className="mt-1 text-xs font-medium text-[#c1502e] underline"
                >
                  View details →
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      {!active && <MapActivationOverlay onActivate={activate} />}
    </div>
  );
}
