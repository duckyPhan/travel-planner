import type { DestinationContext } from "../../retrieval/types";
import type { PlanResponse } from "../../planner/contracts/schemas";
import type { FeasibilityWarning } from "../types";

type Block = "morning" | "afternoon" | "evening";

const BLOCK_ORDER: Block[] = ["morning", "afternoon", "evening"];

/**
 * Checks for travel time gaps between consecutive blocks when items
 * come from different areas. Emits an info warning for cross-area transitions.
 */
export function checkTravelTimeGaps(
  plan: PlanResponse,
  context: DestinationContext | null,
): FeasibilityWarning[] {
  if (!context) {
    return [];
  }

  const warnings: FeasibilityWarning[] = [];

  for (const day of plan.plan.days) {
    for (let i = 0; i < BLOCK_ORDER.length - 1; i++) {
      const currentBlock = BLOCK_ORDER[i];
      const nextBlock = BLOCK_ORDER[i + 1];

      const currentItems = day.blocks[currentBlock];
      const nextItems = day.blocks[nextBlock];

      if (currentItems.length === 0 || nextItems.length === 0) {
        continue;
      }

      // Find the last item in current block and first item in next block
      const lastCurrentItem = currentItems[currentItems.length - 1];
      const firstNextItem = nextItems[0];

      if (!lastCurrentItem || !firstNextItem) {
        continue;
      }

      // Look up areas from POIs and restaurants in context
      const lastItemName = lastCurrentItem.name.en.toLowerCase();
      const nextItemName = firstNextItem.name.en.toLowerCase();

      const allContextItems = [
        ...context.pois.map((p) => ({ name: p.name.en, area: p.area })),
        ...context.restaurants.map((r) => ({ name: r.name.en, area: r.area })),
      ];

      const lastAreaMatch = allContextItems.find((ci) =>
        lastItemName.includes(ci.name.toLowerCase()),
      );
      const nextAreaMatch = allContextItems.find((ci) =>
        nextItemName.includes(ci.name.toLowerCase()),
      );

      if (
        lastAreaMatch &&
        nextAreaMatch &&
        lastAreaMatch.area.en !== nextAreaMatch.area.en
      ) {
        warnings.push({
          day_number: day.day_number,
          block: nextBlock,
          item_index: 0,
          rule: "travel_time_gap",
          severity: "info",
          message: {
            vi: `Ngày ${day.day_number}: chuyển từ khu ${lastAreaMatch.area.vi} sang ${nextAreaMatch.area.vi} giữa buổi — cần tính thêm thời gian di chuyển.`,
            en: `Day ${day.day_number}: transition from ${lastAreaMatch.area.en} to ${nextAreaMatch.area.en} area — allow extra transit time.`,
          },
        });
      }
    }
  }

  return warnings;
}
