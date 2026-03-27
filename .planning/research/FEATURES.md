# Feature Research

**Domain:** AI-powered Vietnam local travel planning web app
**Researched:** 2026-03-27
**Confidence:** MEDIUM

## Feature Landscape

### Table Stakes (Users Expect These)

Features users assume exist. Missing these = product feels incomplete.

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Structured trip intake (destination, dates, start city, budget, trip type) | Every major AI planner starts from clear constraints and preferences. | LOW | Must support Vietnamese input language and domestic city aliases. |
| One-click day-by-day itinerary generation | Core expectation of AI trip planners (Mindtrip, Expedia/Booking AI flows). | MEDIUM | Keep to project decision: return one best plan, not option bundles. |
| Map-linked itinerary (pins, distance awareness, reorderable stops) | Users expect itinerary + map in one flow, not text-only plans. | MEDIUM | Google Maps list/save/share and import patterns set baseline UX expectations. |
| Food/activity recommendations embedded per day | Travelers commonly use AI for local experiences and restaurant picks. | MEDIUM | Must tie suggestions to time blocks and area to reduce zig-zag routing. |
| Directional budget estimate (total + per-day) | Users compare options quickly and need budget fit before booking. | MEDIUM | For v1: directional estimates only, with confidence/warning labels. |
| Domestic transport coverage in-plan (flight/train/bus options) | Vietnam local trips often mix transport modes; users expect practical route choices. | HIGH | Include transfer buffers and realistic check-in/check-out timing. |
| Shareable itinerary for group trips | Group planning and collaboration are mainstream in current products. | MEDIUM | v1 can start with read-only share link before full co-edit. |
| Basic in-trip utility (offline-ready plan + translation prompts) | In-trip assistance is now normal AI usage, especially navigation/translation. | MEDIUM | Export concise offline trip pack; translation can be lightweight prompt helpers in v1.x. |

### Differentiators (Competitive Advantage)

Features that set the product apart. Not required, but valuable.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Vietnam holiday/crowd-aware planning (Tet/weekend peaks) | Produces realistic plans for domestic demand spikes, not generic itineraries. | MEDIUM | Use holiday calendar + destination crowd heuristics to avoid overbooked slots. |
| Vietnam multimodal optimizer (bus/train/flight in one decision engine) | Strong local advantage where travelers frequently compare intercity modes. | HIGH | Optimize for total door-to-door time, price band, and comfort preferences. |
| “Single Best Plan” ranking with transparent tradeoffs | Reduces decision fatigue and aligns exactly with product v1 thesis. | HIGH | Show why this is best: cost, travel-time efficiency, and activity fit score. |
| Local-first recommendation graph (district-level food/activities) | Better relevance than global-tourist suggestions; stronger trust for locals. | HIGH | Prioritize Vietnamese-language/local-review signals and seasonal context. |
| Weather-aware re-planning (rain/heat fallback options) | High practical value in Vietnam where weather shifts can invalidate plans quickly. | MEDIUM | Swap indoor/outdoor activities and adjust transit windows automatically. |
| “Import inspiration” (photo/screenshot/link → draft itinerary) | Matches emerging AI planner UX and shortens planning from social discovery. | MEDIUM | Good v1.x feature after core planner quality is stable. |

### Anti-Features (Commonly Requested, Often Problematic)

Features that seem good but create problems.

| Feature | Why Requested | Why Problematic | Alternative |
|---------|---------------|-----------------|-------------|
| Full booking + payments in v1 | Feels “complete” and monetizable immediately. | Explodes scope (supplier contracts, refunds, failures, support burden). | Keep v1 planning-only with outbound deep links and booking notes. |
| “Real-time exact price” for every item | Users want perfect cost certainty. | High data/commercial complexity and fragile reliability in early product stage. | Directional estimates + clear freshness/confidence labels in v1. |
| Multi-option plan bundles (3-10 itineraries) | Seems helpful and “more AI”. | Conflicts with single-best-plan strategy; increases cognitive load. | Return one ranked plan with small, targeted tweak controls. |
| Fully autonomous trip execution without review | “Autopilot travel” sounds futuristic. | Trust boundary remains real; users still expect control for key decisions. | Human-in-the-loop approvals for major plan changes. |
| Expanding to international-first coverage early | Bigger TAM narrative. | Dilutes local Vietnam quality and slows iteration on core segment. | Win domestic/local Vietnam use cases first, then expand. |

## Feature Dependencies

```text
Structured Trip Intake
    └──requires──> User Preference/Profile Model
                         └──enables──> Single Best Plan Ranking

Single Best Plan Ranking
    ├──requires──> Local Recommendation Graph
    ├──requires──> Transport Data Layer (flight/train/bus)
    └──requires──> Cost Estimation Engine

Map-Linked Itinerary
    └──requires──> Geocoded POI + Routing/Distance Layer

Weather-Aware Replanning
    └──requires──> Baseline Itinerary + Weather Feed + Fallback POIs

Shareable Itinerary
    └──requires──> Stable Trip Object + Permissions Model

Multi-option bundles ──conflicts──> Single Best Plan product strategy
Real-time exact pricing everywhere ──conflicts──> v1 delivery scope
```

### Dependency Notes

