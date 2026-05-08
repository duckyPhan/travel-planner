"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import type { PlanResponse } from "@/lib/planner/contracts/schemas";
import type { MapItem } from "@/components/planner/itinerary-map";
import { TimelineDayCard } from "@/components/planner/timeline-day-card";
import { DayPillBar } from "@/components/planner/day-pill-bar";
import { CostSummarySection } from "@/components/planner/cost-summary-section";
import { ConfidenceBadge } from "@/components/planner/confidence-badge";

const ItineraryMap = dynamic(
  () => import("@/components/planner/itinerary-map"),
  {
    ssr: false,
    loading: () => (
      <div
        className="animate-pulse h-full w-full"
        style={{ backgroundColor: "#f2f2f2", borderRadius: 20 }}
      />
    ),
  }
);

const CARD_SHADOW =
  "rgba(0,0,0,0.02) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 6px, rgba(0,0,0,0.1) 0px 4px 8px";

interface ReadOnlyItineraryProps {
  planData: Record<string, unknown>;
}

/**
 * Client component that renders a plan in read-only mode.
 * Reuses timeline, map, and cost components but omits input panel and regenerate controls.
 */
export function ReadOnlyItinerary({ planData }: ReadOnlyItineraryProps) {
  // Reconstruct a PlanResponse-compatible object from stored plan_data
  const plan = planData as unknown as PlanResponse["plan"];

  const isVietnamese =
    typeof navigator !== "undefined" && navigator.language.startsWith("vi");

  const [activeDay, setActiveDay] = useState(1);
  const [activeItemIndex, setActiveItemIndex] = useState<number | undefined>(
    undefined
  );
  const [mobileMapExpanded, setMobileMapExpanded] = useState(false);

  const dayRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const itemRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  // IntersectionObserver for scroll-based day activation
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    dayRefs.current.forEach((el, dayNum) => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveDay(dayNum);
            }
          });
        },
        { rootMargin: "-112px 0px -60% 0px", threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, [plan.days?.length]);

  const handleDayClick = useCallback((day: number) => {
    setActiveDay(day);
    const el = dayRefs.current.get(day);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handlePinClick = useCallback((itemIndex: number) => {
    setActiveItemIndex(itemIndex);
    itemRefs.current.forEach((el, key) => {
      if (key.endsWith(`-${itemIndex}`)) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
    setTimeout(() => setActiveItemIndex(undefined), 2000);
  }, []);

  const handleItemRef = useCallback(
    (dayIndex: number, itemIndex: number, el: HTMLDivElement | null) => {
      const key = `${dayIndex}-${itemIndex}`;
      if (el) {
        itemRefs.current.set(key, el);
      } else {
        itemRefs.current.delete(key);
      }
    },
    []
  );

  // Get map items for active day
  const getMapItems = useCallback((): MapItem[] => {
    if (!plan.days) return [];
    const day = plan.days.find((d) => d.day_number === activeDay);
    if (!day) return [];

    const items: MapItem[] = [];
    let idx = 0;

    const addItems = (block: typeof day.blocks.morning) => {
      block.forEach((item) => {
        items.push({
          name: isVietnamese ? item.name.vi : item.name.en,
          coordinates: item.coordinates,
          index: idx,
        });
        idx++;
      });
    };

    addItems(day.blocks.morning);
    addItems(day.blocks.afternoon);
    addItems(day.blocks.evening);

    return items;
  }, [plan.days, activeDay, isVietnamese]);

  const mapItems = getMapItems();

  if (!plan.days || plan.days.length === 0) {
    return (
      <div
        className="p-8 text-center"
        style={{ backgroundColor: "#f2f2f2", borderRadius: 20 }}
      >
        <p style={{ fontSize: 16, fontWeight: 500, color: "#222222" }}>
          {isVietnamese
            ? "Ke hoach nay khong tim thay hoac da bi xoa."
            : "This plan was not found or may have been removed."}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Why This Is Best */}
      {plan.why_best && plan.why_best.length > 0 && (
        <div
          className="bg-white p-6"
          style={{ borderRadius: 20, boxShadow: CARD_SHADOW }}
        >
          <h3
            style={{
              fontSize: 20,
              fontWeight: 600,
              color: "#222222",
              letterSpacing: "-0.18px",
              lineHeight: "1.20",
              marginBottom: 12,
            }}
          >
            {isVietnamese
              ? "Tai sao day la ke hoach tot nhat"
              : "Why This Is The Best Plan"}
          </h3>
          <ul className="space-y-2">
            {plan.why_best.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span style={{ color: "#2e7d32", marginTop: 2 }}>
                  &#10003;
                </span>
                <span
                  style={{ fontSize: 16, fontWeight: 500, color: "#222222" }}
                >
                  {isVietnamese ? item.vi : item.en}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Assumptions */}
      {plan.assumptions && plan.assumptions.length > 0 && (
        <div
          className="p-6"
          style={{ backgroundColor: "#f2f2f2", borderRadius: 20 }}
        >
          <h4
            style={{
              fontSize: 20,
              fontWeight: 600,
              color: "#222222",
              letterSpacing: "-0.18px",
              lineHeight: "1.20",
              marginBottom: 8,
            }}
          >
            {isVietnamese ? "Gia dinh" : "Assumptions"}
          </h4>
          <ul className="space-y-1">
            {plan.assumptions.map((item, idx) => (
              <li
                key={idx}
                style={{ fontSize: 14, fontWeight: 400, color: "#6a6a6a" }}
              >
                {isVietnamese ? item.vi : item.en}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Day Pill Bar */}
      <DayPillBar
        totalDays={plan.days.length}
        activeDay={activeDay}
        onDayClick={handleDayClick}
      />

      {/* Split-view: Timeline + Map */}
      <div className="grid grid-cols-1 min-[950px]:grid-cols-[60%_40%] gap-8">
        {/* Mobile mini-map */}
        <div
          className="min-[950px]:hidden cursor-pointer"
          style={{ height: mobileMapExpanded ? "70vh" : 200 }}
          onClick={() => !mobileMapExpanded && setMobileMapExpanded(true)}
        >
          <ItineraryMap
            items={mapItems}
            activeItemIndex={activeItemIndex}
            onPinClick={handlePinClick}
          />
          {mobileMapExpanded && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setMobileMapExpanded(false);
              }}
              className="mt-2 text-center w-full py-2"
              style={{ fontSize: 14, color: "#6a6a6a" }}
            >
              {isVietnamese ? "Thu nho ban do" : "Collapse map"}
            </button>
          )}
        </div>

        {/* Timeline */}
        <div className="space-y-4">
          {plan.days.map((day, dayIdx) => (
            <div
              key={day.day_number}
              ref={(el) => {
                if (el) dayRefs.current.set(day.day_number, el);
              }}
            >
              <TimelineDayCard
                day={day}
                dayIndex={dayIdx}
                warnings={plan.feasibility_warnings?.filter(
                  (w) => w.day_number === day.day_number
                )}
                dayCost={plan.cost_breakdown?.per_day[dayIdx]?.total}
                onItemRef={handleItemRef}
              />
            </div>
          ))}
        </div>

        {/* Desktop sticky map */}
        <div
          className="hidden min-[950px]:block sticky"
          style={{ top: 112, height: "calc(100vh - 112px)" }}
        >
          <ItineraryMap
            items={mapItems}
            activeItemIndex={activeItemIndex}
            onPinClick={handlePinClick}
          />
        </div>
      </div>

      {/* Cost Summary */}
      {plan.cost_breakdown && (
        <CostSummarySection
          heading={isVietnamese ? "Tom tat chi phi" : "Cost Summary"}
        >
          {(
            ["accommodation", "food", "activities", "local_transport"] as const
          ).map((cat) => {
            const range = plan.cost_breakdown!.by_category[cat];
            const labelMap: Record<string, { en: string; vi: string }> = {
              accommodation: { en: "Accommodation", vi: "Cho o" },
              food: { en: "Food & Drink", vi: "An uong" },
              activities: { en: "Activities", vi: "Hoat dong" },
              local_transport: { en: "Local Transport", vi: "Di chuyen" },
            };
            return (
              <div
                key={cat}
                className="flex items-center justify-between py-2"
              >
                <span
                  style={{ fontSize: 14, fontWeight: 400, color: "#6a6a6a" }}
                >
                  {isVietnamese ? labelMap[cat].vi : labelMap[cat].en}
                </span>
                <div className="flex items-center gap-2">
                  <span
                    style={{ fontSize: 14, fontWeight: 500, color: "#222222" }}
                  >
                    {range.min_vnd.toLocaleString()}&ndash;
                    {range.max_vnd.toLocaleString()} VND
                  </span>
                  <ConfidenceBadge level={range.confidence} />
                </div>
              </div>
            );
          })}
          <div className="border-t pt-4 mt-2 flex items-center justify-between">
            <span style={{ fontSize: 18, fontWeight: 600, color: "#222222" }}>
              {isVietnamese ? "Tong cong" : "Grand Total"}
            </span>
            <div className="flex items-center gap-2">
              <span style={{ fontSize: 18, fontWeight: 600, color: "#222222" }}>
                {plan.cost_breakdown!.grand_total.min_vnd.toLocaleString()}
                &ndash;
                {plan.cost_breakdown!.grand_total.max_vnd.toLocaleString()} VND
              </span>
              <ConfidenceBadge
                level={plan.cost_breakdown!.grand_total.confidence}
              />
            </div>
          </div>
        </CostSummarySection>
      )}

      {/* Estimate Notice */}
      {plan.estimate_notice && (
        <div
          className="p-6"
          style={{ backgroundColor: "#fff8e1", borderRadius: 20 }}
        >
          <p style={{ fontSize: 14, fontWeight: 400, color: "#222222" }}>
            <span style={{ color: "#f57f17", marginRight: 8 }}>&#9888;</span>
            {isVietnamese
              ? plan.estimate_notice.vi
              : plan.estimate_notice.en}
          </p>
          <p
            className="mt-2"
            style={{ fontSize: 12, fontWeight: 400, color: "#6a6a6a" }}
          >
            {plan.estimate_notice.v2_market_accuracy_note}
          </p>
        </div>
      )}

      {/* No regenerate controls -- read-only view */}
    </div>
  );
}
