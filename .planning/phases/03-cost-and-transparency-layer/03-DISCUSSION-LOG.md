# Phase 3: Cost and Transparency Layer - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-04-10
**Phase:** 03-cost-and-transparency-layer
**Areas discussed:** Cost model, Breakdown, Confidence, UI display, Reconciliation

---

## Cost Model

| Option | Description | Selected |
|--------|-------------|----------|
| Curated estimate tables | Extend destination data files with rough cost tables per tier/destination | |
| AI-generated estimates | Ask LLM to generate costs from training data | |
| Both with reconciliation | Both sources + blended result | ✓ |
| You decide | AI picks best approach | |

**User's choice:** Both curated and AI estimates with reconciliation

---

## Breakdown

| Option | Description | Selected |
|--------|-------------|----------|
| Daily total only | Per-day total directional cost only | |
| Category breakdown | Per-day + per-category split: food, stay, activities, transport | |
| Category breakdown + total summary | Full: per-item, per-day, per-category summary, grand total | ✓ |

**User's choice:** Full transparency breakdown across all levels

---

## Confidence

| Option | Description | Selected |
|--------|-------------|----------|
| Color-coded confidence | Green/amber/red badge based on source agreement | ✓ |
| Freshness timestamp | Last-updated date with confidence decay | |
| You decide | AI designs best confidence signals | |

**User's choice:** Color-coded confidence badges (high/medium/low based on agreement between curated and AI estimates)

---

## UI Display

| Option | Description | Selected |
|--------|-------------|----------|
| Separate cost section | Dedicated cost section near the end (itinerary-first) | |
| Inline per item | Each item shows estimated cost inline | |
| Both — separate summary + inline | Per-item inline costs + summary section at bottom | ✓ |

**User's choice:** Both inline per-item costs and a dedicated summary section

---

## Reconciliation

| Option | Description | Selected |
|--------|-------------|----------|
| Show both ranges | Display both curated and AI ranges side by side | |
| Use AI, validate against curated | AI primary, flag outliers vs curated | |
| Blended average | Average of both sources with confidence based on agreement | ✓ |

**User's choice:** Blended average. Confidence: ≤20% diff → green, 20-50% diff → amber, >50% diff → red.

---

## Deferred Ideas

- Real-time market pricing (v2)
- Multi-option cost comparison (v2)
- Historical cost trends
