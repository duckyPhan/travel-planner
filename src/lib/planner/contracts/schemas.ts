import { z } from "zod";

import { BudgetTier, RegenerateMode, TripStyle } from "./enums";

export const PLANNER_SCHEMA_VERSION = "1.0.0";

export const tripStyleSchema = z.nativeEnum(TripStyle);
export const budgetTierSchema = z.nativeEnum(BudgetTier);
export const regenerateModeSchema = z.nativeEnum(RegenerateMode);

export const planRequestSchema = z.object({}).passthrough();
export const planResponseSchema = z.object({}).passthrough();
export const regenerateRequestSchema = z.object({}).passthrough();
export const regenerateResponseSchema = z.object({}).passthrough();

export type PlanRequest = z.infer<typeof planRequestSchema>;
export type PlanResponse = z.infer<typeof planResponseSchema>;
export type RegenerateRequest = z.infer<typeof regenerateRequestSchema>;
export type RegenerateResponse = z.infer<typeof regenerateResponseSchema>;
