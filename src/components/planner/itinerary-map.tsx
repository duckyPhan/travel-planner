"use client";

import { useEffect, useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { createNumberedIcon } from "./map-pin";

export interface MapItem {
  name: string;
  coordinates?: { lat: number; lng: number };
  index: number;
}

interface ItineraryMapProps {
  items: MapItem[];
  activeItemIndex?: number;
  onPinClick?: (itemIndex: number) => void;
}

function MapController({
  items,
  activeItemIndex,
}: {
  items: MapItem[];
  activeItemIndex?: number;
}) {
  const map = useMap();

  useEffect(() => {
    if (activeItemIndex != null) {
      const item = items.find((i) => i.index === activeItemIndex);
      if (item?.coordinates) {
        map.flyTo([item.coordinates.lat, item.coordinates.lng], 14, {
          duration: 0.8,
        });
      }
    }
  }, [activeItemIndex, items, map]);

  // Fit bounds on items change
  useEffect(() => {
    const coords = items
      .filter((i) => i.coordinates)
      .map((i) => [i.coordinates!.lat, i.coordinates!.lng] as [number, number]);
    if (coords.length > 0) {
      map.fitBounds(coords, { padding: [40, 40], maxZoom: 14 });
    }
  }, [items, map]);

  return null;
}

export function ItineraryMap({
  items,
  activeItemIndex,
  onPinClick,
}: ItineraryMapProps) {
  const isVietnamese =
    typeof navigator !== "undefined" && navigator.language.startsWith("vi");

  const itemsWithCoords = useMemo(
    () => items.filter((i) => i.coordinates),
    [items]
  );

  if (itemsWithCoords.length === 0) {
    return (
      <div
        className="flex items-center justify-center h-full"
        style={{
          backgroundColor: "#f2f2f2",
          borderRadius: 20,
          color: "#6a6a6a",
          fontSize: 14,
          fontWeight: 400,
        }}
      >
        {isVietnamese
          ? "Khong co du lieu vi tri cho diem den nay"
          : "Location data unavailable for this destination"}
      </div>
    );
  }

  const center: [number, number] = [
    itemsWithCoords[0].coordinates!.lat,
    itemsWithCoords[0].coordinates!.lng,
  ];

  return (
    <div
      className="h-full w-full overflow-hidden"
      style={{
        borderRadius: 20,
        boxShadow:
          "rgba(0,0,0,0.02) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 6px, rgba(0,0,0,0.1) 0px 4px 8px",
      }}
    >
      <MapContainer
        center={center}
        zoom={13}
        className="h-full w-full"
        scrollWheelZoom={true}
        style={{ borderRadius: 20 }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapController items={itemsWithCoords} activeItemIndex={activeItemIndex} />
        {itemsWithCoords.map((item, displayIdx) => (
          <Marker
            key={item.index}
            position={[item.coordinates!.lat, item.coordinates!.lng]}
            icon={createNumberedIcon(
              displayIdx + 1,
              item.index === activeItemIndex
            )}
            eventHandlers={{
              click: () => onPinClick?.(item.index),
            }}
          >
            <Popup>
              <span style={{ fontSize: 14, fontWeight: 500, color: "#222222" }}>
                {item.name}
              </span>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default ItineraryMap;
