# Data Governance

Use this file for durable rules about data ownership, lifecycle, compatibility, and operational safety.

## Typical Topics

- local database or storage ownership
- cache lifecycle and invalidation
- retention windows
- migration compatibility windows
- sensitive-data handling expectations

## Default Template Guidance

- each durable data concept should have a clear owning feature for writes and migration decisions
- cache lifetime, invalidation triggers, and source-of-truth rules must be documented before multiple features depend on the same local state
- once local schemas, serialized payloads, or route-bound persisted state are released, compatibility should be treated as a real contract
- sensitive data should have explicit storage, retention, and deletion expectations across Next.js frontend contexts
- migration rollout expectations should be documented whenever changes can strand users on older app versions
