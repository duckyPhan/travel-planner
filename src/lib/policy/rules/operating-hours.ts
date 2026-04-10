import type { DestinationContext } from "../../retrieval/types";
import type { PlanResponse } from "../../planner/contracts/schemas";
import type { FeasibilityWarning } from "../types";

type Block = "morning" | "afternoon" | "evening";

/**
 * Checks that POIs appear in blocks matching their best_for times.
 * Museums in evening blocks emit a warning. Other block mismatches emit info.
 */
export function checkOperatingHours(
  plan: PlanResponse,
  context: DestinationContext | null,
): FeasibilityWarning[] {
  if (!context) {
    return [];
  }

  const warnings: FeasibilityWarning[] = [];
  const blocks: Block[] = ["morning", "afternoon", "evening"];

  for (const day of plan.plan.days) {
    for (const block of blocks) {
      const items = day.blocks[block];

      items.forEach((item, itemIndex) => {
        const itemNameLower = item.name.en.toLowerCase();

        // Find matching POI in context
        const matchedPoi = context.pois.find((poi) =>
          itemNameLower.includes(poi.name.en.toLowerCase()),
        );

        if (!matchedPoi) {
          return;
        }

        const bestFor = matchedPoi.best_for;
        const blockMatchesBestFor = bestFor.includes(block);

        if (!blockMatchesBestFor) {
          const isMuseum = matchedPoi.category === "museum";
          const isEveningBlock = block === "evening";

          warnings.push({
            day_number: day.day_number,
            block,
            item_index: itemIndex,
            rule: "operating_hours",
            severity: isMuseum && isEveningBlock ? "warning" : "info",
            message:
              isMuseum && isEveningBlock
                ? {
                    vi: `Ngày ${day.day_number}: ${matchedPoi.name.vi} thường đóng cửa buổi tối — kiểm tra giờ mở cửa.`,
                    en: `Day ${day.day_number}: ${matchedPoi.name.en} is typically closed in the evening — verify opening hours.`,
                  }
                : {
                    vi: `Ngày ${day.day_number}: ${matchedPoi.name.vi} phù hợp nhất vào ${matchedPoi.best_for.join("/")} — cân nhắc dời sang buổi phù hợp hơn.`,
                    en: `Day ${day.day_number}: ${matchedPoi.name.en} is best visited in the ${matchedPoi.best_for.join("/")} — consider moving to a better block.`,
                  },
          });
        }
      });
    }
  }

  return warnings;
}
