"use client";

import type { PlanDay, ItineraryItem, CostRange } from "@/lib/planner/contracts/schemas";
import { DayCostRow } from "./day-cost-row";
import { ConfidenceBadge } from "./confidence-badge";

interface ItineraryDayCardProps {
  day: PlanDay;
  dayCost?: CostRange;
}

function formatVnd(amount: number): string {
  return amount.toLocaleString(undefined, { style: "decimal", maximumFractionDigits: 0 });
}

function ItineraryItemComponent({ item }: { item: ItineraryItem }) {
  const isVietnamese = typeof navigator !== "undefined" && navigator.language.startsWith("vi");

  return (
    <div className="py-2">
      <div className="font-medium text-gray-900">
        {isVietnamese ? item.name.vi : item.name.en}
      </div>
      <div className="text-sm text-gray-600">
        {isVietnamese ? item.fit_reason.vi : item.fit_reason.en}
      </div>
      <div className="text-xs text-gray-500 mt-1 flex gap-3">
        <span>
          {isVietnamese ? item.rough_time_signal.vi : item.rough_time_signal.en}
        </span>
        <span className="flex items-center gap-1">
          {isVietnamese ? item.rough_cost_signal.vi : item.rough_cost_signal.en}
          {item.cost_range && (
            <>
              {" · "}
              {formatVnd(item.cost_range.min_vnd)}–{formatVnd(item.cost_range.max_vnd)} VND
              <ConfidenceBadge variant={item.cost_range.confidence} />
            </>
          )}
        </span>
      </div>
    </div>
  );
}

export function ItineraryDayCard({ day, dayCost }: ItineraryDayCardProps) {
  const isVietnamese = typeof navigator !== "undefined" && navigator.language.startsWith("vi");

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <div className="border-b border-gray-200 pb-2 mb-3">
        <h3 className="text-lg font-semibold text-gray-900">
          {isVietnamese ? day.title.vi : day.title.en}
        </h3>
        <span className="text-sm text-gray-500">Day {day.day_number}</span>
      </div>

      {/* Morning */}
      <div className="mb-4">
        <h4 className="text-sm font-medium text-gray-700 uppercase tracking-wide mb-2">
          Morning
        </h4>
        <div className="space-y-1">
          {day.blocks.morning.map((item, idx) => (
            <ItineraryItemComponent key={`morning-${idx}`} item={item} />
          ))}
          {day.blocks.morning.length === 0 && (
            <p className="text-sm text-gray-400 italic">-</p>
          )}
        </div>
      </div>

      {/* Afternoon */}
      <div className="mb-4">
        <h4 className="text-sm font-medium text-gray-700 uppercase tracking-wide mb-2">
          Afternoon
        </h4>
        <div className="space-y-1">
          {day.blocks.afternoon.map((item, idx) => (
            <ItineraryItemComponent key={`afternoon-${idx}`} item={item} />
          ))}
          {day.blocks.afternoon.length === 0 && (
            <p className="text-sm text-gray-400 italic">-</p>
          )}
        </div>
      </div>

      {/* Evening */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 uppercase tracking-wide mb-2">
          Evening
        </h4>
        <div className="space-y-1">
          {day.blocks.evening.map((item, idx) => (
            <ItineraryItemComponent key={`evening-${idx}`} item={item} />
          ))}
          {day.blocks.evening.length === 0 && (
            <p className="text-sm text-gray-400 italic">-</p>
          )}
        </div>
      </div>

      {dayCost && <DayCostRow dayCost={dayCost} />}
    </div>
  );
}