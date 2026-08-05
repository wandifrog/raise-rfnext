# Contracts

Use this file for durable backend, route, content, caching, and persistence contract rules.

## Default Template Guidance

- keep backend request and response expectations stable once released clients depend on them
- route and deep-link ownership should be explicit so one feature owns parsing, argument validation, and fallback behavior
- cached-state, persisted-state, and content-model changes should be treated as real compatibility events once released clients depend on them
- CMS, webhook, or content-boundary behavior should document required fields, optional fields, and fallback behavior
- route, storage, and repository contracts should not leak platform-specific assumptions into shared feature seams
- public feature entry points are contracts once other routes or features import them

## Canonical Client Contract Example

Use this shape as a starter for route, backend, and persisted-state contracts:

```text
route: /booking/[bookingId]
owner: src/features/booking/
required params: bookingId
optional params: source
invalid params: render not-found or route-level recovery state

backend response:
  data: stable user-facing payload
  meta.requestId: used for support and logs
  error.code: stable enum mapped to feature-owned UI states

persisted state:
  key: booking:draft:v1
  owner: booking feature
  migration: additive fields only unless release notes document reset behavior

public feature entry point:
  file: src/features/booking/index.ts
  exports: BookingScreen, bookingRoutes, useBookingSummary
  rule: exports are stable for route composition; internals remain private
```
