import type { DestinationContext } from "../retrieval/types";
import type { PlanResponse } from "../planner/contracts/schemas";
import type { WeatherForecast } from "../tools/types";
import { isRainyDay } from "../tools/weather";
import { checkTimeOverlaps } from "./rules/time-overlap";
import { checkTravelTimeGaps } from "./rules/travel-time-gap";
import { checkOperatingHours } from "./rules/operating-hours";
import { checkBudgetAlignment } from "./rules/budget-alignment";
import type { FeasibilityWarning } from "./types";

type BlockKey = "morning" | "afternoon" | "evening";

const MAX_WARNINGS_PER_DAY_BLOCK = 3;

/**
 * Deduplicates warnings to at most MAX_WARNINGS_PER_DAY_BLOCK per (day, block).
 */
function deduplicateWarnings(
  warnings: FeasibilityWarning[],
): FeasibilityWarning[] {
  const countMap = new Map<string, number>();
  const result: FeasibilityWarning[] = [];

  for (const warning of warnings) {
    const key = `${warning.day_number}:${warning.block}`;
    const count = countMap.get(key) ?? 0;
    if (count < MAX_WARNINGS_PER_DAY_BLOCK) {
      result.push(warning);
      countMap.set(key, count + 1);
    }
  }

  return result;
}

/**
 * Generates weather-based warnings for rainy days in the plan's date range.
 */
function buildWeatherWarnings(
  plan: PlanResponse,
  weather: WeatherForecast | null,
): FeasibilityWarning[] {
  if (!weather || weather.daily.length === 0) {
    return [];
  }

  const warnings: FeasibilityWarning[] = [];
  const blocks: BlockKey[] = ["morning", "afternoon", "evening"];

  plan.plan.days.forEach((day, dayIndex) => {
    const dailyForecast = weather.daily[dayIndex];
    if (!dailyForecast) {
      return;
    }

    if (!isRainyDay(dailyForecast.weather_code)) {
      return;
    }

    // Emit info warning for weather-sensitive items in outdoor blocks
    for (const block of blocks) {
      const items = day.blocks[block];
      items.forEach((item, itemIndex) => {
        // Heuristic: outdoor activities typically have certain keywords
        const nameEn = item.name.en.toLowerCase();
        const isLikelyOutdoor =
          nameEn.includes("walk") ||
          nameEn.includes("stroll") ||
          nameEn.includes("beach") ||
          nameEn.includes("park") ||
          nameEn.includes("lake") ||
          nameEn.includes("mountain") ||
          nameEn.includes("market") ||
          nameEn.includes("outdoor") ||
          nameEn.includes("nature");

        if (isLikelyOutdoor) {
          warnings.push({
            day_number: day.day_number,
            block,
            item_index: itemIndex,
            rule: "weather",
            severity: "info",
            message: {
              vi: `Ngày ${day.day_number}: dự báo có mưa — "${item.name.vi}" có thể bị ảnh hưởng, cân nhắc lịch dự phòng.`,
              en: `Day ${day.day_number}: rain forecast — "${item.name.en}" may be affected, consider a backup plan.`,
            },
          });
        }
      });
    }
  });

  return warnings;
}

/**
 * Runs all four feasibility rules plus weather checks.
 * Returns deduplicated FeasibilityWarning[] (max 3 per day:block).
 * Never throws — all warnings are soft (never block response).
 */
export function validateItinerary(
  plan: PlanResponse | null,
  context: DestinationContext | null,
  weather: WeatherForecast | null,
): FeasibilityWarning[] {
  if (!plan) {
    return [];
  }

  try {
    const allWarnings: FeasibilityWarning[] = [
      ...checkTimeOverlaps(plan),
      ...checkTravelTimeGaps(plan, context),
      ...checkOperatingHours(plan, context),
      ...checkBudgetAlignment(plan, context),
      ...buildWeatherWarnings(plan, weather),
    ];

    return deduplicateWarnings(allWarnings);
  } catch {
    // Validator must never throw — return empty on unexpected errors
    return [];
  }
}
