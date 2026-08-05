# Platform Patterns

Use this file for reusable React patterns that apply inside Next.js frontend features:

- feature ownership
- state ownership
- side-effect boundaries
- API client seams
- shared component discipline

Do not put route handler, Server Component, deployment, React Native, or Expo rules here. Keep Next.js runtime rules in `docs/platform-nextjs.md`.

## Default Template Guidance

- keep feature ownership explicit so shared folders do not become a second home for feature logic
- state transitions and side effects should start from intentional feature seams, not from random UI helpers
- API client seams should stay stable and easy to replace in tests
- shared components should stay presentational unless a broader rule is explicitly documented
- shared components are required when the same UI component or near-identical pattern is used in two or more places
- platform-specific SDKs, globals, and runtime APIs must stay behind platform adapters or platform docs
- route, navigation, and deep-link behavior should remain at platform-aware seams rather than leaking into shared primitives

## Canonical Feature Flow

Use this flow as the default for shared React feature behavior:

```text
route or screen entry
  -> feature public entry point
  -> feature-owned UI component
  -> feature hook/state container
  -> repository or API client seam
  -> mapper normalizes contract payload into feature state
  -> UI renders loading, empty, degraded, error, or ready state
```

App Router, server rendering, request handling, and deployment-specific behavior should stay in platform docs or adapters, not in shared feature primitives.

## Reuse Decision Rule

Use this placement rule before copying UI:

```text
one use only
  -> keep local
two or more uses inside one feature
  -> extract feature-owned component
two or more uses across features
  -> extract shared design/component primitive
```

## Platform Adapter Rule

Use platform adapters when shared feature logic needs runtime-specific behavior:

```text
shared feature logic
  -> feature data seam or core interface
  -> Next.js adapter
  -> framework API, browser API, server runtime API, storage API, or router API
```

Do not branch on platform inside shared design primitives or generic hooks unless the branching is the documented purpose of that adapter.
