import {
  PLANNER_SCHEMA_VERSION,
  regenerateRequestSchema,
  regenerateResponseSchema,
} from "../../../../lib/planner/contracts/schemas";
import { getPlanById, savePlan } from "../../../../lib/planner/generation/plan-store";
import { regeneratePlan } from "../../../../lib/planner/generation/regenerate-plan";

function jsonResponse(status: number, payload: unknown): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "content-type": "application/json",
    },
  });
}

export async function POST(request: Request): Promise<Response> {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return jsonResponse(400, {
      schema_version: PLANNER_SCHEMA_VERSION,
      error: {
        code: "INVALID_JSON",
        message: "Request body must be valid JSON.",
      },
    });
  }

  if (!body || typeof body !== "object" || !("plan_id" in body) || !("mode" in body)) {
    return jsonResponse(400, {
      schema_version: PLANNER_SCHEMA_VERSION,
      error: {
        code: "INVALID_REQUEST",
        message: "Regenerate endpoint requires { plan_id, mode } payload.",
      },
    });
  }

  const requestInput = body;

  const regenerateRequest = regenerateRequestSchema.safeParse(requestInput);
  if (!regenerateRequest.success) {
    return jsonResponse(400, {
      schema_version: PLANNER_SCHEMA_VERSION,
      error: {
        code: "INVALID_REGENERATE_REQUEST",
        message: "Invalid regenerate request payload.",
        issues: regenerateRequest.error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        })),
      },
    });
  }

  const currentPlan = getPlanById(regenerateRequest.data.plan_id);
  if (!currentPlan) {
    return jsonResponse(400, {
      schema_version: PLANNER_SCHEMA_VERSION,
      error: {
        code: "PLAN_NOT_FOUND",
        message: "No current plan found for provided plan_id.",
      },
    });
  }

  const regenerated = regeneratePlan(regenerateRequest.data, currentPlan);
  const validated = regenerateResponseSchema.safeParse(regenerated);

  if (!validated.success) {
    return jsonResponse(500, {
      schema_version: PLANNER_SCHEMA_VERSION,
      error: {
        code: "INVALID_RESPONSE",
        message: "Regenerated plan failed response validation.",
      },
    });
  }

  // Persist plan to PostgreSQL and get shareable slug
  let slug: string | undefined;
  try {
    slug = await savePlan(validated.data.plan);
  } catch {
    // DB persistence failure must not block plan delivery
    slug = undefined;
  }

  return jsonResponse(200, { ...validated.data, slug });
}
