# Pitfalls Research

**Domain:** AI-powered Vietnam local travel planning web app (planning-only v1)
**Researched:** 2026-03-27
**Confidence:** MEDIUM

## Critical Pitfalls

### Pitfall 1: Treating LLM Output As Ground Truth

**What goes wrong:**
The app returns confident itineraries with closed venues, fictional POIs, or wrong opening hours.

**Why it happens:**
Teams ship “generate and display” without a verification layer against live place data.

**How to avoid:**
Require a post-generation validator that checks every suggested POI for `business_status`, opening windows, and geographic existence before showing the final plan.

**Warning signs:**
- More than 3-5% of sampled POIs fail existence/open-now checks.
- Support complaints mention “closed,” “doesn’t exist,” or “wrong hours.”
- Generated plans contain many “popular listicle” venues but low local fit.

**Phase to address:**
Phase 2: Planner Constraint Engine + POI Verification

---

### Pitfall 2: Quoting Unvalidated Prices As “Estimated Total Cost”

**What goes wrong:**
Users receive budgets that are materially wrong when they try to act (especially flights/hotels).

**Why it happens:**
Price/availability is volatile; teams reuse search results without final repricing.

**How to avoid:**
Use a two-step pricing flow: draft estimate -> mandatory revalidation pass for volatile components. Label stale components with timestamp and confidence band.

**Warning signs:**
- Quote-to-recheck delta exceeds 10-15% on common routes/dates.
- Frequent “price changed at checkout” feedback.
- No timestamp on fare/hotel components in response payloads.

**Phase to address:**
Phase 1: Domain Data Contracts & Freshness Policy

---

### Pitfall 3: Ignoring Temporal-Spatial Feasibility

**What goes wrong:**
Itineraries look good textually but are physically impossible (overlaps, impossible transfers, overpacked days).

**Why it happens:**
Pure LLM sequencing without constraint solving/validation.

**How to avoid:**
Add hard checks: no overlap, minimum transit buffers, opening-hour compatibility, max daily activity load, and route sanity. Regenerate failing segments only.

**Warning signs:**
- High % of plans violate transit or opening-hour constraints.
- Activities hop across distant districts multiple times/day.
- Users manually delete half the itinerary before use.

**Phase to address:**
Phase 2: Planner Constraint Engine + POI Verification

---

### Pitfall 4: No Vietnam-Specific Seasonality/Holiday Logic

**What goes wrong:**
Recommendations look generic and miss local peak effects (Tet spikes, crowding, limited inventory).

**Why it happens:**
Global prompts/models without local calendar and domestic travel behavior rules.

**How to avoid:**
Encode Vietnam holiday windows, destination seasonality tags, and “peak-risk multipliers” into scoring and cost ranges.

**Warning signs:**
- Holiday-week plans priced like normal weeks.
- Domestic routes with known peaks show no crowding or price warnings.
- User feedback: “this is not realistic for Tet/holiday travel.”

**Phase to address:**
Phase 1: Domain Data Contracts & Freshness Policy

---

### Pitfall 5: Cost Blowups From Unbounded LLM + Tool Calls

**What goes wrong:**
Per-plan margin collapses due to excessive retries, long prompts, and expensive map/place calls.

**Why it happens:**
No per-request budget, no prompt reuse, no model routing, no quota guardrails.

**How to avoid:**
Set hard per-plan budgets (token + tool-call), route steps to smaller models where acceptable, use prompt caching structure, and cap map/place fields to minimum required.

**Warning signs:**
- Cost per generated plan trends upward week-over-week.
- Repeated 429/retry storms inflate token use.
- Place/details requests are 5-10x itinerary item count.

**Phase to address:**
Phase 3: Cost Governance & Quotas

---

### Pitfall 6: Building on Test/Cached Travel Data and Assuming Production Fidelity

**What goes wrong:**
Prototype quality appears high in staging but fails in production with stale/incomplete coverage issues.

**Why it happens:**
Teams treat sandbox/test feeds as representative of live inventory.

**How to avoid:**
Document dataset tiers (test vs production), run parity tests, and block launch until real-data acceptance thresholds are met.

**Warning signs:**
- Large mismatch between staging and production quote accuracy.
- “Worked in demo, wrong in real date/city” reports.
- No explicit source tier metadata in logs.

