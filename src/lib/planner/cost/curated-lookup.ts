import type { DestinationContext } from "../../retrieval/types";
import type { CostEstimateTables } from "./types";

/**
 * Returns the curated cost estimate tables for a destination context.
 * Returns null when the context is null or does not define cost tables.
 */
export function getCuratedEstimate(
  context: DestinationContext | null,
): CostEstimateTables | null {
  if (!context || !context.cost_estimate_tables) {
    return null;
  }
  return context.cost_estimate_tables;
}
