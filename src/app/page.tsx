"use client";

import { useState, useEffect, useCallback } from "react";
import type { PlanRequest, PlanResponse } from "@/lib/planner/contracts/schemas";
import { RegenerateMode } from "@/lib/planner/contracts/enums";
import { PlannerInputPanel } from "@/components/planner/planner-input-panel";
import { ItineraryView } from "@/components/planner/itinerary-view";
import {
  savePlanRequest,
  savePlanResponse,
  loadPlanRequest,
  loadPlanResponse,
} from "@/lib/planner/session/browser-plan-session";

export default function PlannerPage() {
  const [response, setResponse] = useState<PlanResponse | null>(null);
  const [slug, setSlug] = useState<string | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const storedResponse = loadPlanResponse();
    if (storedResponse) {
      setResponse(storedResponse);
    }
  }, []);

  const handleSubmit = useCallback(async (request: PlanRequest) => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/planner/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error?.message || "Failed to generate plan");
        return;
      }

      const responseData = data as PlanResponse;
      setResponse(responseData);
      setSlug(data.slug);
      savePlanRequest(request);
      savePlanResponse(responseData);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleRegenerate = useCallback(
    async (mode: RegenerateMode) => {
      if (!response?.plan.plan_id) return;

      setIsRegenerating(true);
      setError(null);

      try {
        const res = await fetch("/api/planner/regenerate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            schema_version: "1.0.0",
            plan_id: response.plan.plan_id,
            mode,
          }),
        });

        const data = await res.json();

        if (!res.ok) {
          setError(data.error?.message || "Failed to regenerate plan");
          return;
        }

        const responseData = data as PlanResponse;
        setResponse(responseData);
        setSlug(data.slug);
        savePlanResponse(responseData);
      } catch {
        setError("Network error. Please try again.");
      } finally {
        setIsRegenerating(false);
      }
    },
    [response]
  );

  const [initialRequest, setInitialRequest] = useState<PlanRequest | null>(
    null
  );

  useEffect(() => {
    const stored = loadPlanRequest();
    if (stored) {
      setInitialRequest(stored);
    }
  }, []);

  return (
    <div>
      <header className="mb-8">
        <h1
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: "#222222",
            lineHeight: "1.43",
          }}
        >
          Vietnam Travel Planner
        </h1>
        <p
          className="mt-2"
          style={{ fontSize: 14, fontWeight: 400, color: "#6a6a6a" }}
        >
          Plan your perfect Vietnam trip with AI-powered recommendations
        </p>
      </header>

      {error && (
        <div
          className="mb-6 p-4"
          style={{
            backgroundColor: "#fce4ec",
            color: "#c62828",
            borderRadius: 8,
            fontSize: 14,
          }}
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3" style={{ gap: 32 }}>
        {/* Input Panel - Left Side */}
        <div className="lg:col-span-1">
          <div className="lg:sticky lg:top-8">
            <PlannerInputPanel
              onSubmit={handleSubmit}
              isLoading={isLoading}
              initialRequest={initialRequest}
            />
          </div>
        </div>

        {/* Itinerary View - Right Side */}
        <div className="lg:col-span-2">
          {response ? (
            <ItineraryView
              response={response}
              onRegenerate={handleRegenerate}
              isRegenerating={isRegenerating}
              slug={slug}
            />
          ) : (
            <div
              className="p-8 text-center"
              style={{ backgroundColor: "#f2f2f2", borderRadius: 20 }}
            >
              <div
                className="mb-2"
                style={{ fontSize: 20, fontWeight: 600, color: "#222222" }}
              >
                No plan yet
              </div>
              <p style={{ fontSize: 14, fontWeight: 400, color: "#6a6a6a" }}>
                Enter your destination and dates above to generate a travel
                plan.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
