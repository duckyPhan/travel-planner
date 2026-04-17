"use client";

import L from "leaflet";

export function createNumberedIcon(num: number, active: boolean): L.DivIcon {
  const bg = active ? "#ff385c" : "#222222";

  return L.divIcon({
    html: `<div style="
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: ${bg};
      color: #ffffff;
      font-weight: 600;
      font-size: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      line-height: 1;
      box-shadow: rgba(0,0,0,0.08) 0px 4px 12px;
    ">${num}</div>`,
    className: "",
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
}

interface MapPinIconProps {
  num: number;
  active?: boolean;
}

export function MapPinIcon({ num, active = false }: MapPinIconProps) {
  const bg = active ? "#ff385c" : "#222222";

  return (
    <div
      className="flex items-center justify-center rounded-full"
      style={{
        width: 32,
        height: 32,
        backgroundColor: bg,
        color: "#ffffff",
        fontWeight: 600,
        fontSize: 14,
      }}
    >
      {num}
    </div>
  );
}