- **Single Best Plan requires recommendation, transport, and cost layers:** ranking quality collapses without all three.
- **Map-linked itinerary requires geocoded POIs:** otherwise day plans are text-only and hard to execute.
- **Weather-aware replanning depends on a baseline plan:** replanning is an optimization pass, not a first-pass planner.
- **Multi-option bundles conflict with v1 thesis:** introducing options weakens product clarity and validation signal.

## MVP Definition

### Launch With (v1)

Minimum viable product — what's needed to validate the concept.

- [ ] Structured trip intake + constraints capture — foundation for all plan quality.
- [ ] Single best day-by-day Vietnam itinerary (stay, transport, food/activities) — core value promise.
- [ ] Directional total cost estimate + per-day budget rollup — required for decision usefulness.
- [ ] Map-linked itinerary view — execution practicality, not just inspiration.
- [ ] Basic share link (read-only) — supports couple/family planning workflows.

### Add After Validation (v1.x)

Features to add once core is working.

- [ ] Weather-aware fallback suggestions — add when users start executing plans in real trips.
- [ ] Inspiration import (photo/screenshot/link) — add when acquisition shifts from prompt-first to discovery-first.
- [ ] Lightweight in-trip helper (translation + quick local Q&A) — add when retention during trip matters.

### Future Consideration (v2+)

Features to defer until product-market fit is established.

- [ ] Booking and transaction workflows — requires deeper operations/support stack.
- [ ] Near-real-time pricing infrastructure — requires dedicated supplier/data integrations.
- [ ] Cross-border/global expansion — only after domestic/local playbook is repeatable.

## Feature Prioritization Matrix

| Feature | User Value | Implementation Cost | Priority |
|---------|------------|---------------------|----------|
| Structured trip intake | HIGH | LOW | P1 |
| Single best itinerary generation | HIGH | HIGH | P1 |
| Map-linked itinerary | HIGH | MEDIUM | P1 |
| Directional budget estimation | HIGH | MEDIUM | P1 |
| Domestic multimodal transport planning | HIGH | HIGH | P1 |
| Shareable itinerary (read-only first) | MEDIUM | MEDIUM | P2 |
| Weather-aware replanning | MEDIUM | MEDIUM | P2 |
| Inspiration import (photo/screenshot/link) | MEDIUM | MEDIUM | P2 |
| In-trip translation/helper | MEDIUM | MEDIUM | P3 |
| Full booking/payments | HIGH | HIGH | P3 (defer by scope) |

**Priority key:**
- P1: Must have for launch
- P2: Should have, add when possible
- P3: Nice to have, future consideration

## Competitor Feature Analysis

| Feature | Competitor A (Mindtrip) | Competitor B (Booking.com / Expedia) | Our Approach |
|---------|--------------------------|--------------------------------------|--------------|
| AI itinerary + personalization | Fast customizable itineraries from conversational prompts and preferences. | AI planner is moving from standalone tool into full booking journey support. | One best itinerary optimized for Vietnam domestic practicality, not generic breadth. |
| Collaboration & shared planning | Real-time collaboration, group chat, shared collections. | Group/chat-assisted planning (Expedia Romie) and AI-supported trip operations. | Start with simple share, then add co-edit where it improves conversion. |
| In-trip support | Nearby recommendations, receipts/reservations in one place. | 24/7 AI trip support, AI voice support, reservation change support. | Focus on execution-critical local needs: transport changes, weather fallback, translation hints. |
| Content-to-plan import | Supports imported Google pins and media-based planning starts. | Expanding conversational + contextual support inside broader ecosystem. | Add social/screenshot import after core planner quality is validated. |

## Sources

- Mindtrip product features (itinerary, collaboration, receipts, Google Pins import, events): https://mindtrip.ai/
- Expedia Romie + AI itinerary and group-trip features (Spring Product Release 2024): https://www.expedia.com/newsroom/spring-product-release-2024/
- Booking.com agentic/GenAI features (trip support, voice support, flight summaries, embedded AI companion): https://news.booking.com/bookingcom-debuts-agentic-ai-innovations-adding-to-its-robust-suite-of-genai-tools-for-customers/
- Booking.com Global AI Sentiment Report 2025 (planning/in-trip AI usage patterns, trust/autonomy signals): https://news.booking.com/bookingcom-releases-the-global-ai-sentiment-report/
- Agoda Vietnam AI adoption (11 Mar 2026) and local use cases: https://www.agoda.com/press/ms-my/81-of-vietnamese-travelers-want-to-use-ai-to-plan-their-next-trip-agoda-report-finds/
- Agoda Tet 2026 Vietnam domestic-travel trend (22% domestic rise, 50% planning domestic): https://www.agoda.com/press/tet-2026-travel-trends-vietnamese-travelers-choose-to-explore-home-destinations-agoda-finds/
- Google Maps offline usage constraints/help: https://support.google.com/maps/answer/6291838
- Google Maps saved lists and collaborator sharing behavior: https://support.google.com/maps/answer/7280933
- VeXeRe transport comparison signals (bus/flight/train in one screen) via official iOS App Store listing: https://apps.apple.com/rw/app/vexere-book-bus-flight-train/id1183279479

---
*Feature research for: AI-powered Vietnam local travel planning web app*
*Researched: 2026-03-27*
