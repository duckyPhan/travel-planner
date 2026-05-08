# Plan 03 Summary — Page-Level Compliance Fixes

**Phase:** 1000-improve-ux-ui-and-checking-design-md
**Plan:** 03
**Status:** Complete
**Completed:** 2026-05-08

## What Was Done

- `src/app/page.tsx`: removed duplicate local `<header>` block (brand name now served exclusively by SiteHeader); input panel sticky offset `lg:top-8` → `lg:top-[80px]`
- `src/app/plan/[slug]/share-page-subtitle.tsx`: new `"use client"` component with bilingual guard (Vietnamese / English)
- `src/app/plan/[slug]/page.tsx`: subtitle replaced with `<SharePageSubtitle />`; outer padding `py-8` → `pt-4 pb-8`
- `src/app/plan/[slug]/read-only-itinerary.tsx`: rootMargin `-48px` → `-112px`; desktop map `top: 48` → `top: 112`, `calc(100vh - 48px)` → `calc(100vh - 112px)`

## Files Modified

- `src/app/page.tsx`
- `src/app/plan/[slug]/page.tsx`
- `src/app/plan/[slug]/share-page-subtitle.tsx` (new)
- `src/app/plan/[slug]/read-only-itinerary.tsx`
