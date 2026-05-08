"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import type { PlanResponse } from "@/lib/planner/contracts/schemas";
import type { MapItem } from "./itinerary-map";
import { TimelineDayCard } from "./timeline-day-card";
import { DayPillBar } from "./day-pill-bar";
import { CostSummarySection } from "./cost-summary-section";
import { ConfidenceBadge } from "./confidence-badge";
import { DayCostRow } from "./day-cost-row";
import { RegenerateControls } from "./regenerate-controls";
import { ShareButton } from "./share-button";
import { RegenerateMode } from "@/lib/planner/contracts/enums";

const ItineraryMap = dynamic(() => import("./itinerary-map"), {
  ssr: false,
  loading: () => (
    <div
      className="animate-pulse h-full w-full"
      style={{ backgroundColor: "#f2f2f2", borderRadius: 20 }}
    />
  ),
});

interface ItineraryViewProps {
  response: PlanResponse;
  onRegenerate: (mode: RegenerateMode) => Promise<void>;
  isRegenerating: boolean;
  slug?: string;
}

const CARD_SHADOW =
  "rgba(0,0,0,0.02) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 6px, rgba(0,0,0,0.1) 0px 4px 8px";

export function ItineraryView({
  response,
  onRegenerate,
  isRegenerating,
  slug,
}: ItineraryViewProps) {
  const { plan } = response;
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
  }, [plan.days.length]);

  const handleDayClick = useCallback((day: number) => {
    setActiveDay(day);
    const el = dayRefs.current.get(day);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handlePinClick = useCallback((itemIndex: number) => {
    setActiveItemIndex(itemIndex);
    // Find the item element and scroll to it
    itemRefs.current.forEach((el, key) => {
      if (key.endsWith(`-${itemIndex}`)) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
    // Flash active for 2 seconds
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

  return (
    <div className="space-y-6">
      {/* Why This Is Best */}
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
          {isVietnamese ? "Tai sao day la ke hoach tot nhat" : "Why This Is The Best Plan"}
        </h3>
        <ul className="space-y-2">
          {plan.why_best.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span style={{ color: "#2e7d32", marginTop: 2 }}>&#10003;</span>
              <span style={{ fontSize: 16, fontWeight: 500, color: "#222222" }}>
                {isVietnamese ? item.vi : item.en}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Assumptions */}
      {plan.assumptions.length > 0 && (
        <div className="p-6" style={{ backgroundColor: "#f2f2f2", borderRadius: 20 }}>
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

      {/* Cost Summary — shown only when cost_breakdown is available */}
      {plan.cost_breakdown && (
        <CostSummarySection heading={isVietnamese ? "Tóm tắt chi phí" : "Cost Summary"}>
          {(["accommodation", "food", "activities", "local_transport"] as const).map((cat) => {
            const range = plan.cost_breakdown!.by_category[cat];
            const labelMap: Record<string, { en: string; vi: string }> = {
              accommodation: { en: "Accommodation", vi: "Chỗ ở" },
              food: { en: "Food & Drink", vi: "Ăn uống" },
              activities: { en: "Activities", vi: "Hoạt động" },
              local_transport: { en: "Local Transport", vi: "Di chuyển" },
            };
            return (
              <div key={cat} className="flex items-center justify-between py-2">
                <span style={{ fontSize: 14, fontWeight: 400, color: "#6a6a6a" }}>
                  {isVietnamese ? labelMap[cat].vi : labelMap[cat].en}
                </span>
                <div className="flex items-center gap-2">
                  <span style={{ fontSize: 14, fontWeight: 500, color: "#222222" }}>
                    {range.min_vnd.toLocaleString()}–{range.max_vnd.toLocaleString()} VND
                  </span>
                  <ConfidenceBadge level={range.confidence} />
                </div>
              </div>
            );
          })}
          <div className="border-t pt-4 mt-2 flex items-center justify-between">
            <span style={{ fontSize: 18, fontWeight: 600, color: "#222222" }}>
              {isVietnamese ? "Tổng cộng" : "Grand Total"}
            </span>
            <div className="flex items-center gap-2">
              <span style={{ fontSize: 18, fontWeight: 600, color: "#222222" }}>
                {plan.cost_breakdown!.grand_total.min_vnd.toLocaleString()}–{plan.cost_breakdown!.grand_total.max_vnd.toLocaleString()} VND
              </span>
              <ConfidenceBadge level={plan.cost_breakdown!.grand_total.confidence} />
            </div>
          </div>
        </CostSummarySection>
      )}

      {/* Estimate Notice */}
      <div
        className="p-6"
        style={{ backgroundColor: "#fff8e1", borderRadius: 20 }}
      >
        <p style={{ fontSize: 14, fontWeight: 400, color: "#222222" }}>
          <span style={{ color: "#f57f17", marginRight: 8 }}>&#9888;</span>
          {isVietnamese ? plan.estimate_notice.vi : plan.estimate_notice.en}
        </p>
        {plan.cost_breakdown?.cost_assumptions && plan.cost_breakdown.cost_assumptions.length > 0 && (
          <ul className="mt-2 space-y-1">
            {plan.cost_breakdown.cost_assumptions.map((assumption, idx) => (
              <li key={idx} style={{ fontSize: 12, color: "#6a6a6a" }}>· {assumption}</li>
            ))}
          </ul>
        )}
        <p
          className="mt-2"
          style={{ fontSize: 12, fontWeight: 400, color: "#6a6a6a" }}
        >
          {plan.estimate_notice.v2_market_accuracy_note}
        </p>
      </div>

      {/* Share Button */}
      <div className="flex justify-center" style={{ marginTop: 24 }}>
        <ShareButton planId={plan.plan_id} existingSlug={slug} />
      </div>

      {/* Regenerate Controls */}
      <RegenerateControls
        planId={plan.plan_id}
        onRegenerate={onRegenerate}
        isLoading={isRegenerating}
      />
    </div>
  );
}
