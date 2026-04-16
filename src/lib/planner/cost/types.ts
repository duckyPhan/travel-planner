import { z } from "zod";

export const confidenceLevelSchema = z.enum(["high", "medium", "low"]);
export type ConfidenceLevel = z.infer<typeof confidenceLevelSchema>;

export const costRangeSchema = z
  .object({
    min_vnd: z.number().int().nonnegative(),
    max_vnd: z.number().int().nonnegative(),
    confidence: confidenceLevelSchema,
  })
  .strict();
export type CostRange = z.infer<typeof costRangeSchema>;

export const costCategoryBreakdownSchema = z
  .object({
    accommodation: costRangeSchema,
    food: costRangeSchema,
    activities: costRangeSchema,
    local_transport: costRangeSchema,
  })
  .strict();
export type CostCategoryBreakdown = z.infer<typeof costCategoryBreakdownSchema>;

export const dayCostSchema = z
  .object({
    day_number: z.number().int().positive(),
    total: costRangeSchema,
  })
  .strict();
export type DayCost = z.infer<typeof dayCostSchema>;

export const costBreakdownSchema = z
  .object({
    per_day: z.array(dayCostSchema),
    by_category: costCategoryBreakdownSchema,
    grand_total: costRangeSchema,
    cost_assumptions: z.array(z.string()),
  })
  .strict();
export type CostBreakdown = z.infer<typeof costBreakdownSchema>;

// Per-tier cost range (used in curated tables — no confidence field)
export const tierCostRangeSchema = z
  .object({
    min_vnd: z.number().int().nonnegative(),
    max_vnd: z.number().int().nonnegative(),
  })
  .strict();
export type TierCostRange = z.infer<typeof tierCostRangeSchema>;

const tieredCategorySchema = z
  .object({
    economy: tierCostRangeSchema,
    standard: tierCostRangeSchema,
    comfort: tierCostRangeSchema,
  })
  .strict();

export const costEstimateTablesSchema = z
  .object({
    accommodation: tieredCategorySchema,
    food_per_day: tieredCategorySchema,
    activities_per_day: tieredCategorySchema,
    local_transport_per_day: tieredCategorySchema,
  })
  .strict();
export type CostEstimateTables = z.infer<typeof costEstimateTablesSchema>;
