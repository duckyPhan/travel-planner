import { z } from "zod";

export const feasibilityWarningSchema = z
  .object({
    day_number: z.number().int().positive(),
    block: z.enum(["morning", "afternoon", "evening"]),
    item_index: z.number().int().nonnegative(),
    rule: z.enum([
      "time_overlap",
      "travel_time_gap",
      "operating_hours",
      "budget_alignment",
      "weather",
    ]),
    severity: z.enum(["info", "warning"]),
    message: z
      .object({
        vi: z.string().min(1),
        en: z.string().min(1),
      })
      .strict(),
  })
  .strict();

export type FeasibilityWarning = z.infer<typeof feasibilityWarningSchema>;
