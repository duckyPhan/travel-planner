"use client";

import type { CostBreakdown } from "@/lib/planner/contracts/schemas";
import { ConfidenceBadge } from "./confidence-badge";

function formatVnd(amount: number): string {
  return amount.toLocaleString(undefined, { style: "decimal", maximumFractionDigits: 0 });
}

interface CostSummarySectionProps {
  costBreakdown: CostBreakdown;
}

export function CostSummarySection({ costBreakdown }: CostSummarySectionProps) {
  const isVietnamese =
    typeof navigator !== "undefined" && navigator.language.startsWith("vi");

  const categories = [
    {
      key: "accommodation" as const,
      label: { en: "Accommodation", vi: "Chỗ ở" },
    },
    {
      key: "food" as const,
      label: { en: "Food & Drink", vi: "Ăn uống" },
    },
    {
      key: "activities" as const,
      label: { en: "Activities", vi: "Hoạt động" },
    },
    {
      key: "local_transport" as const,
      label: { en: "Local Transport", vi: "Di chuyển nội địa" },
    },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <h3 className="text-lg font-bold text-gray-900 mb-4">
        {isVietnamese ? "Tóm tắt chi phí chuyến đi" : "Trip Cost Summary"}
      </h3>

      {/* Category breakdown */}
      <div className="space-y-2 mb-4">
        {categories.map((cat) => {
          const range = costBreakdown.by_category[cat.key];
          return (
            <div key={cat.key} className="flex items-center justify-between">
              <span className="text-sm text-gray-600">
                {isVietnamese ? cat.label.vi : cat.label.en}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-900">
                  {formatVnd(range.min_vnd)}–{formatVnd(range.max_vnd)} VND
                </span>
                <ConfidenceBadge variant={range.confidence} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Grand total separator */}
      <div className="border-t border-gray-200 pt-3 flex items-center justify-between">
        <span className="text-lg font-bold text-gray-700">
          {isVietnamese ? "Tổng cộng" : "Grand Total"}
        </span>
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold text-gray-900">
            {formatVnd(costBreakdown.grand_total.min_vnd)}–{formatVnd(costBreakdown.grand_total.max_vnd)} VND
          </span>
          <ConfidenceBadge variant={costBreakdown.grand_total.confidence} />
        </div>
      </div>
    </div>
  );
}
