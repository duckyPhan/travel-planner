"use client";

interface DayPillBarProps {
  totalDays: number;
  activeDay: number;
  onDayClick: (day: number) => void;
}

export function DayPillBar({ totalDays, activeDay, onDayClick }: DayPillBarProps) {
  const isVietnamese =
    typeof navigator !== "undefined" && navigator.language.startsWith("vi");

  return (
    <div
      className="sticky top-[64px] z-40 flex items-center gap-2 overflow-x-auto px-2"
      style={{
        backgroundColor: "#f2f2f2",
        height: 48,
        WebkitOverflowScrolling: "touch",
      }}
    >
      {Array.from({ length: totalDays }, (_, i) => {
        const day = i + 1;
        const isActive = day === activeDay;

        return (
          <button
            key={day}
            onClick={() => onDayClick(day)}
            className="shrink-0 px-4 py-1.5 transition-shadow"
            style={{
              borderRadius: 20,
              fontSize: 16,
              fontWeight: isActive ? 600 : 500,
              color: isActive ? "#222222" : "#6a6a6a",
              background: "transparent",
              borderBottom: isActive ? "2px solid #ff385c" : "2px solid transparent",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow =
                "rgba(0,0,0,0.08) 0px 4px 12px";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
            }}
          >
            {isVietnamese ? `Ngay ${day}` : `Day ${day}`}
          </button>
        );
      })}
    </div>
  );
}
