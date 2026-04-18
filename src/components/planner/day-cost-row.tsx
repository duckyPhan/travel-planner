"use client";

interface DayCostRowProps {
  label: string;
  value: string;
}

export function DayCostRow({ label, value }: DayCostRowProps) {
  return (
    <div className="flex items-center justify-between py-2">
      <span style={{ fontSize: 14, fontWeight: 400, color: "#6a6a6a" }}>
        {label}
      </span>
      <span style={{ fontSize: 14, fontWeight: 500, color: "#222222" }}>
        {value}
      </span>
    </div>
  );
}
