"use client";

import { RegenerateMode } from "@/lib/planner/contracts/enums";

interface RegenerateControlsProps {
  planId: string;
  onRegenerate: (mode: RegenerateMode) => Promise<void>;
  isLoading: boolean;
}

const REGENERATE_MODES: {
  mode: RegenerateMode;
  label: string;
  description: string;
}[] = [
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

const CARD_SHADOW =
  "rgba(0,0,0,0.02) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 6px, rgba(0,0,0,0.1) 0px 4px 8px";

export function RegenerateControls({
  planId,
  onRegenerate,
  isLoading,
}: RegenerateControlsProps) {
  return (
    <div
      className="bg-white p-6"
      style={{ borderRadius: 20, boxShadow: CARD_SHADOW }}
    >
      <h3
        style={{
          fontSize: 20,
          fontWeight: 600,
          color: "#222222",
          letterSpacing: "-0.18px",
          lineHeight: "1.20",
          marginBottom: 8,
        }}
      >
        Adjust Your Plan
      </h3>
      <p
        className="mb-4"
        style={{ fontSize: 14, fontWeight: 400, color: "#6a6a6a" }}
      >
        Try different approaches or generate a completely new plan.
      </p>

      <div className="grid grid-cols-2 gap-3">
        {REGENERATE_MODES.map((option) => (
          <button
            key={option.mode}
            onClick={() => onRegenerate(option.mode)}
            disabled={isLoading || !planId}
            className="px-4 py-2 text-left transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              backgroundColor: "#222222",
              borderRadius: 8,
            }}
          >
            <span
              className="block"
              style={{ fontSize: 14, fontWeight: 500, color: "#ffffff" }}
            >
              {option.label}
            </span>
            <span
              className="block"
              style={{
                fontSize: 12,
                fontWeight: 400,
                color: "rgba(255,255,255,0.7)",
              }}
            >
              {option.description}
            </span>
          </button>
        ))}
      </div>

      {isLoading && (
        <div
          className="mt-4 text-center"
          style={{ fontSize: 14, color: "#6a6a6a" }}
        >
          Regenerating your plan...
        </div>
      )}
    </div>
  );
}
