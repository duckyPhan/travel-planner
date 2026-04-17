---
phase: quick
plan: 260417-hfd
type: execute
wave: 1
depends_on: []
files_modified:
  - .planning/PROJECT.md
autonomous: true
requirements: []
must_haves:
  truths:
    - "PROJECT.md Active requirements section contains a design system requirement referencing DESIGN.md"
    - "The requirement specifies Airbnb-inspired tokens: #222222 text, #ff385c accent, three-layer shadows, generous border-radius, Cereal VF 500-700"
    - "Phase 4 and all future UI work are explicitly scoped under this requirement"
  artifacts:
    - path: ".planning/PROJECT.md"
      provides: "Active design system requirement"
      contains: "DESIGN.md"
  key_links: []
---

<objective>
Add a formal Active requirement to PROJECT.md that mandates all UI components follow the Airbnb-inspired design system defined in DESIGN.md.

Purpose: Establish DESIGN.md as the authoritative design contract for Phase 4 and all future UI work, so every executor knows to reference it.
Output: Updated PROJECT.md with new Active requirement.
</objective>

<execution_context>
@$HOME/.claude/get-shit-done/workflows/execute-plan.md
@$HOME/.claude/get-shit-done/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@DESIGN.md
</context>

<tasks>

<task type="auto">
  <name>Task 1: Add design system requirement to PROJECT.md Active section</name>
  <files>.planning/PROJECT.md</files>
  <action>
Edit .planning/PROJECT.md to replace the current Active section content:

```
### Active

(None — all v1.0 validated requirements complete. Phase 4 adds consumption UX.)
```

With:

```
### Active

- [ ] All UI components must follow the design system defined in DESIGN.md (Airbnb-inspired: warm near-black text #222222, Rausch Red #ff385c accent, three-layer card shadows, generous border-radius 8px-32px, Cereal VF typography at weight 500-700). This requirement shapes Phase 4 and all future UI work.
```

Also update the "Last updated" line at the bottom of the file to reflect today's date (2026-04-17) and note the addition:

```
*Last updated: 2026-04-17 — added DESIGN.md design system as Active requirement for Phase 4+.*
```

Do NOT change any other section of PROJECT.md (Validated, Out of Scope, Context, Constraints, Key Decisions, etc.).
  </action>
  <verify>
    <automated>grep -q "DESIGN.md" .planning/PROJECT.md && grep -q "ff385c" .planning/PROJECT.md && grep -q "222222" .planning/PROJECT.md && grep -q "Active" .planning/PROJECT.md && echo "PASS" || echo "FAIL"</automated>
  </verify>
  <done>PROJECT.md Active section contains a single new requirement referencing DESIGN.md with the specific Airbnb design tokens (near-black #222222, Rausch Red #ff385c, three-layer shadows, border-radius, Cereal VF 500-700). No other sections modified.</done>
</task>

</tasks>

<verification>
- `grep "DESIGN.md" .planning/PROJECT.md` returns the new Active requirement line
- `grep "ff385c" .planning/PROJECT.md` confirms Rausch Red token is specified
- `grep "222222" .planning/PROJECT.md` confirms near-black text token is specified
- `grep "Cereal VF" .planning/PROJECT.md` confirms typography requirement
- The Validated and Out of Scope sections remain unchanged
</verification>

<success_criteria>
PROJECT.md has exactly one new Active requirement that references DESIGN.md and specifies the core Airbnb design tokens. No other sections are modified.
</success_criteria>

<output>
After completion, create `.planning/quick/260417-hfd-add-design-md-airbnb-design-system-as-ac/260417-hfd-SUMMARY.md`
</output>
