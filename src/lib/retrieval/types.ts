import { z } from "zod";

import { costEstimateTablesSchema } from "../planner/cost/types";

export const bilingualLabelSchema = z
  .object({
    vi: z.string().min(1),
    en: z.string().min(1),
  })
  .strict();

export const poiSchema = z
  .object({
    id: z.string().min(1),
    name: bilingualLabelSchema,
    area: bilingualLabelSchema,
    category: z.enum([
      "temple",
      "museum",
      "nature",
      "market",
      "beach",
      "viewpoint",
      "park",
      "landmark",
      "food_street",
      "night_market",
    ]),
    fit_reason: bilingualLabelSchema,
    rough_time_signal: bilingualLabelSchema,
    rough_cost_signal: bilingualLabelSchema,
    best_for: z.array(z.enum(["morning", "afternoon", "evening"])),
    weather_sensitive: z.boolean(),
    coordinates: z
      .object({
        lat: z.number(),
        lng: z.number(),
      })
      .strict()
      .optional(),
  })
  .strict();

export const restaurantSchema = z
  .object({
    id: z.string().min(1),
    name: bilingualLabelSchema,
    area: bilingualLabelSchema,
    cuisine: bilingualLabelSchema,
    fit_reason: bilingualLabelSchema,
    rough_time_signal: bilingualLabelSchema,
    rough_cost_signal: bilingualLabelSchema,
    best_for: z.array(z.enum(["morning", "afternoon", "evening"])),
    coordinates: z
      .object({
        lat: z.number(),
        lng: z.number(),
      })
      .strict()
      .optional(),
  })
  .strict();

export const hotelSchema = z
  .object({
    id: z.string().min(1),
    name: bilingualLabelSchema,
    area: bilingualLabelSchema,
    budget_tier: z.enum(["economy", "standard", "comfort"]),
    fit_reason: bilingualLabelSchema,
    rough_cost_signal: bilingualLabelSchema,
    coordinates: z
      .object({
        lat: z.number(),
        lng: z.number(),
      })
      .strict()
      .optional(),
  })
  .strict();

export const transportRouteSchema = z
  .object({
    from: z.string().min(1),
    to: z.string().min(1),
    mode: z.enum(["bus", "train", "flight", "ferry", "car"]),
    duration: bilingualLabelSchema,
    rough_cost_signal: bilingualLabelSchema,
    fit_reason: bilingualLabelSchema,
  })
  .strict();

export const destinationContextSchema = z
  .object({
    destination_id: z.string().min(1),
    pois: z.array(poiSchema).min(5),
    restaurants: z.array(restaurantSchema).min(3),
    hotels: z.array(hotelSchema).min(2),
    transport_routes: z.array(transportRouteSchema),
    cost_estimate_tables: costEstimateTablesSchema.optional(),
  })
  .strict();

export type BilingualLabel = z.infer<typeof bilingualLabelSchema>;
export type POI = z.infer<typeof poiSchema>;
export type Restaurant = z.infer<typeof restaurantSchema>;
export type Hotel = z.infer<typeof hotelSchema>;
export type TransportRoute = z.infer<typeof transportRouteSchema>;
export type DestinationContext = z.infer<typeof destinationContextSchema>;
