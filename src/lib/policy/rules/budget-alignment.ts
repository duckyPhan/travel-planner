import type { DestinationContext } from "../../retrieval/types";
import type { PlanResponse, PlanDay } from "../../planner/contracts/schemas";
import type { FeasibilityWarning } from "../types";

type Block = "morning" | "afternoon" | "evening";

type CostLevel = "free" | "low" | "medium" | "high" | "unknown";

function parseCostLevel(signal: string): CostLevel {
  const lower = signal.toLowerCase();
  if (lower === "free" || lower === "miễn phí") return "free";
  if (lower.includes("high") || lower.includes("cao")) return "high";
  if (lower.includes("medium") || lower.includes("trung bình")) return "medium";
  if (lower.includes("low") || lower.includes("thấp")) return "low";
  return "unknown";
}

function isHighCost(signal: string): boolean {
  return parseCostLevel(signal) === "high";
}

function isLowCost(signal: string): boolean {
  const level = parseCostLevel(signal);
  return level === "free" || level === "low";
}

function getDayBlockItems(day: PlanDay) {
  const blocks: Block[] = ["morning", "afternoon", "evening"];
  return blocks.flatMap((block) =>
    day.blocks[block].map((item) => ({
      item,
      block,
    })),
  );
}

/**
 * Checks budget alignment between the plan's budget_tier and item cost signals.
 * - economy tier with high-cost items => warning
 * - comfort tier with all low-cost items => info
 */
export function checkBudgetAlignment(
  plan: PlanResponse,
  context: DestinationContext | null,
): FeasibilityWarning[] {
  const warnings: FeasibilityWarning[] = [];
  const budgetTier = plan.plan.budget_tier;

  if (!budgetTier) {
    return [];
  }

  // Collect all POI and restaurant cost signals from context for name lookups
  const contextCostMap = new Map<string, string>();
  if (context) {
    for (const poi of context.pois) {
      contextCostMap.set(poi.name.en.toLowerCase(), poi.rough_cost_signal.en);
    }
    for (const restaurant of context.restaurants) {
      contextCostMap.set(
        restaurant.name.en.toLowerCase(),
        restaurant.rough_cost_signal.en,
      );
    }
  }

  for (const day of plan.plan.days) {
    const allItems = getDayBlockItems(day);
    const blocks: Block[] = ["morning", "afternoon", "evening"];

    for (const block of blocks) {
      const blockItems = day.blocks[block];

      blockItems.forEach((item, itemIndex) => {
        // Prefer context cost signal, fall back to inline rough_cost_signal
        const itemNameLower = item.name.en.toLowerCase();
        const costSignal =
          contextCostMap.get(itemNameLower) ?? item.rough_cost_signal.en;

        if (budgetTier === "economy" && isHighCost(costSignal)) {
          warnings.push({
            day_number: day.day_number,
            block,
            item_index: itemIndex,
            rule: "budget_alignment",
            severity: "warning",
            message: {
              vi: `Ngày ${day.day_number}: "${item.name.vi}" có chi phí cao — không phù hợp với ngân sách tiết kiệm.`,
              en: `Day ${day.day_number}: "${item.name.en}" has high cost — may not fit an economy budget.`,
            },
          });
        }
      });
    }

    // Check if comfort tier has all low-cost items (info only, per day)
    if (budgetTier === "comfort") {
      const dayItems = getDayBlockItems(day);
      const hasAnyMediumOrHighCost = dayItems.some(({ item }) => {
        const itemNameLower = item.name.en.toLowerCase();
        const costSignal =
          contextCostMap.get(itemNameLower) ?? item.rough_cost_signal.en;
        return !isLowCost(costSignal);
      });

      if (!hasAnyMediumOrHighCost && dayItems.length > 0) {
        warnings.push({
          day_number: day.day_number,
          block: "morning",
          item_index: 0,
          rule: "budget_alignment",
          severity: "info",
          message: {
            vi: `Ngày ${day.day_number}: tất cả hoạt động có chi phí thấp — có thể nâng cấp trải nghiệm với ngân sách comfort.`,
            en: `Day ${day.day_number}: all activities are low-cost — consider upgrading some experiences for a comfort budget.`,
          },
        });
      }
    }
  }

  return warnings;
}
