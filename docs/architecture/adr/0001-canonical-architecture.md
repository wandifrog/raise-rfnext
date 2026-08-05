# ADR 0001: Adopt Feature-Based Next.js Architecture

## Status

Accepted

## Context

The template needs a default architecture for Next.js App Router projects without hiding server/client boundaries inside shared React folders.

## Decision

Adopt feature-based Next.js architecture with explicit App Router, Server Component, Client Component, route handler, and server-action boundaries.

## Consequences

- server/client behavior remains intentional and reviewable
- feature state and data boundaries stay testable
- shared UI does not absorb route or server policy

## Alternatives Considered

- a plain React SPA template and why App Router projects need server/client rules
- one combined React web/native template and why Next.js runtime rules deserve their own template

## Related Docs

- `docs/architecture.md`
- `docs/platform-nextjs.md`
- `docs/platform-patterns.md`
