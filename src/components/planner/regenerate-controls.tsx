"use client";

import { RegenerateMode } from "@/lib/planner/contracts/enums";

interface RegenerateControlsProps {
  planId: string;
  onRegenerate: (mode: RegenerateMode) => Promise<void>;
  isLoading: boolean;
}

const REGENERATE_MODES: { mode: RegenerateMode; label: string; description: string }[] = [
  {
    mode: RegenerateMode.MoreBudget,
    label: "More Budget",
    description: "Try higher-end options",
  },
  {
    mode: RegenerateMode.LessBudget,
    label: "Less Budget",
    description: "Try more affordable options",
  },
  {
    mode: RegenerateMode.MoreRelax,
    label: "More Relax",
    description: "Fewer activities, more free time",
  },
  {
    mode: RegenerateMode.MoreActivities,
    label: "More Activities",
    description: "Packed itinerary with more to see",
  },
  {
    mode: RegenerateMode.FullRegenerate,
    label: "Full Regenerate",
    description: "Generate a completely new plan",
  },
];

export function RegenerateControls({
  planId,
  onRegenerate,
  isLoading,
}: RegenerateControlsProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold mb-4">Adjust Your Plan</h3>
      <p className="text-sm text-gray-600 mb-4">
        Try different approaches or generate a completely new plan.
      </p>

      <div className="grid grid-cols-2 gap-3">
        {REGENERATE_MODES.map((option) => (
          <button
            key={option.mode}
            onClick={() => onRegenerate(option.mode)}
            disabled={isLoading || !planId}
            className="px-4 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50 disabled:bg-gray-100 disabled:cursor-not-allowed transition-colors text-left"
          >
            <span className="font-medium text-gray-900">{option.label}</span>
            <span className="block text-xs text-gray-500">{option.description}</span>
          </button>
        ))}
      </div>

      {isLoading && (
        <div className="mt-4 text-center text-sm text-gray-500">
          Regenerating your plan...
        </div>
      )}
    </div>
  );
}