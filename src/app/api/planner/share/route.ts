import { NextRequest } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { nanoid } from "nanoid";
import { getPlanById } from "@/lib/planner/generation/plan-store";

function jsonResponse(status: number, payload: unknown): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "content-type": "application/json" },
  });
}

/**
 * POST /api/planner/share
 *
 * Generates (or retrieves) a shareable slug for a plan.
 * Accepts { plan_id: string } in the request body.
 *
 * - If the plan already exists in the DB, returns the existing slug.
 * - If the plan is in the in-memory cache but not yet persisted, creates a new DB record.
 * - If the plan_id is not found at all, returns 404.
 */
export async function POST(request: NextRequest): Promise<Response> {
  let body: { plan_id?: string };

  try {
    body = await request.json();
  } catch {
    return jsonResponse(400, { error: "Invalid JSON body" });
  }

  const planId = body.plan_id;
  if (!planId || typeof planId !== "string") {
    return jsonResponse(400, { error: "plan_id is required" });
  }

  // Check if a DB record already exists for this plan_id
  // plan_data is stored as JSON and contains plan_id at the top level
  const existing = await prisma.plan.findFirst({
    where: {
      plan_data: {
        path: ["plan_id"],
        equals: planId,
      },
    },
    select: { slug: true },
  });

  if (existing) {
    return jsonResponse(200, { slug: existing.slug });
  }

  // Plan not in DB yet -- check in-memory cache
  const cachedPlan = getPlanById(planId);
  if (!cachedPlan) {
    return jsonResponse(404, { error: "Plan not found" });
  }

  // Persist to DB with a new slug
  const slug = nanoid(8);
  await prisma.plan.create({
    data: {
      slug,
      destination_id: cachedPlan.destination_id,
      plan_data: cachedPlan as unknown as Record<string, unknown>,
    },
  });

  return jsonResponse(200, { slug });
}
