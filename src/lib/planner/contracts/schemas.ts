import { z } from "zod";

import { BudgetTier, RegenerateMode, TripStyle } from "./enums";
import {
  NON_VIETNAM_DESTINATION_MESSAGE,
  isVietnamDestinationId,
} from "./destinations";
import { feasibilityWarningSchema } from "../../policy/types";
import { costBreakdownSchema, costRangeSchema } from "../cost/types";

export const PLANNER_SCHEMA_VERSION = "1.0.0";

export const tripStyleSchema = z.nativeEnum(TripStyle);
export const budgetTierSchema = z.nativeEnum(BudgetTier);
export const regenerateModeSchema = z.nativeEnum(RegenerateMode);

export const destinationIdSchema = z
  .string()
  .min(1)
  .refine(isVietnamDestinationId, NON_VIETNAM_DESTINATION_MESSAGE);

const isoDateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

const bilingualTextSchema = z
  .object({
    vi: z.string().min(1),
    en: z.string().min(1),
  })
  .strict();

const itineraryItemSchema = z
  .object({
    name: bilingualTextSchema,
    fit_reason: bilingualTextSchema,
    rough_time_signal: bilingualTextSchema,
    rough_cost_signal: bilingualTextSchema,
    cost_range: costRangeSchema.optional(),
    coordinates: z
      .object({
        lat: z.number(),
        lng: z.number(),
      })
      .strict()
      .optional(),
  })
  .strict();

const dayBlockSchema = z
  .object({
    morning: z.array(itineraryItemSchema),
    afternoon: z.array(itineraryItemSchema),
    evening: z.array(itineraryItemSchema),
  })
  .strict();

const planDaySchema = z
  .object({
    day_number: z.number().int().positive(),
    title: bilingualTextSchema,
    blocks: dayBlockSchema,
  })
  .strict();

export const estimateNoticeSchema = z
  .object({
    vi: z.string().min(1),
    en: z.string().min(1),
    v2_market_accuracy_note: z.string().min(1),
  })
  .strict();

export const planRequestSchema = z
  .object({
    schema_version: z.string().default(PLANNER_SCHEMA_VERSION),
    destination_id: destinationIdSchema,
    start_date: isoDateSchema,
    end_date: isoDateSchema,
    trip_style: tripStyleSchema,
    budget_tier: budgetTierSchema.optional(),
    start_city: z.string().trim().min(1).optional(),
  })
  .strict();

export const planResponseSchema = z
  .object({
    schema_version: z.string().default(PLANNER_SCHEMA_VERSION),
    plan: z
      .object({
        plan_id: z.string().min(1),
        destination_id: destinationIdSchema,
        start_date: isoDateSchema,
        end_date: isoDateSchema,
        trip_style: tripStyleSchema,
        budget_tier: budgetTierSchema.optional(),
        start_city: z.string().optional(),
        why_best: z.array(bilingualTextSchema).min(3).max(5),
        assumptions: z.array(bilingualTextSchema),
        days: z.array(planDaySchema).min(1),
        estimate_notice: estimateNoticeSchema,
        feasibility_warnings: z
          .array(feasibilityWarningSchema)
          .default([]),
        cost_breakdown: costBreakdownSchema.optional().nullable(),
      })
      .strict(),
    slug: z.string().optional(),
  })
  .strict();

export const regenerateRequestSchema = z
  .object({
    schema_version: z.string().default(PLANNER_SCHEMA_VERSION),
    plan_id: z.string().min(1),
    mode: regenerateModeSchema,
  })
  .strict();

export const regenerateResponseSchema = planResponseSchema;

export type PlanRequest = z.infer<typeof planRequestSchema>;
export type PlanResponse = z.infer<typeof planResponseSchema>;
export type RegenerateRequest = z.infer<typeof regenerateRequestSchema>;
export type RegenerateResponse = z.infer<typeof regenerateResponseSchema>;

// Re-export nested types for UI components
export type BilingualText = z.infer<typeof bilingualTextSchema>;
export type ItineraryItem = z.infer<typeof itineraryItemSchema>;
export type DayBlock = z.infer<typeof dayBlockSchema>;
export type PlanDay = z.infer<typeof planDaySchema>;
export type EstimateNotice = z.infer<typeof estimateNoticeSchema>;
export type { CostBreakdown, CostRange, ConfidenceLevel } from "../cost/types";
