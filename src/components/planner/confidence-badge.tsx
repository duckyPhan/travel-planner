"use client";

type ConfidenceLevel = "high" | "medium" | "low";

interface ConfidenceBadgeProps {
  level: ConfidenceLevel;
  label?: string;
}

const BADGE_STYLES: Record<
  ConfidenceLevel,
  { bg: string; text: string; border: string }
> = {
  high: { bg: "#e8f5e9", text: "#2e7d32", border: "#c8e6c9" },
  medium: { bg: "#fff8e1", text: "#f57f17", border: "#ffecb3" },
  low: { bg: "#fce4ec", text: "#c62828", border: "#f8bbd0" },
};

export function ConfidenceBadge({ level, label }: ConfidenceBadgeProps) {
  const style = BADGE_STYLES[level];

  return (
    <span
      className="inline-block px-2 py-0.5"
      style={{
        fontSize: 12,
        fontWeight: 600,
        lineHeight: "1.33",
        backgroundColor: style.bg,
        color: style.text,
        border: `1px solid ${style.border}`,
        borderRadius: 14,
      }}
    >
      {label ?? level}
    </span>
  );
}
