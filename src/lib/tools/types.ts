import { z } from "zod";

export const dailyForecastSchema = z
  .object({
    date: z.string(), // ISO date "2026-04-10"
    weather_code: z.number().int(),
    temp_max: z.number(),
    temp_min: z.number(),
    precipitation_sum: z.number(),
  })
  .strict();

export const weatherForecastSchema = z
  .object({
    destination_id: z.string(),
    daily: z.array(dailyForecastSchema),
  })
  .strict();

export type DailyForecast = z.infer<typeof dailyForecastSchema>;
export type WeatherForecast = z.infer<typeof weatherForecastSchema>;