**Phase to address:**
Phase 1: Domain Data Contracts & Freshness Policy

---

### Pitfall 7: No Continuous Quality Evals (Only Ad-hoc Spot Checks)

**What goes wrong:**
Recommendation quality regresses silently after prompt/model/data changes.

**Why it happens:**
No reproducible eval dataset, no feasibility grader, no regression gates.

**How to avoid:**
Define an eval suite: factuality, feasibility, cost accuracy band, personalization match, and local-context fit. Gate releases on score deltas.

**Warning signs:**
- Quality debates rely on anecdotes, not metrics.
- Prompt edits ship directly to prod.
- Rising user edits/abandons with unchanged backend “success” metrics.

**Phase to address:**
Phase 4: Quality Evals & Guardrails

---

### Pitfall 8: Rate-Limit and Fallback Blindness

**What goes wrong:**
Under load, APIs throttle; planner degrades into partial or low-quality outputs with no transparency.

**Why it happens:**
Missing backoff/queueing and missing fallback hierarchy for data providers.

**How to avoid:**
Implement provider-aware retry with jittered exponential backoff, circuit breakers, and explicit “degraded mode” responses (with reduced claim strength).

**Warning signs:**
- Spikes in 429s and timeout errors during traffic peaks.
- Plan generation latency and failure rate jump together.
- Users receive generic plans with missing transport/stay details.

**Phase to address:**
Phase 5: Production Monitoring & Peak-Season Ops

---

## Technical Debt Patterns

| Shortcut | Immediate Benefit | Long-term Cost | When Acceptable |
|----------|-------------------|----------------|-----------------|
| Single monolithic prompt for full plan | Fast MVP demo | Hard to debug, expensive tokens, poor controllability | Only first prototype week |
| No POI/fare revalidation | Faster response | Trust erosion and user churn | Never |
| Hardcode heuristic time buffers | Easy implementation | Fails across cities/traffic/holiday conditions | Temporary until constraint engine exists |
| Always use highest-tier model | Better first-pass quality | Unsustainable unit economics | Only for offline eval baselines |

## Integration Gotchas

| Integration | Common Mistake | Correct Approach |
|-------------|----------------|------------------|
| Flight pricing APIs | Use initial search fare as final | Reprice/confirm immediately before presenting final cost |
| Flight offer APIs | Ignore offer expiration / stale offer IDs | Persist and enforce offer expiry; refresh offer before order creation |
| Places APIs | Request broad expensive fields by default | Use minimal field masks per itinerary stage |
| Geocoding (public OSM Nominatim) | Use public endpoint as production backend | Self-host or paid provider; respect strict usage policy limits |
| LLM API | Retry aggressively without budget awareness | Exponential backoff + retry caps + per-plan spend caps |

## Performance Traps

| Trap | Symptoms | Prevention | When It Breaks |
|------|----------|------------|----------------|
| Synchronous fan-out to many APIs per plan | High p95 latency, timeout cascades | Orchestrate in stages with caching and bounded parallelism | >200-500 daily plans depending on quota |
| Recomputing unchanged plan context every turn | Rising token cost with stable usage | Stable-prefix prompts + prompt caching-friendly structure | As soon as conversational follow-ups increase |
| No quota-aware scheduler | Random throttling, burst failures | Quota-aware queue with provider budgets | Holiday demand spikes |

## Security Mistakes

| Mistake | Risk | Prevention |
|---------|------|------------|
| Exposing map/travel provider keys client-side without restrictions | Key abuse and cost leakage | Restrict keys by origin/IP/API and proxy sensitive calls server-side |
| Prompt injection from external content (reviews/blog text) | Malicious tool calls or policy bypass | Strict tool allowlists, content sanitization, and policy checks before tool execution |
| Logging full user trip conversations with PII by default | Privacy/regulatory risk | PII redaction and retention windows; structured audit logs only |

## UX Pitfalls

| Pitfall | User Impact | Better Approach |
|---------|-------------|-----------------|
| Presenting one “best” plan without confidence/assumptions | Users over-trust brittle details | Show confidence badges and explicit assumptions per section |
| Hiding uncertainty in cost estimates | Perceived dishonesty when prices change | Show min-mid-max ranges and "last verified" timestamps |
| No “why this recommendation” explanation | Low trust, poor correction loop | Explain constraints used (budget, time, distance, opening hours) |

