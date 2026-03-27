# Architecture Research

**Domain:** AI-assisted local travel planning web app (Vietnam domestic trips)
**Researched:** 2026-03-27
**Confidence:** MEDIUM

## Standard Architecture

### System Overview

```text
┌───────────────────────────────────────────────────────────────────────────────┐
│                              Experience Layer                                │
├───────────────────────────────────────────────────────────────────────────────┤
│  ┌─────────────────┐   ┌─────────────────┐   ┌────────────────────────────┐  │
│  │ Web UI          │   │ Session/Auth    │   │ Plan Review + Edit UI      │  │
│  │ (inputs/results)│   │ (user context)  │   │ (itinerary render)         │  │
│  └────────┬────────┘   └────────┬────────┘   └──────────────┬─────────────┘  │
├───────────┴──────────────────────┴───────────────────────────┴────────────────┤
│                           Application/AI Layer                                │
├───────────────────────────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────────────────────────────────┐ │
│  │ Planning API (request validation, authz, rate limits)                  │ │
│  └──────────────────────────────┬───────────────────────────────────────────┘ │
│                                 │                                             │
│  ┌──────────────────────────────▼───────────────────────────────────────────┐ │
│  │ Trip Orchestrator (plan graph, tool routing, retries, fallback logic)  │ │
│  └───────────────┬───────────────────────┬───────────────────────┬─────────┘ │
│                  │                       │                       │           │
│  ┌───────────────▼──────────────┐ ┌──────▼────────────────┐ ┌───▼─────────┐ │
│  │ Retrieval Service            │ │ MCP/Tool Gateway      │ │ Policy Gate │ │
│  │ (knowledge lookup + ranking) │ │ (maps/weather/transit)│ │ (safety)    │ │
│  └───────────────┬──────────────┘ └──────┬─────────────────┘ └───┬─────────┘ │
│                  │                       │                       │           │
│  ┌───────────────▼───────────────────────────────────────────────▼─────────┐ │
│  │ LLM Runtime (Responses API, function/tool calling, structured output)   │ │
│  └───────────────────────────────────────────────────────────────────────────┘ │
├───────────────────────────────────────────────────────────────────────────────┤
│                              Data Layer                                       │
├───────────────────────────────────────────────────────────────────────────────┤
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐  ┌────────────┐ │
│  │ Postgres       │  │ Vector Index   │  │ Object Storage │  │ Cache/Queue│ │
│  │ trips/sessions │  │ travel facts   │  │ docs/log dumps │  │ jobs/hot KV│ │
│  └────────────────┘  └────────────────┘  └────────────────┘  └────────────┘ │
└───────────────────────────────────────────────────────────────────────────────┘
```

### Component Boundaries (Who Talks to What)

| Component | Owns | Can call | Must not call directly |
|-----------|------|----------|------------------------|
| Web UI | Input forms, plan display, user edits | Planning API only | LLM, databases, external APIs |
| Planning API | Request contract, auth, throttling, session lifecycle | Trip Orchestrator, Session Store | External provider APIs |
| Trip Orchestrator | End-to-end planning workflow and decisions | Retrieval Service, MCP/Tool Gateway, LLM Runtime, Policy Gate | UI layer, raw DB tables |
| Retrieval Service | Grounding context retrieval and ranking | Vector Index, Postgres | Web UI, external tool APIs |
| MCP/Tool Gateway | Standardized tool access and provider adapters | MCP servers, provider SDKs/APIs | UI layer, direct LLM prompting |
| Policy Gate | Input/output moderation, tool-use policy, budget/constraint checks | Orchestrator and LLM outputs | External APIs by itself |
| LLM Runtime | Prompt execution, tool-call planning, structured generation | Model provider APIs | Direct DB writes |
| Data Stores | Durable state, embeddings, artifacts | Called by services only | Cross-layer direct access |

### Component Responsibilities

| Component | Responsibility | Typical Implementation |
|-----------|----------------|------------------------|
| Planning API | Stable public API for trip-plan requests and sessions | REST/JSON or tRPC endpoint layer |
| Trip Orchestrator | Multi-step plan workflow: gather context, call tools, draft itinerary, validate output | Stateful workflow service (graph/state machine) |
| Retrieval Service | Pull grounded local travel knowledge for destination/date constraints | Hybrid retrieval (vector + metadata filters) |
| MCP/Tool Gateway | Encapsulate external data lookups (POI, routes, weather, transport signals) | MCP clients + provider-specific adapters |
| Policy Gate | Guardrail checks before and after model/tool usage | Rule engine + moderation checks + schema validators |
| LLM Runtime | Produces structured itinerary and calls tools when needed | OpenAI Responses API with function tools |
| Eval/Observability | Measure quality regressions and tool failure patterns | Traces + eval datasets + graders |

