# RAISE Guild — Design System

Futuristic sci-fi gaming aesthetic inspired by RF Online: black space background, neon
cyan/blue + purple accents, glassmorphism panels, glow effects, smooth Framer Motion
reveals. Dark mode only (`.dark` is set on `<html>` permanently).

## Stack

- Next.js 16 App Router (`src/app/*`), React 19, TypeScript strict
- Tailwind CSS v4 (CSS-first config in `src/app/globals.css`)
- shadcn/ui (style `base-nova`, **Base UI primitives — use `render` prop, NOT Radix `asChild`**)
- Framer Motion via shared client wrappers, Lucide icons
- Biome for lint/format (2-space indent, double quotes)

## Typography

- `font-heading` → Orbitron. ALL headings, stat values, nav brand, timers. Always add
  `uppercase` + wide tracking (`tracking-wider`, or `tracking-[0.25em]`+ for labels/eyebrows).
- `font-sans` (default) → Rajdhani. Body text.
- Numbers/timers: add `tabular-nums`.

## Color & effect utilities (defined in globals.css)

Tokens: `background`, `foreground`, `card`, `muted`, `muted-foreground`, `border`,
`primary` (neon cyan-blue), `secondary`, `accent`, `destructive` + neon palette:
`neon-cyan`, `neon-blue`, `neon-purple`, `neon-magenta` (usable as `text-neon-cyan`,
`bg-neon-purple/10`, `border-neon-cyan/40`, `from-neon-blue`, …).

Custom utilities:

| Utility | Effect |
|---|---|
| `glass` | translucent panel + backdrop blur + subtle border |
| `glass-strong` | more opaque variant (nav, sheets, modals) |
| `neon-border-cyan` / `neon-border-purple` | 1px neon border + outer/inner glow |
| `glow-cyan` / `glow-purple` | box-shadow glow |
| `glow-text-cyan` / `glow-text-purple` | neon text-shadow |
| `text-gradient-neon` | cyan→blue→purple gradient text (hero/page titles) |
| `bg-grid` | sci-fi grid lines background |
| `hover-glow` | on hover: glow + lift `-translate-y-0.5` (already on GlowCard) |

Animation utilities: `animate-float`, `animate-pulse-glow`, `animate-shimmer`,
`animate-scanline`, `animate-aurora`, `animate-spin-slow`.

Accent discipline: cyan is the primary accent; purple is the secondary. Alternate them
(e.g. even/odd cards) — never introduce other accent hues except: emerald for
"Ongoing"/success, `destructive` red for warnings, amber only for VICTORY/gold moments.

## Shared components (ALWAYS use these — do not reinvent)

```tsx
import { GlowCard } from "@/components/shared/glow-card";
// <GlowCard accent="cyan"|"purple"|"none" corners hover={false} className>…</GlowCard>
// The default surface for ALL content panels.

import { PageHeader } from "@/components/shared/page-header";
// <PageHeader eyebrow="Guild Intel" title="Enhancement Rate" description="…">{extra}</PageHeader>
// REQUIRED at the top of every inner page (not home).

import { SectionHeading } from "@/components/shared/section-heading";
// <SectionHeading eyebrow title description align="center"|"left" /> — home sections.

import { Reveal, Stagger, StaggerItem } from "@/components/shared/motion-primitives";
// Client wrappers around framer-motion. <Reveal delay={0.1}> for blocks,
// <Stagger><StaggerItem>… for grids/lists. Safe to use inside server pages.

import { CountdownTimer } from "@/components/shared/countdown-timer";
// <CountdownTimer event={weeklyEvent} accent="cyan"|"purple" /> — realtime, hydration-safe.

import { EventStatusBadge } from "@/components/shared/event-status-badge";
// <EventStatusBadge event={weeklyEvent} /> — live Upcoming/Ongoing/Finished badge.
```

shadcn/ui available: `button, card, badge, input, table, accordion, dialog, select,
skeleton, sheet, separator, tooltip` at `@/components/ui/*`.

Base UI notes:
- Link-as-button: `<Button render={<Link href="/rules" />}>Guild Rules</Button>`
- Select: `<Select value={v} onValueChange={setV}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="x">X</SelectItem>…`
- Accordion: `<Accordion><AccordionItem value="a"><AccordionTrigger>Q</AccordionTrigger><AccordionContent>A</AccordionContent></AccordionItem></Accordion>`
- Button default size is small (`h-8`); hero CTAs: `size="lg"` + `px-6 text-base h-11` overrides.

## Data & schedule (single source of truth — NEVER hardcode content in pages)

`@/lib/guild-data`: `site` (name, tagline, discordUrl, disclaimer), `guildStats`,
`enhancementRates` (per `EquipmentType`: weapon|armor|shield|accessory) + `equipmentLabels`
+ `enhancementWarning`, `guildRules`, `newsItems`, `galleryItems`, `guildMembers` +
`memberClasses`, `faqItems`. Stats/rules carry a `LucideIcon` in `.icon`.

`@/lib/schedule`: `weeklyEvents` (Guild Raid Min 19:00 WIB, Guild Expedition Min 20:00 WIB,
Guild War Sab 21:00 WIB, PvP Training Rab 20:30 WIB), `getEventStatus`, `getNextOccurrence`,
`getThisWeekOccurrence`, `getCountdownParts`, `formatEventTime`, `formatEventDay`,
`WIB_DAY_NAMES`, `eventStatusLabels`, `formatLastOnline`. All WIB (UTC+7), week = Senin–Minggu,
statuses reset weekly.

## Page conventions

- Pages are **server components**; interactive parts live in `src/features/<feature>/`
  client components (`"use client"`).
- Page shell: `<div className="mx-auto max-w-7xl px-4 sm:px-6 pb-16">` starting with `<PageHeader …>`.
- Section spacing on home: `py-16 md:py-24`.
- Export `metadata` with an English `description` from every page.
- Content voice: ALL content in English, MMO gaming tone. Times stay in WIB (UTC+7),
  e.g. "Sunday • 19:00 WIB". Headings/labels in English gaming style ("BATTLE SCHEDULE",
  "WAR ROOM").
- Tailwind v4 canonical gradients: use `bg-linear-to-r/b/br` (NOT `bg-gradient-to-*`,
  Biome flags it).
- Icons: lucide, `size-4` inline / `size-5` in card headers / `size-6+` decorative.
- Loading UX: client components that depend on time/window render `Skeleton` until mounted.
- Hydration safety: NEVER call `Date.now()`/`Math.random()` during server render or initial
  client render — gate behind `useEffect` (see CountdownTimer pattern).
- Accessibility: semantic headings order, `aria-label` on icon-only buttons, alt text on
  images, keyboard-reachable interactions.
- Responsive: mobile-first; grids `grid gap-4 sm:grid-cols-2 lg:grid-cols-3` style; tables
  wrap in `overflow-x-auto`.
- Images: use `next/image` with explicit sizes; gallery SVGs are in `/public/gallery/*.svg` (1600×900).
