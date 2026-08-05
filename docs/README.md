# Frontend Next.js Template — Documentation Portal

This file is the entry point for project-specific truth in a repository that adopts this template.

Use it first to understand:

- where canonical documentation lives
- which documents are authoritative for a given task
- the highest-risk contracts, assumptions, and conventions to load before making changes

Do not use this file as a changelog.

---

## How To Use This Portal

Start here, then load only the docs relevant to the task.

Recommended reading order:

1. This file
2. One or more docs under `docs/` that match the task
3. Code and tests in the affected area

For most tasks, load only:

- one core architecture or conventions doc
- one or more matching feature docs
- one runtime doc when routing, rendering, persistence, device, or release behavior matters
- one product doc only when feature intent, invariants, or forbidden states matter

Documentation map:

- `docs/architecture.md`
  - repo structure, dependency direction, module boundaries, and shared layering rules
- `docs/platform-nextjs.md`
  - Next.js App Router, rendering, request handling, routing, server/client boundaries, and deployment-specific rules
- `docs/platform-patterns.md`
  - reusable React state, side-effect, boundary, and component patterns
- `docs/conventions.md`
  - React, TypeScript, naming, formatting, and code organization conventions
- `docs/contracts.md`
  - backend, route, deep-link, storage, and cross-module contract rules
- `docs/operations.md`
  - CI, environments, build and release, deployment, and runtime gotchas
- `docs/testing-strategy.md`
  - testing scope, layering, helpers, coverage expectations, and verification guidance
- `docs/platform-patterns.md`
  - reusable state, side-effect, boundary, and component patterns for Next.js frontend projects
- `docs/verification-matrix.md`
  - risk-based verification guidance for common change categories
- `docs/risk-tier-model.md`
  - risk classification, required reviewers, verification floor, and rollout expectations by change tier
- `docs/scale-readiness.md`
  - growth checkpoints, performance watchpoints, and likely next constraints
- `docs/release-governance.md`
  - rollout, rollback, freeze, approval, and incident-linked release rules
- `docs/compatibility-policy.md`
  - backwards-compatibility expectations for routes, APIs, persisted state, and integrations
- `docs/security.md`
  - trust boundaries, auth surfaces, secret handling, and privileged flows
- `docs/resilience.md`
  - failure modes, retries, degradation posture, and rollback guidance
- `docs/integration-policy.md`
  - outbound dependency governance, SDK usage, compatibility, and versioning rules
- `docs/data-governance.md`
  - ownership, retention, lifecycle, compatibility, and sensitive-data handling rules
- `docs/features/`
  - one file per durable feature area
  - `docs/features/guild-site.md` — the RAISE guild website (all routes, data layer, invariants)
- `docs/design-system/DESIGN_SYSTEM.md`
  - binding UI/design contract for the RAISE guild site (theme, utilities, shared components, page conventions)
- `docs/architecture/`
  - deeper architecture notes when one file is not enough
  - include ADRs under `docs/architecture/adr/` when major decisions need durable rationale
- `docs/product/`
  - product intent, invariants, and forbidden states for major flows

Repository-level onboarding remains in:

- `README.md`

If a task changes current project reality, update the relevant file above in the same change set.

If the target repository is still being bootstrapped, treat the paths above as the intended documentation layout and create only the files that are justified by the work.

## Adoption Checklist

When adopting this template into a real repository:

1. Replace this portal title, architecture summary, repository model, and highest-risk facts with project-specific truth
2. Mark unused platform, contract, product, or feature docs as intentionally unused, or delete them
3. Fill in real local, CI, release, migration, and smoke verification commands
4. Define the affected-scope coverage gate before enforcing coverage in CI
5. Link the first real feature docs under `docs/features/` and remove example-only claims
6. Update `README.md` so onboarding, setup, and template usage guidance match the copied repository

---

## Source Of Truth Policy

- `AGENTS.md`
  - how contributors and agents should work
- `docs/README.md`
  - top-level project portal, document inventory, and high-risk summary
- `docs/*.md`
  - detailed source of truth by topic
- `docs/product/*.md`
  - product intent, invariants, edge cases, and forbidden states for major flows
- `README.md`
  - onboarding-focused repository guidance
- code, config, route, navigation, build, and generated artifacts
  - the executable implementation and generated artifacts that must stay aligned with docs

When a change affects contracts, architecture, operations, data shape, or feature behavior:

- update the matching topical doc
- update `docs/README.md` if the portal, document map, or top-level summary changes
- update `README.md` if onboarding or setup changes

If no existing doc cleanly fits the new context, create a new doc under `docs/`, `docs/features/`, `docs/architecture/`, or `docs/product/` and link it here plus in `docs/README.md`.

---

## Repository Model

Default template target:

