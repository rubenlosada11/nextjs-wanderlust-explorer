"use client";

import "leaflet/dist/leaflet.css";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { createPinIcon } from "@/components/maps/pinIcon";
import { useMapActivation } from "@/components/maps/useMapActivation";
import MapActivationOverlay from "@/components/maps/MapActivationOverlay";
import MapInteractionController from "@/components/maps/MapInteractionController";

interface LocationMapProps {
  lat: number;
  lng: number;
  label: string;
}

const pinIcon = createPinIcon();

export default function LocationMap({ lat, lng, label }: LocationMapProps) {
  const { active, activate, deactivate } = useMapActivation();

  return (
    <div className="relative" onMouseLeave={deactivate}>
      <MapContainer
        center={[lat, lng]}
        zoom={11}
        dragging={false}
        scrollWheelZoom={false}
        doubleClickZoom={false}
        touchZoom={false}
        boxZoom={false}
        keyboard={false}
        className="h-64 w-full rounded-2xl"
      >
        <MapInteractionController active={active} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[lat, lng]} icon={pinIcon}>
          <Popup>{label}</Popup>
        </Marker>
      </MapContainer>
      {!active && <MapActivationOverlay onActivate={activate} />}
    </div>
  );
}