## Recommended Project Structure

```text
src/
├── app/                     # web routes/pages and UI state
├── api/                     # public request handlers (plan/session endpoints)
├── orchestrator/            # planning workflow graph and step executors
├── retrieval/               # ingestion, indexing, retrieval, reranking
├── tools/                   # MCP clients + provider adapters
├── policy/                  # safety, constraint validation, output checks
├── llm/                     # prompts, schemas, response/tool-call wrappers
├── domain/                  # itinerary, budget, transport/stay domain models
├── data/                    # db repositories, cache, queue producers/consumers
├── evals/                   # test datasets, graders, offline eval harness
└── observability/           # tracing, metrics, structured logs
```

### Structure Rationale

- **`orchestrator/` separate from `llm/`:** Keeps business workflow decisions independent from model vendor logic.
- **`tools/` as a boundary module:** Prevents provider-specific API details from leaking into orchestration logic.
- **`policy/` as first-class module:** Makes safety/validation explicit, testable, and reusable across flows.
- **`retrieval/` isolated from `domain/`:** Lets knowledge indexing evolve without destabilizing itinerary domain objects.

## Architectural Patterns

### Pattern 1: Orchestrator-Centric RAG + Tools

**What:** A central planner orchestrates retrieval and tool calls, then sends grounded context to the model.
**When to use:** When plan quality matters more than lowest latency, and you need control over relevance.
**Trade-offs:** More code and ops than direct model-to-datastore integration; much better control/debuggability.

**Example:**
```typescript
const context = await retrieval.fetch(userQuery, constraints);
const toolData = await toolGateway.fetchNeededData(context);
const plan = await llm.generatePlan({ userQuery, context, toolData, schema: PlanSchema });
return policy.validate(plan);
```

### Pattern 2: Strict Structured Output Contracts

**What:** Force itinerary output to match a JSON schema at generation time.
**When to use:** Always, for production trip planning where UI and pricing summaries rely on deterministic fields.
**Trade-offs:** Slightly more prompt/schema design effort; sharply lower parsing and runtime failures.

**Example:**
```typescript
const response = await client.responses.create({
  model: "gpt-5",
  input,
  text: { format: { type: "json_schema", strict: true, schema: itinerarySchema } }
});
```

### Pattern 3: Tool Access Through MCP Gateway

**What:** External capabilities are exposed as explicit tool interfaces via MCP.
**When to use:** Multiple data providers and integrations, or when you expect tool surface growth.
**Trade-offs:** Added integration layer; improved portability, permission control, and capability discovery.

## Data Flow

### Request Flow (Plan Generation)

```text
[User submits trip intent]
    ↓
[Web UI]
    ↓
[Planning API: validate/auth]
    ↓
[Trip Orchestrator]
    ↓                         ↘
[Retrieval Service]            [MCP/Tool Gateway]
    ↓                           ↓
[Grounded context bundle]   [Live external signals]
            ↘               ↙
            [LLM Runtime (tool/func calling + schema output)]
                               ↓
                    [Policy Gate + domain validators]
                               ↓
                     [Persist session + itinerary]
                               ↓
                      [Response to UI + render]
```

### State Management Flow

```text
[Session Start]
    ↓
[Create conversation/session id]
    ↓
[Each turn references prior response/session]
    ↓
[Store: user constraints + model outputs + tool traces]
    ↓
[Reuse state for refinements/regeneration]
```

### Key Data Flows

1. **Plan Synthesis Flow:** User constraints + grounded travel knowledge + live tool signals -> schema-valid itinerary.
2. **Knowledge Refresh Flow:** Curated Vietnam travel content -> chunking/embedding -> vector index -> retrieval service.
3. **Quality Flywheel Flow:** Production traces -> eval dataset curation -> grader runs -> prompt/workflow updates.

## Suggested Build Order (Roadmap Dependency Guidance)

1. **Domain contracts first**
Define itinerary schema, budget schema, and API request/response contracts before any model calls.

2. **Thin vertical slice (no external tools yet)**
Build Web UI -> Planning API -> Orchestrator -> LLM Runtime with strict JSON output and mock retrieval.

3. **Retrieval foundation**
Add ingestion + vector index + retrieval filters for destination/date/trip type.

4. **Tool gateway and MCP integrations**
Integrate one provider category at a time (e.g., weather first, then transport, then POI).

5. **Policy and trust layer**
Add guardrails, validation, and tool permission checks before broad rollout.

6. **Eval + observability hardening**
Add trace collection, regression evals, and failure dashboards.

