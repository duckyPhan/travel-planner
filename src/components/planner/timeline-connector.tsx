"use client";

interface TimelineConnectorProps {
  active?: boolean;
  isLast?: boolean;
}

export function TimelineConnector({ active = false, isLast = false }: TimelineConnectorProps) {
  return (
    <div className="flex flex-col items-center w-6 shrink-0">
      {/* Dot */}
      <div
        className="w-3 h-3 rounded-full shrink-0 transition-colors duration-300"
        style={{ backgroundColor: active ? "#ff385c" : "#222222" }}
      />
      {/* Line */}
      {!isLast && (
        <div className="w-[2px] flex-1 min-h-4" style={{ backgroundColor: "#c1c1c1" }} />
      )}
    </div>
  );
}
