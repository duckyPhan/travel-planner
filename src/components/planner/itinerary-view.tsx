"use client";

import type { PlanResponse } from "@/lib/planner/contracts/schemas";
import { ItineraryDayCard } from "./itinerary-day-card";
import { RegenerateControls } from "./regenerate-controls";
import { RegenerateMode } from "@/lib/planner/contracts/enums";

interface ItineraryViewProps {
  response: PlanResponse;
  onRegenerate: (mode: RegenerateMode) => Promise<void>;
  isRegenerating: boolean;
}

export function ItineraryView({ response, onRegenerate, isRegenerating }: ItineraryViewProps) {
  const { plan } = response;
  const isVietnamese = typeof navigator !== "undefined" && navigator.language.startsWith("vi");

  return (
    <div className="space-y-6">
      {/* Why This Is Best */}
      <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
        <h3 className="text-lg font-semibold text-blue-900 mb-3">
          Why This Is The Best Plan
        </h3>
        <ul className="space-y-2">
          {plan.why_best.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-blue-600 mt-1">✓</span>
              <span className="text-blue-800">
                {isVietnamese ? item.vi : item.en}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Assumptions */}
      {plan.assumptions.length > 0 && (
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <h4 className="text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
            Assumptions
          </h4>
          <ul className="space-y-1">
            {plan.assumptions.map((item, idx) => (
              <li key={idx} className="text-sm text-gray-600">
                • {isVietnamese ? item.vi : item.en}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Itinerary Days */}
      <div>
        <h3 className="text-xl font-semibold mb-4">Your Itinerary</h3>
        <div className="space-y-4">
          {plan.days.map((day) => (
            <ItineraryDayCard key={day.day_number} day={day} />
          ))}
        </div>
      </div>

      {/* Estimate Notice */}
      <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
        <p className="text-sm text-amber-800">
          {isVietnamese ? plan.estimate_notice.vi : plan.estimate_notice.en}
        </p>
        <p className="text-xs text-amber-700 mt-2">
          {plan.estimate_notice.v2_market_accuracy_note}
        </p>
      </div>

      {/* Regenerate Controls */}
      <RegenerateControls
        planId={plan.plan_id}
        onRegenerate={onRegenerate}
        isLoading={isRegenerating}
      />
    </div>
  );
}