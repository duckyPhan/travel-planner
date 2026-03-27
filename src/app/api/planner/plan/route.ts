import { buildPlanDraft } from "../../../../lib/planner/generation/build-plan-draft";
import {
  PLANNER_SCHEMA_VERSION,
  planRequestSchema,
  planResponseSchema,
} from "../../../../lib/planner/contracts/schemas";
import { savePlan } from "../../../../lib/planner/generation/plan-store";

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

  const parsed = planRequestSchema.safeParse(body);
  if (!parsed.success) {
    return jsonResponse(400, {
      schema_version: PLANNER_SCHEMA_VERSION,
      error: {
        code: "INVALID_REQUEST",
        message: "Invalid planner request payload.",
        issues: parsed.error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        })),
      },
    });
  }

  const draft = buildPlanDraft(parsed.data);
  const responseParsed = planResponseSchema.safeParse(draft);

  if (!responseParsed.success) {
    return jsonResponse(500, {
      schema_version: PLANNER_SCHEMA_VERSION,
      error: {
        code: "INVALID_RESPONSE",
        message: "Generated plan failed response validation.",
      },
    });
  }

  savePlan(responseParsed.data.plan);

  return jsonResponse(200, responseParsed.data);
}
