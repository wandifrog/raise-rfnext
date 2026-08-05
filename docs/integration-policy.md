# Integration Policy

Use this file for rules governing backend and platform integrations.

## Typical Topics

- API or SDK client ownership
- retry, timeout, and backoff defaults
- idempotency and deduplication rules
- analytics, deep-link, CMS, webhook, and external-call governance
- compatibility windows for external contracts

## Default Template Guidance

- each external dependency should have a clear owning seam rather than being called ad hoc from multiple features
- API, SDK, CMS, analytics, and deep-link behavior should be wrapped behind feature-aware or platform-aware adapters
- retries, deduplication, and idempotency expectations must be documented for actions that can be triggered more than once
- compatibility-sensitive payloads, route contracts, and event names should not be changed casually once external systems depend on them
- new SDK adoption should document ownership, data exposure, and rollout risk before broad feature use