## "Looks Done But Isn't" Checklist

- [ ] **Cost estimate:** Includes verification timestamp and freshness window for volatile items.
- [ ] **POI recommendations:** Each item has existence + business status + opening-hour validation.
- [ ] **Itinerary feasibility:** No overlap, transit-time checks, and day load limits pass automatically.
- [ ] **Rate-limit resilience:** 429 handling, queueing, and degraded-mode responses are tested.
- [ ] **Unit economics:** Per-plan token/tool budget and alert thresholds are enforced.

## Recovery Strategies

| Pitfall | Recovery Cost | Recovery Steps |
|---------|---------------|----------------|
| Bad POI recommendations in production | MEDIUM | Hotfix verifier rules, re-run affected plans, notify users with corrected alternatives |
| Large quote-vs-actual price gaps | HIGH | Add revalidation step, recalculate historical error bands, downgrade claim language until stable |
| API cost spike | MEDIUM | Activate emergency budget caps, switch to cheaper model routing, disable non-critical enrichments |
| Holiday-period failure surge | HIGH | Turn on peak-season mode (tighter quotas, fewer optional calls, stronger caching), prewarm hot routes |

## Pitfall-to-Phase Mapping

| Pitfall | Prevention Phase | Verification |
|---------|------------------|--------------|
| LLM output treated as truth | Phase 2 | <2% invalid POIs in weekly audit set |
| Unvalidated prices | Phase 1 | Quote-to-recheck median delta within target band |
| Temporal-spatial infeasibility | Phase 2 | >95% plans pass hard feasibility checks |
| Missing Vietnam seasonality logic | Phase 1 | Peak-holiday test set includes warnings and adjusted ranges |
| Cost blowups | Phase 3 | Cost per plan stays below budget threshold with alerts |
| Test-data illusion | Phase 1 | Staging-prod parity report required before release |
| No continuous evals | Phase 4 | Release blocked on eval regression gates |
| Rate-limit/fallback blindness | Phase 5 | Load test passes with graceful degradation and no crash loops |

## Sources

- Amadeus Flight APIs tutorial (fare confirmation and volatility): https://developers.amadeus.com/self-service/apis-docs/guides/developer-guides/resources/flights/
- Amadeus test vs production data characteristics: https://developers.amadeus.com/self-service/apis-docs/guides/developer-guides/test-data/
- Amadeus rate limits: https://developers.amadeus.com/self-service/apis-docs/guides/rate-limits-745
- Duffel offers expiration and refresh guidance: https://duffel.com/docs/api/offers/get-offer-by-id
- OpenAI cost optimization guide: https://developers.openai.com/api/docs/guides/cost-optimization
- OpenAI prompt caching guide: https://developers.openai.com/api/docs/guides/prompt-caching
- OpenAI rate limits guide: https://developers.openai.com/api/docs/guides/rate-limits
- OpenAI pricing page: https://openai.com/api/pricing/
- Google Maps pricing and billing model: https://developers.google.com/maps/billing-and-pricing/pricing
- Google Places usage, quotas, and billing: https://developers.google.com/maps/documentation/places/web-service/usage-and-billing
- Google Place Details fields (business status/opening hours): https://developers.google.com/maps/documentation/places/web-service/legacy/details
- OSM Nominatim usage policy: https://operations.osmfoundation.org/policies/nominatim/
- Iti-Validator paper (temporal inconsistency in LLM itineraries): https://arxiv.org/abs/2510.24719
- TTG paper (constraint-satisfaction via symbolic optimization): https://arxiv.org/abs/2410.16456
- Vaiage paper (quality lift from external API + agent coordination): https://arxiv.org/abs/2505.10922
- Vietnam holiday airfare pressure example (Tet 2025): https://e.vnexpress.net/news/business/companies/airfares-for-tet-2025-rise-by-9-4798909.html
- SEO Travel/North9 exploratory error-rate study (lower confidence): https://north9.agency/ai-travel-itineraries/

---
*Pitfalls research for: AI-powered Vietnam local travel planning web app*
*Researched: 2026-03-27*
