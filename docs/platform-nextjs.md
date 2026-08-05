# Platform: Web Next.js

Use this doc when the task depends on:

- App Router structure
- server and client boundaries
- rendering strategy
- route ownership
- request and response handling
- deployment shape

Architecture assumptions:

- feature-based organization
- explicit route ownership
- explicit server and client boundaries
- UI and data ownership stay easy to trace and test

## Canonical Next.js Pattern

Use this shape as the default for App Router projects:

```text
app/(area)/resource/[id]/page.tsx
  -> loads server-only route data or validates params
  -> renders feature entry component from src/features/<feature>/
  -> client component owns browser-only interaction
  -> server action or route handler maps external contracts near the boundary
```

Default rules:

- keep `app/` focused on routing, layouts, metadata, request boundaries, and server/client composition
- keep durable feature state, mappers, and UI under `src/features/<feature>/`
- do not call browser-only APIs from Server Components
- document cache, revalidation, and dynamic rendering choices when they affect user-visible freshness

## Boundary Rules

- Server Components may load server-safe data and compose feature entry points, but should not own feature policy
- Client Components are required for browser-only APIs, local interactive state, effects, and event handlers
- Server Actions and Route Handlers must map request/response contracts near the boundary and delegate business decisions to feature seams
- cache tags, revalidation intervals, dynamic rendering, and no-store choices must be documented when they affect correctness or freshness
- auth, tenant, locale, and feature-flag context should be established at route or server seams before entering feature logic

## Verification Guidance

- run typecheck and lint for every Next.js change
- run a web build when changing routing, metadata, server/client boundaries, cache behavior, or env usage
- run accessibility or end-to-end checks when changing forms, dialogs, navigation, auth flows, or keyboard-visible interactions