- Next.js App Router frontend
- TypeScript
- feature-based structure
- Next.js App Router, Server Components, Client Components, route handlers, server actions, and deployment runtime boundaries

Recommended runtime layout:

```text
app/                         # only when the framework requires root file-system routes
src/
  app/                       # app bootstrap, composition, and non-file-system app wiring
  features/
    <feature>/
      ui/
      state/
      data/
      routes/
  core/
    design/
    i18n/
    navigation/
    network/
    storage/
    testing/
docs/
  features/
```

Recommended ownership rules:

- `app/`
  - framework-owned file-system routes only when required by the selected runtime
- `src/app`
  - app bootstrap, platform composition, non-file-system router wiring, and top-level providers only
- `src/features/<feature>/ui`
  - screens, routes, components, and presentation mapping owned by the feature
- `src/features/<feature>/state`
  - state containers, hooks, selectors, and UI-facing orchestration owned by the feature
- `src/features/<feature>/data`
  - repositories, DTO mapping, persistence, and API or SDK adapters
- `src/features/<feature>/routes`
  - route declarations or navigation seams when the feature owns explicit route wiring
- `src/core/design`
  - design system and reusable UI primitives only; required home for UI repeated across multiple features
- `src/core/i18n`
  - shared locale infrastructure and cross-feature language wiring
- `src/core/navigation`
  - shared navigation primitives, not feature logic
- `src/core/network`, `src/core/storage`
  - true cross-cutting platform infrastructure only
- `src/core/testing`
  - test-only helpers and shared verification utilities

Default platform assumptions:

- Next.js-only rules live in `docs/platform-nextjs.md`
- Server Component, Client Component, route handler, middleware, and server action boundaries must stay explicit
- native-only and Expo-specific assumptions do not belong in this template

Default import boundary rules:

- `app/` and `src/app` may import feature public entry points and `src/core/*`
- a feature may import its own internals and `src/core/*`
- a feature must not import another feature's internals; cross-feature access must use a documented public entry point or shared contract
- `src/core/design` must not import feature code, route files, platform SDKs, or app bootstrap code
- platform adapters may import platform SDKs, but shared feature logic and shared UI primitives must not

If the real repository intentionally chooses a different structure, document the exception here and in `docs/architecture.md`.

---

## Contract Surface

Default canonical external surfaces for this template:

- backend API contracts
- route and deep-link contracts
- local persistence contracts
- navigation argument contracts
- analytics, push, or other SDK event surfaces when intentionally exposed

Common external contract examples:

- REST or GraphQL backend expectations
- route segment and search-param assumptions
- deep-link patterns
- navigation argument keys
- persisted local state shapes
- SDK event names or payload assumptions

Default contract policy:

- one feature owns each durable contract surface for its write path
- do not duplicate route or deep-link aliases without an explicit compatibility reason
- document compatibility-sensitive payloads and stored shapes when released clients depend on them

If aliases or deprecated entry points exist, list them explicitly and note whether they are supported.

---

## Principal Engineering Controls

Use this section to keep architecture decisions reviewable as the project grows. Replace template examples with concrete repository facts during adoption.

### Ownership Matrix

Maintain a small ownership table for durable surfaces. Each row should name the owner, write path, public entry point, contract doc, and verification command.

| Surface | Owner | Write Path | Public Entry Point | Contract Doc | Verification |
| --- | --- | --- | --- | --- | --- |
| Example feature | `docs/features/<feature>.md` | Feature-owned module only | Documented feature API or route | `docs/contracts.md` | Affected unit and contract tests |

Required ownership surfaces:

- feature write paths
- public package or module APIs
- API routes, events, queues, deep links, navigation arguments, or CLI commands
- persisted data shapes, migrations, cache keys, and generated clients
- privileged integrations such as auth, payments, notifications, analytics, storage, or third-party SDKs

### ADR Threshold

Create or update an ADR under `docs/architecture/adr/` when a decision:

- changes dependency direction or module boundaries
- introduces a new shared abstraction, framework, platform, package, or runtime
- changes a public contract, persisted shape, migration strategy, or compatibility window
- changes release, rollback, deployment, or incident response expectations
- accepts a meaningful tradeoff that future maintainers should not rediscover

ADRs should state context, decision, alternatives considered, consequences, rollback or migration notes, and the date of adoption.

### Breaking-Change Policy

Default to additive changes for public contracts and persisted data. A breaking change requires:

- named owner
- affected consumers
- migration plan
- compatibility window or explicit reason one is impossible
- rollback path
- contract tests or snapshot coverage
- release note or operational notice when users, clients, or downstream services are affected

Document the change in `docs/contracts.md`, a transport-specific contract doc, `docs/data-governance.md`, or `docs/release-governance.md` as appropriate.

### Boundary Verification

