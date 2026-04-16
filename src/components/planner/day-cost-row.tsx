"use client";

import type { CostRange } from "@/lib/planner/contracts/schemas";
import { ConfidenceBadge } from "./confidence-badge";

function formatVnd(amount: number): string {
  return amount.toLocaleString(undefined, { style: "decimal", maximumFractionDigits: 0 });
}

interface DayCostRowProps {
  dayCost: CostRange;
}

export function DayCostRow({ dayCost }: DayCostRowProps) {
  const isVietnamese =
    typeof navigator !== "undefined" && navigator.language.startsWith("vi");
  return (
    <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
      <span className="text-xs font-normal text-gray-500 uppercase tracking-wide">
        {isVietnamese ? "Tổng ngày" : "Day total"}
      </span>
      <div className="flex items-center gap-2">
        <span className="text-sm font-bold text-gray-900">
          {formatVnd(dayCost.min_vnd)}–{formatVnd(dayCost.max_vnd)} VND
        </span>
        <ConfidenceBadge variant={dayCost.confidence} />
      </div>
    </div>
  );
}
