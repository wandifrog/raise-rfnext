# Feature: Guild Website (all routes)

The entire site is one durable feature area: a static-prerendered informational hub for
the RAISE guild in RF Online Next. No backend, no auth, no persistence — all data is
compiled in from `src/lib/guild-data.ts` and `src/lib/schedule.ts`.

## Routes

| Route | Content | Client interactivity |
| --- | --- | --- |
| `/` | Hero, guild stats, Raid/Expedition countdowns, schedule preview, news preview, CTA | parallax hero, countdowns, status badges |
| `/events` | Weekly event timeline with live status + per-event countdown | status badges, countdowns |
| `/enhancement` | Enhancement rate tables per equipment type + RNG warning | search, equipment filter |
| `/members` | Guild roster table | search, class filter, sortable columns |
| `/news` | News card grid (featured + grid) | category filter |
| `/gallery` | Screenshot grid | category filter, dialog lightbox with keyboard nav |
| `/rules` | 7 numbered rule cards + enforcement notice | none (server + reveal animations) |
| `/faq` | Accordion of 5 questions + CTA | accordion |

## Invariants

- All user-visible copy is English; event times are always WIB (UTC+7).
- Weekly events reset per WIB week (Monday 00:00 → Sunday 24:00). A weekly event is
  `upcoming` before its slot, `ongoing` during, `finished` after — computed only via
  `src/lib/schedule.ts` helpers. Never re-implement time math in components.
- Time-dependent rendering happens client-side after mount (skeleton first) to avoid
  hydration mismatches; `Date.now()` is never called during SSR/first client render.
- Content lives exclusively in `src/lib/guild-data.ts` / `src/lib/schedule.ts`.
- UI follows `docs/design-system/DESIGN_SYSTEM.md` (GlowCard/PageHeader/motion wrappers,
  cyan-primary purple-secondary accent discipline).
- Gallery images are locally generated SVG placeholders in `public/gallery/` (1600×900);
  replace with real screenshots by editing `galleryItems` in guild-data.