Every adopted repository should define mechanical checks for architectural boundaries. Until the real command exists, document the intended command here.

Recommended verification targets:

- import boundaries between features, core/shared modules, app/bootstrap code, and platform adapters
- public API entry points for packages or modules
- forbidden deep imports
- generated client or schema drift
- route, event, queue, deep-link, or navigation contract snapshots

### Verification Floor By Risk

| Risk Tier | Minimum Verification | Documentation Requirement |
| --- | --- | --- |
| Low | Focused unit tests or targeted local check for the touched behavior | Update docs only if project truth changes |
| Medium | Affected unit tests plus lint/typecheck or platform equivalent | Update relevant topical docs when behavior or contracts change |
| High | Affected unit, integration, and contract tests; rollback notes; owner review | Update contracts, operations, release, or data-governance docs |
| Critical | Full affected-scope verification, rollout plan, rollback plan, monitoring or smoke checks, incident fallback | ADR plus release-governance and operations updates |

Raise the tier when the change touches auth, money movement, data deletion, migrations, public APIs, generated clients, release automation, security boundaries, or cross-package dependency direction.

---

## Highest-Risk Facts

Default high-risk facts for a Next.js frontend template:

Runtime separation:

- Next.js App Router, Server Components, Client Components, route handlers, server actions, and deployment runtime boundaries must stay explicitly owned
- shared hooks or UI packages must not become dumping grounds for runtime-specific logic

Routing and navigation:

- route arguments, search params, and deep-link parsing must have a single owning feature
- routing and navigation should not become the hidden home of auth rules or feature policy

State and compatibility:

- state ownership should remain traceable through feature-owned seams
- persisted local state, cache keys, and serialized models require compatibility discipline once released

SDK and privileged surfaces:

- analytics, push, permissions, and device APIs should sit behind explicit seams
- secret-bearing flows, privileged tokens, and environment-specific handling must be documented in `docs/security.md`

Feature ownership:

- one feature owns each write path for a durable concept; cross-feature writes require an explicit documented seam
- UI repeated two or more times must be extracted to a reusable component at the narrowest valid ownership level
- shared modules must not quietly become a second home for feature logic

Only keep genuinely repo-critical facts here once the template becomes a real project. Move detail into the matching topical docs.

---

## Testing Targets

Minimum expectation per feature:

- unit tests for core logic
- integration or contract tests for affected boundaries
- end-to-end coverage for critical journeys
- explicit regression coverage for bug fixes
- complete unit coverage for changed business rules, selectors, and state transitions in the affected scope
- integration, contract, or flow coverage for changed boundaries when the feature owns an integration seam

Full-repository coverage gates are optional until this repository documents the coverage metric, excluded files, threshold, and CI command that enforces it.

---

## Verification Commands

- format: `pnpm format`
- lint: `pnpm lint`
- lint and format check: `pnpm check`
- typecheck: `pnpm typecheck`
- test: `pnpm test`
- build: `pnpm build`

Recommended additions once the repository is real:

- import-boundary verification command for feature, core, design-system, and platform-adapter rules
- Next.js verification command such as `pnpm build`, `pnpm test:web`, or `pnpm e2e`
- accessibility verification for changed interactive UI, such as lint rules, component accessibility tests, or end-to-end checks
- visual-regression verification for shared design primitives or layout-sensitive changes

---

## Task Routing Guide

Use this quick routing guide to decide which docs to load before editing:

- architecture or refactor work:
  - `docs/architecture.md`
  - `docs/platform-patterns.md`
  - related feature docs
- runtime-specific work:
  - `docs/platform-nextjs.md`
  - `docs/platform-patterns.md`
  - related feature docs
- API or integration work:
  - `docs/contracts.md`
  - `docs/integration-policy.md`
  - `docs/operations.md`
  - related feature docs
- persistence or cache work:
  - `docs/architecture.md`
  - `docs/data-governance.md`
  - `docs/operations.md`
  - related feature docs
- security or auth work:
  - `docs/security.md`
  - `docs/contracts.md`
  - related feature docs
- resilience or incident-prone work:
  - `docs/resilience.md`
  - `docs/operations.md`
  - `docs/integration-policy.md` when external dependencies are involved
- product behavior work:
  - related feature doc
  - relevant file under `docs/product/`
- test-heavy changes:
  - `docs/testing-strategy.md`
  - `docs/verification-matrix.md`
  - related feature docs
- scale or performance work:
  - `docs/scale-readiness.md`
  - `docs/operations.md`
  - related feature docs

Keep the loaded context minimal. Read deeper only when the task requires it.

---

## Maintenance Rules

- keep this file short, navigational, and high-signal
- update it when the project portal or document map changes
- do not duplicate large amounts of detail that belong in topical docs
- when reality changes, update docs in the same change set as the code
