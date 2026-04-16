import { BudgetTier } from "../contracts/enums";
import type {
  ConfidenceLevel,
  CostBreakdown,
  CostEstimateTables,
  CostRange,
  TierCostRange,
} from "./types";

export interface ReconciledCost extends CostRange {
  curated_midpoint: number;
  ai_midpoint: number;
  delta_pct: number;
}

export type RawAiCostEstimate = {
  accommodation: TierCostRange;
  food_per_day: TierCostRange;
  activities_per_day: TierCostRange;
  local_transport_per_day: TierCostRange;
};

/**
 * Reconciles a curated tier range with an AI-generated range by blending
 * midpoints and emitting a confidence level derived from the relative delta.
 * Confidence tiers:
 *   - delta <= 20%  -> "high"
 *   - delta <= 50%  -> "medium"
 *   - delta > 50%   -> "low"
 */
export function reconcileRange(
  curated: TierCostRange,
  ai: TierCostRange,
): ReconciledCost {
  const curatedMid = (curated.min_vnd + curated.max_vnd) / 2;
  const aiMid = (ai.min_vnd + ai.max_vnd) / 2;
  const larger = Math.max(curatedMid, aiMid);
  const deltaPct =
    larger === 0 ? 0 : Math.abs(curatedMid - aiMid) / larger;

  const blendedMid = (curatedMid + aiMid) / 2;
  const spreadMultiplier =
    deltaPct > 0.5 ? 1.4 : deltaPct > 0.2 ? 1.2 : 1.0;
  const halfSpread = blendedMid * 0.2 * spreadMultiplier;

  const confidence: ConfidenceLevel =
    deltaPct <= 0.2 ? "high" : deltaPct <= 0.5 ? "medium" : "low";

  return {
    min_vnd: Math.max(0, Math.round(blendedMid - halfSpread)),
    max_vnd: Math.round(blendedMid + halfSpread),
    confidence,
    curated_midpoint: curatedMid,
    ai_midpoint: aiMid,
    delta_pct: deltaPct,
  };
}

function lowestConfidence(levels: ConfidenceLevel[]): ConfidenceLevel {
  if (levels.includes("low")) return "low";
  if (levels.includes("medium")) return "medium";
  return "high";
}

function tierKey(bt: BudgetTier): "economy" | "standard" | "comfort" {
  if (bt === BudgetTier.Economy) return "economy";
  if (bt === BudgetTier.Comfort) return "comfort";
  return "standard";
}

/**
 * Produces a full CostBreakdown by reconciling curated and AI estimates
 * across all four cost categories and summing across tripDays.
 *
 * Per-day total covers food + activities + local_transport only.
 * Accommodation is added once to the grand total as a per-trip cost.
 */
export function reconcileCostEstimates(
  tables: CostEstimateTables,
  aiEstimate: RawAiCostEstimate,
  budgetTier: BudgetTier,
  tripDays: number,
): CostBreakdown {
  const tier = tierKey(budgetTier);

  const accommodation = reconcileRange(
    tables.accommodation[tier],
    aiEstimate.accommodation,
  );
  const food = reconcileRange(
    tables.food_per_day[tier],
    aiEstimate.food_per_day,
  );
  const activities = reconcileRange(
    tables.activities_per_day[tier],
    aiEstimate.activities_per_day,
  );
  const localTransport = reconcileRange(
    tables.local_transport_per_day[tier],
    aiEstimate.local_transport_per_day,
  );

  const perDayMin = food.min_vnd + activities.min_vnd + localTransport.min_vnd;
  const perDayMax = food.max_vnd + activities.max_vnd + localTransport.max_vnd;
  const perDayConfidence = lowestConfidence([
    food.confidence,
    activities.confidence,
    localTransport.confidence,
  ]);

  const per_day = Array.from({ length: tripDays }, (_, i) => ({
    day_number: i + 1,
    total: {
      min_vnd: perDayMin,
      max_vnd: perDayMax,
      confidence: perDayConfidence,
    },
  }));

  const grandTotalMin = perDayMin * tripDays + accommodation.min_vnd;
  const grandTotalMax = perDayMax * tripDays + accommodation.max_vnd;
  const grandTotalConfidence = lowestConfidence([
    accommodation.confidence,
    food.confidence,
    activities.confidence,
    localTransport.confidence,
  ]);

  return {
    per_day,
    by_category: {
      accommodation: {
        min_vnd: accommodation.min_vnd,
        max_vnd: accommodation.max_vnd,
        confidence: accommodation.confidence,
      },
      food: {
        min_vnd: food.min_vnd,
        max_vnd: food.max_vnd,
        confidence: food.confidence,
      },
      activities: {
        min_vnd: activities.min_vnd,
        max_vnd: activities.max_vnd,
        confidence: activities.confidence,
      },
      local_transport: {
        min_vnd: localTransport.min_vnd,
        max_vnd: localTransport.max_vnd,
        confidence: localTransport.confidence,
      },
    },
    grand_total: {
      min_vnd: grandTotalMin,
      max_vnd: grandTotalMax,
      confidence: grandTotalConfidence,
    },
    cost_assumptions: [
      "Directional estimates based on Vietnam domestic travel benchmarks.",
      `Accommodation cost covers ${tripDays} night(s).`,
      "Costs are per person unless otherwise noted.",
      "Prices are approximate and subject to seasonal variation.",
    ],
  };
}
