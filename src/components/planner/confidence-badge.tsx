"use client";

type ConfidenceVariant = "high" | "medium" | "low";

const variantClasses: Record<ConfidenceVariant, string> = {
  high: "bg-green-100 text-green-800 border border-green-200",
  medium: "bg-amber-100 text-amber-800 border border-amber-200",
  low: "bg-red-100 text-red-800 border border-red-200",
};

const labels: Record<ConfidenceVariant, { en: string; vi: string }> = {
  high: { en: "Est. reliable", vi: "Ước tính tin cậy" },
  medium: { en: "Est. approximate", vi: "Ước tính gần đúng" },
  low: { en: "Est. uncertain", vi: "Ước tính chưa chắc" },
};

interface ConfidenceBadgeProps {
  variant: ConfidenceVariant;
}

export function ConfidenceBadge({ variant }: ConfidenceBadgeProps) {
  const isVietnamese =
    typeof navigator !== "undefined" && navigator.language.startsWith("vi");
  return (
    <span
      className={`inline-flex items-center px-1.5 py-0.5 rounded text-xs font-normal ${variantClasses[variant]}`}
    >
      {isVietnamese ? labels[variant].vi : labels[variant].en}
    </span>
  );
}
