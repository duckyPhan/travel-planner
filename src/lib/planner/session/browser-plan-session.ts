"use client";

import type { PlanRequest, PlanResponse } from "@/lib/planner/contracts/schemas";

const REQUEST_KEY = "planner_request";
const PLAN_KEY = "planner_plan";

export function savePlanRequest(request: PlanRequest): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(REQUEST_KEY, JSON.stringify(request));
  } catch {
    // Silently fail if storage is unavailable
  }
}

export function loadPlanRequest(): PlanRequest | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = localStorage.getItem(REQUEST_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

export function savePlanResponse(response: PlanResponse): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(PLAN_KEY, JSON.stringify(response));
  } catch {
    // Silently fail if storage is unavailable
  }
}

export function loadPlanResponse(): PlanResponse | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = localStorage.getItem(PLAN_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

export function clearPlanSession(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(REQUEST_KEY);
    localStorage.removeItem(PLAN_KEY);
  } catch {
    // Silently fail
  }
}