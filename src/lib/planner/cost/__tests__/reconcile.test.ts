import { describe, it, expect } from "vitest";

import { BudgetTier } from "../../contracts/enums";
import { reconcileRange, reconcileCostEstimates } from "../reconcile";
import type { CostEstimateTables } from "../types";
import type { RawAiCostEstimate } from "../reconcile";

describe("reconcileRange", () => {
  it("returns high confidence when delta <= 20%", () => {
    const result = reconcileRange(
      { min_vnd: 400_000, max_vnd: 600_000 },
      { min_vnd: 440_000, max_vnd: 660_000 },
    );
    expect(result.confidence).toBe("high");
    expect(result.min_vnd).toBeGreaterThanOrEqual(0);
    expect(result.max_vnd).toBeGreaterThan(result.min_vnd);
  });

  it("returns medium confidence when delta is 20-50%", () => {
    const result = reconcileRange(
      { min_vnd: 200_000, max_vnd: 400_000 },
      { min_vnd: 400_000, max_vnd: 600_000 },
    );
    expect(result.confidence).toBe("medium");
  });

  it("returns low confidence when delta > 50%", () => {
    const result = reconcileRange(
      { min_vnd: 100_000, max_vnd: 200_000 },
      { min_vnd: 800_000, max_vnd: 1_000_000 },
    );
    expect(result.confidence).toBe("low");
  });

  it("handles zero midpoints without division by zero", () => {
    const result = reconcileRange(
      { min_vnd: 0, max_vnd: 0 },
      { min_vnd: 0, max_vnd: 0 },
    );
    expect(result.confidence).toBe("high");
    expect(result.delta_pct).toBe(0);
  });

  it("computes blended midpoint as average of curated and ai midpoints", () => {
    const result = reconcileRange(
      { min_vnd: 100_000, max_vnd: 200_000 }, // mid 150k
      { min_vnd: 100_000, max_vnd: 200_000 }, // mid 150k
    );
    // delta 0 => confidence high, blended midpoint 150k, half-spread 30k
    expect(result.min_vnd).toBe(120_000);
    expect(result.max_vnd).toBe(180_000);
    expect(result.delta_pct).toBe(0);
  });
});

describe("reconcileCostEstimates", () => {
  const curatedTables: CostEstimateTables = {
    accommodation: {
      economy: { min_vnd: 150_000, max_vnd: 400_000 },
      standard: { min_vnd: 400_000, max_vnd: 900_000 },
      comfort: { min_vnd: 900_000, max_vnd: 2_500_000 },
    },
    food_per_day: {
      economy: { min_vnd: 100_000, max_vnd: 200_000 },
      standard: { min_vnd: 200_000, max_vnd: 400_000 },
      comfort: { min_vnd: 400_000, max_vnd: 800_000 },
    },
    activities_per_day: {
      economy: { min_vnd: 50_000, max_vnd: 150_000 },
      standard: { min_vnd: 100_000, max_vnd: 300_000 },
      comfort: { min_vnd: 200_000, max_vnd: 600_000 },
    },
    local_transport_per_day: {
      economy: { min_vnd: 50_000, max_vnd: 150_000 },
      standard: { min_vnd: 100_000, max_vnd: 300_000 },
      comfort: { min_vnd: 200_000, max_vnd: 500_000 },
    },
  };

  const aiEstimate: RawAiCostEstimate = {
    accommodation: { min_vnd: 420_000, max_vnd: 950_000 },
    food_per_day: { min_vnd: 220_000, max_vnd: 420_000 },
    activities_per_day: { min_vnd: 110_000, max_vnd: 320_000 },
    local_transport_per_day: { min_vnd: 110_000, max_vnd: 320_000 },
  };

  it("returns per_day array with length matching tripDays", () => {
    const result = reconcileCostEstimates(
      curatedTables,
      aiEstimate,
      BudgetTier.Standard,
      3,
    );
    expect(result.per_day).toHaveLength(3);
    expect(result.per_day[0].day_number).toBe(1);
    expect(result.per_day[2].day_number).toBe(3);
  });

  it("includes cost_assumptions array", () => {
    const result = reconcileCostEstimates(
      curatedTables,
      aiEstimate,
      BudgetTier.Standard,
      2,
    );
    expect(result.cost_assumptions.length).toBeGreaterThan(0);
    expect(result.cost_assumptions.some((a) => a.includes("2"))).toBe(true);
  });

  it("grand_total confidence is low when any category confidence is low", () => {
    const lowAiEstimate: RawAiCostEstimate = {
      ...aiEstimate,
      accommodation: { min_vnd: 2_000_000, max_vnd: 4_000_000 },
    };
    const result = reconcileCostEstimates(
      curatedTables,
      lowAiEstimate,
      BudgetTier.Economy,
      2,
    );
    expect(result.by_category.accommodation.confidence).toBe("low");
    expect(result.grand_total.confidence).toBe("low");
  });

  it("by_category contains all four required categories with strict confidence level", () => {
    const result = reconcileCostEstimates(
      curatedTables,
      aiEstimate,
      BudgetTier.Standard,
      3,
    );
    const categories = [
      "accommodation",
      "food",
      "activities",
      "local_transport",
    ] as const;
    for (const cat of categories) {
      expect(result.by_category[cat]).toBeDefined();
      expect(["high", "medium", "low"]).toContain(
        result.by_category[cat].confidence,
      );
    }
  });

  it("grand_total covers accommodation once + (food + activities + transport) per day", () => {
    const result = reconcileCostEstimates(
      curatedTables,
      aiEstimate,
      BudgetTier.Standard,
      3,
    );
    const perDay = result.per_day[0].total;
    const acc = result.by_category.accommodation;
    expect(result.grand_total.min_vnd).toBe(perDay.min_vnd * 3 + acc.min_vnd);
    expect(result.grand_total.max_vnd).toBe(perDay.max_vnd * 3 + acc.max_vnd);
  });
});
