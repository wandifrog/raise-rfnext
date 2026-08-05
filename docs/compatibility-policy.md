# Compatibility Policy

Use this file for backwards-compatibility rules across routes, APIs, persisted state, and integrations.

## Default Template Guidance

- backend and route contracts should be additive-first
- persisted-state and local-storage changes should preserve compatibility for the documented migration window
- event names, content models, and semantic meanings should not change silently
- external integrations should document supported versions and removal expectations

## Compatibility Classes

- backend request and response contracts
- route segments, search params, deep links, and navigation arguments
- local storage, cache, and persisted state
- CMS or content-model contracts
- SDK or client-facing abstractions

## Change Rules

- additive fields are preferred over destructive renames
- deprecations should identify owners and removal triggers
- if a change breaks compatibility intentionally, document the migration path and rollback posture in the same change set