7. **Performance and scale tuning**
Introduce caching, async jobs, and cost controls after quality baseline is stable.

Dependency chain:

```text
Schemas -> Orchestrator slice -> Retrieval -> Tool gateway -> Policy -> Evals -> Scaling
```

## Scaling Considerations

| Scale | Architecture Adjustments |
|-------|--------------------------|
| 0-1k users | Single deployable backend with modular boundaries; Postgres + one vector store |
| 1k-100k users | Split async ingestion/workers from request path; add cache and queue |
| 100k+ users | Separate planning orchestration service from retrieval/tool services; introduce regional data partitions |

### Scaling Priorities

1. **First bottleneck:** LLM/tool latency variance -> fix with caching, retries, timeout budgets, and fallbacks.
2. **Second bottleneck:** Retrieval quality drift -> fix with continuous ingestion QA and eval-driven reranking updates.

## Anti-Patterns

### Anti-Pattern 1: Model-Direct Data Access as Default

**What people do:** Skip orchestrator and let model/data integration do all retrieval.
**Why it's wrong:** Reduces control of relevance, policy, and debugging in quality-sensitive planning.
**Do this instead:** Keep orchestrator in control of retrieval/tool selection and prompt grounding.

### Anti-Pattern 2: Unstructured Itinerary Output

**What people do:** Render free-form prose directly in UI.
**Why it's wrong:** Breaks consistency for day-by-day views, cost rollups, and downstream edits.
**Do this instead:** Enforce strict schema outputs with validation gates.

### Anti-Pattern 3: Tool Sprawl Without Permissions Boundary

**What people do:** Expose many tools directly to the model without capability gating.
**Why it's wrong:** Increases unsafe/inappropriate tool use and makes failure handling opaque.
**Do this instead:** Route all tools through MCP gateway + policy checks + explicit tool metadata.

## Integration Points

### External Services

| Service | Integration Pattern | Notes |
|---------|---------------------|-------|
| LLM provider | Responses API + function/tool calls | Prefer stateful conversation handling for refinements |
| MCP servers | Host/client/server capability negotiation | Keep tools scoped by domain and permissions |
| Travel data providers (POI/transport/weather) | Adapter behind tool gateway | Never expose provider SDK directly to UI or orchestrator internals |
| Observability/eval platform | Trace ingestion + scheduled eval runs | Required to catch regressions from prompt/workflow changes |

### Internal Boundaries

| Boundary | Communication | Notes |
|----------|---------------|-------|
| UI ↔ API | HTTP/JSON | Strict request contracts, no model logic in UI |
| API ↔ Orchestrator | Internal service call | API owns auth/rate limit, orchestrator owns planning decisions |
| Orchestrator ↔ Retrieval | Typed query interface | Retrieval returns ranked evidence, not final user prose |
| Orchestrator ↔ Tool Gateway | Tool invocation contract | Centralized timeout/retry/policy wrapper |
| Orchestrator ↔ LLM Runtime | Prompt + schema contract | Runtime is replaceable, orchestration stays stable |
| Orchestrator ↔ Policy | Pre/post execution checks | Hard fail or fallback on policy violations |

## Sources

- MCP specification architecture (client-host-server, capability negotiation): https://modelcontextprotocol.io/specification/2025-06-18/architecture/index
- MCP architecture overview (host/client/server roles, data/transport layers): https://modelcontextprotocol.io/docs/learn/architecture
- OpenAI Function Calling guide (tool calling, strict mode recommendations): https://developers.openai.com/api/docs/guides/function-calling
- OpenAI Using Tools guide (tools parameter, model-selected tool use, remote MCP tools): https://developers.openai.com/api/docs/guides/tools
- OpenAI Structured Outputs guide (schema adherence and strict mode): https://developers.openai.com/api/docs/guides/structured-outputs
- OpenAI Conversation State guide (stateful conversations with Conversations API and `previous_response_id`): https://developers.openai.com/api/docs/guides/conversation-state
- OpenAI Evaluation best practices (eval-driven development, workflow complexity, continuous eval): https://developers.openai.com/api/docs/guides/evaluation-best-practices
- OpenAI Trace grading guide (trace-level diagnostics for workflow regressions): https://developers.openai.com/api/docs/guides/trace-grading
- Azure secure multitenant RAG architecture (orchestrator-centered RAG vs direct data access trade-offs): https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/secure-multitenant-rag
- Google Cloud RAG reference architectures (agent-driven orchestration + vector-backed patterns): https://docs.cloud.google.com/architecture/rag-reference-architectures

---
*Architecture research for: AI-assisted Vietnam local travel planning web app*
*Researched: 2026-03-27*
