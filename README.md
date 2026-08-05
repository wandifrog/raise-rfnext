# RAISE Guild — RF Online Next Fan Website

The official member hub of the **Raise** guild in RF Online Next: event schedules with
realtime WIB countdowns, enhancement rate reference, guild news, member roster, gallery,
rules, and FAQ — in a futuristic sci-fi neon theme (black / neon cyan / purple,
glassmorphism, glow effects).

> Fan website — not affiliated with the game publisher.

## Stack

- Next.js 16 (App Router, `src/` layout, React Compiler) + TypeScript strict
- Tailwind CSS v4 (CSS-first config in `src/app/globals.css`)
- shadcn/ui (`base-nova` style, Base UI primitives)
- Framer Motion (via shared wrappers in `src/components/shared/motion-primitives.tsx`)
- Lucide icons, Biome (lint + format)

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
```

Other commands:

```bash
npm run build   # production build (all routes prerender statically)
npm run lint    # biome check
npm run format  # biome format --write
npx tsc --noEmit
```

## Where things live

| Path | Purpose |
| --- | --- |
| `src/app/<route>/page.tsx` | Server-component pages (home, events, enhancement, members, news, gallery, rules, faq) |
| `src/features/<feature>/` | Page-owned client components |
| `src/components/shared/` | Cross-page primitives (GlowCard, PageHeader, countdown, status badge, motion) |
| `src/components/layout/` | Navbar, Footer, animated site background |
| `src/components/ui/` | shadcn/ui components |
| `src/lib/guild-data.ts` | ALL site content (stats, rules, news, members, FAQ, gallery, enhancement rates) |
| `src/lib/schedule.ts` | Weekly event schedule + WIB time math (countdowns, Upcoming/Ongoing/Finished) |
| `docs/design-system/DESIGN_SYSTEM.md` | Binding design contract — read before any UI change |

## Editing content

All copy and data are centralized in `src/lib/guild-data.ts` and the event schedule in
`src/lib/schedule.ts` (`weeklyEvents`). Edit those files — never hardcode content in pages.
Event times are WIB (UTC+7); statuses and countdowns reset weekly (week = Monday→Sunday WIB).
