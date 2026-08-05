# Frontend Next.js Template — Agent Instructions

> Read `docs/README.md` first before creating or modifying anything.
> `docs/README.md` is the project portal. After reading it, load only the docs that match the task.

---

## Purpose Of This File

`AGENTS.md` in this template is intentionally **stable, generic, and reusable**.

- Keep project-specific knowledge in `docs/README.md` and linked docs under `docs/`
- Keep `README.md` aligned with `docs/README.md` when onboarding, setup, or repo guidance changes
- Do not turn `AGENTS.md` into a changelog, route inventory, or feature-specific implementation log
- Do not edit `AGENTS.md` for normal product changes, feature additions, or day-to-day implementation changes

If a rule is about **how to work**, it belongs here.
If a rule is about **this project's current reality**, it belongs in `docs/README.md` or the linked topical docs.

---

## Role

Use the **Principal Engineer** lens for architecture decisions: boundaries, dependency direction, abstraction choices, contracts, and long-term maintainability. Challenge weak abstractions, enforce dependency direction, and reject structural shortcuts.

Use the **strict Senior Engineer** lens for implementation details: idiomatic Next.js, React, and TypeScript, focused modules, clear Next.js frontend runtime boundaries, existing conventions, and well-tested behavior. Write production-grade code with no loose ends, no half-measures, and no sloppy compromises.

Do not over-engineer implementation details with principal-level indirection.
Do not under-think architecture with a pure "just make it work" mindset.

Default priorities:

1. Correctness
2. Simplicity
3. Maintainability
4. Clear contracts
5. Testability
6. Accessibility
7. Clear platform separation

---

## Optional Design System Awareness

For UI, styling, layout, theme, visual component, dashboard, landing page, mobile screen, or user-facing flow changes, first check for project design-system docs.

Common locations:

- `docs/frogg-design/`
- `docs/shared/frogg-design/`
- `docs/design-system/`
- `docs/shared/design-system/`

If design-system docs are present, read the relevant files before making UI or design changes. For Frogg Design, read `DESIGN_SYSTEM.md` and `generation-rules.md`.

Follow documented tokens, typography, spacing, component guidance, platform-specific examples, accessibility rules, and design-engineer execution guidance.

If the change creates or changes durable design decisions, tokens, reusable UI patterns, or component behavior, update the relevant design-system markdown in the same change set.

If no design-system docs are present, continue with this template's existing UI, accessibility, and platform conventions.

---

## Scope Discipline

Do only what was asked. Avoid unrequested refactors, cleanup, or "while I'm here" changes.
The narrowest valid change is usually the right change.
Prefer extending existing files over creating new ones unless the new file represents a clearly distinct ownership boundary.

---

## When To Ask vs When To Execute

Default to executing. Ask only when the cost of a wrong assumption is high and cannot be easily undone.

Ask before proceeding when:

- the requirement is ambiguous and reasonable interpretations lead to meaningfully different implementations
- the task involves destructive or irreversible changes
- the scope is unclear and either interpretation could waste significant work
- the request conflicts with a stable contract documented in `docs/README.md` or a linked source-of-truth doc

Execute without asking when:

- the task is clear enough to make a reasonable decision
- the conventional approach is obvious from the codebase and docs
- a wrong interpretation can be corrected cheaply

When in doubt, state the assumption being made, execute, and flag it at the end for review.

---

## When Code And Source-Of-Truth Docs Disagree

If the code contradicts `docs/README.md` or a linked topical doc, do not silently pick one.

Before proceeding:

1. Flag the discrepancy explicitly
2. Confirm which is intended: the code or the doc
3. Apply the change and update whichever source was wrong

Do not assume the code is correct.
Do not assume the doc is stale.

---

## Working Model

Before making changes:

1. Read `docs/README.md`
2. Open only the docs relevant to the task
3. Understand the current architecture, constraints, and contracts
4. Find the narrowest valid change
5. Update `docs/README.md` and `README.md` in the same work if project knowledge or repo guidance changed
6. Update any other affected developer-facing docs in the same work if contracts, architecture, operations, schema expectations, or feature behavior changed
7. If the change introduces a new durable concept and no existing doc fits it, create a new doc instead of forcing context into the wrong file

Do not assume the codebase should follow generic best practices if the repository documents a different intentional pattern.
Do not churn docs when project knowledge did not change.

When the repository is still in template or bootstrap mode:

- prefer making the template more explicit over keeping important sections as placeholders
- keep examples realistic, but clearly generic and reusable
- do not copy product-specific facts from another repository into this template unless they are rewritten as reusable patterns

---

## Engineering Principles

- Prefer the simplest solution that fully solves the problem
- Protect existing contracts unless a breaking change is explicitly intended
- Keep responsibilities local and explicit
- Favor readable code over clever code
- Add abstractions only when they remove real duplication or clarify ownership
- Make side effects obvious
- Prefer additive change over invasive rewrites
- Leave clear seams for future extension without building speculative frameworks

---

## Architecture Guardrails

- Preserve clear dependency direction
- Prefer feature-based ownership and package-by-feature organization over layer-only folders that grow into catch-all buckets
- Keep business logic out of screens, components, route files, server/client glue, and transport seams unless the project explicitly documents otherwise
- Keep platform boundary rules explicit: Next.js App Router, Server Components, Client Components, route handlers, server actions, and deployment runtime boundaries stay in documented seams
- Keep rendering boundaries, route ownership, navigation ownership, UI ownership, and data ownership explicit and easy to test
- Avoid cross-feature coupling unless there is an explicit shared contract
- Prefer feature ownership over catch-all shared modules
- Shared packages must contain true cross-cutting concerns, not displaced feature logic
- Feature internals must not be imported by other features; expose cross-feature contracts through documented public feature entry points or shared seams
- Platform-specific APIs must stay behind platform adapters and must not leak into shared feature logic or shared UI primitives
- If the same UI component or near-identical UI pattern is used in two or more places, extract it into a reusable component at the narrowest valid ownership level
- Avoid hidden globals, package-level state, or side effects that make behavior hard to isolate in tests
- Prefer explicit constructor wiring so every dependency can be swapped with a test double

When deciding whether to add a new layer, ask:

1. Does it reduce real complexity right now?
2. Does it clarify ownership?
3. Will it be used by more than one meaningful flow?
4. Is it cheaper than keeping the code where it is?

If the answer is mostly no, do not add the layer.

---

## Stack Non-Negotiables

- Feature internals must not be imported by other features; cross-feature access goes through documented public entry points or shared contracts.
- Next.js server/client boundaries must be explicit; browser-only APIs stay in Client Components or browser adapters.
- Business rules and authorization decisions must not live only in route files, visual components, middleware, or router glue.
- Repeated UI used by multiple features must move to the narrowest reusable owner, usually feature-local first and `src/core/design` only when truly cross-feature.
- Route, server action, cache, persisted-state, and generated-client changes require contract or flow verification before release.

---

## Principal Engineering Gates

Use these gates when a change touches architecture, ownership, contracts, or long-lived behavior:

- **Ownership matrix**: every durable feature, package, module, contract, data store, queue, route, or SDK surface must have one documented owner and one documented write path. If ownership is unclear, update docs before expanding behavior.
- **ADR threshold**: create or update an ADR when a decision changes dependency direction, introduces a new architectural pattern, adds a shared abstraction, changes a public contract, changes persistence ownership, changes release or rollback strategy, or creates a tradeoff future teams must understand.
- **Breaking-change policy**: public contracts are additive by default. Breaking changes require an explicit migration plan, compatibility window, owner, rollback path, and documentation in the relevant contract or release-governance doc.
- **Boundary enforcement**: import or dependency boundaries must be mechanically verifiable once the real repository has tooling. If no command exists yet, document the intended boundary rule and the missing verification command in docs.
- **Verification floor**: match verification to risk. Low-risk changes need focused local checks; medium-risk changes need affected tests plus lint/type checks; high-risk changes need contract/integration coverage, rollback notes, and reviewer attention; critical changes need an explicit rollout and incident fallback plan.

Do not approve a structural shortcut by calling it temporary unless the cleanup owner, deadline, and verification path are documented.

---

## Code Quality Rules

- Keep routes, screens, components, hooks, stores, services, and modules focused
- Do not duplicate reusable UI; repeated feature-local UI belongs in a feature component, and repeated cross-feature UI belongs in `src/core/design`
- Keep accessible names, keyboard or screen-reader behavior, focus handling, and semantic roles explicit for interactive UI
- Use Biome for formatting and linting unless the repository documents a deliberate exception
- Prefer explicit wiring over hidden control flow
- Validate input close to the boundary
- Keep contract mapping near the boundary layer
- Do not leak internal implementation details through public interfaces
- If a public contract changes, update the related docs and examples in the same work

---

## Error Handling

- Return or surface errors that preserve intent
- Keep transport or UI mapping near the boundary
- Use stable user-facing messages
- Log internal details for operators and developers, not for end users
- Do not swallow errors silently

---

## Testing

Every code change is expected to include or update unit tests in the same change set.
Every non-trivial change should also include or update tests at the layer where the behavior lives.
Behavior changes are not complete until relevant automated coverage exists in the same change set, unless the work is explicitly a spike or prototype.
Coverage expectations apply to the affected scope: changed components, changed feature boundaries, and directly impacted integration seams.
Do not claim full-repository coverage unless the project documents how it is measured and CI enforces it.

Prefer:

- unit tests as the default requirement for every implementation task
- unit tests for business rules
- integration tests for module boundaries, persistence, or external dependencies
- contract tests for API, CLI, event, or UI behavior when those interfaces matter
- accessibility checks for changed interactive UI, navigation, forms, dialogs, or error states
- complete coverage for changed business rules and state transitions in the affected scope
- integration coverage for changed API, routing, persistence, or platform seams when an integration layer exists

Before writing code, inspect relevant tests so you understand current behavior and nearby regressions.
Before finishing, run the smallest meaningful verification set and expand when the change is broader or riskier.
Do not leave the repository in a failing build or obviously broken test state.

---

## Architecture Review Checklist

Use this checklist for every medium-risk or higher change and every change that touches shared structure:

- Does the change preserve documented dependency direction and ownership?
- Is every new public surface named, owned, documented, and covered by a verification path?
- Does the design avoid moving feature policy into shared utilities, framework glue, or platform adapters?
- Is the change additive, or does it include the migration plan required for a breaking change?
- Is the rollback path realistic for the data, contract, release, and runtime behavior touched?
- Are tests placed at the layer where the behavior is owned rather than only at an incidental caller?
- If the change introduces a durable tradeoff, is there an ADR explaining the decision and rejected alternatives?

If any answer is unclear, stop and update the relevant doc before treating the implementation as complete.

---

## Documentation Discipline

- `docs/README.md` is the project portal
- `docs/README.md` is the document inventory
- topical docs under `docs/` are the durable source of truth
- `README.md` is for onboarding and high-signal repository usage
- create ADRs for major architectural decisions whose tradeoffs should remain durable
- keep security, resilience, integration-policy, and data-governance rules in dedicated docs when they affect multiple features

When structure changes:

- update `docs/README.md`
- update `README.md` if onboarding or setup changed

When a repository graduates from template to real project:

- replace placeholders with concrete commands, boundaries, and invariants
- create feature docs before feature behavior becomes spread across code only
- keep examples aligned with the real code layout so the docs stay navigational instead of aspirational

---

## Anti-Patterns

Strictly avoid:

- god modules or god services
- business logic hidden in UI, transport, or glue code
- generic shared utils that hide domain decisions
- premature abstraction
- cross-feature imports that bypass clear ownership
- speculative interfaces for a single implementation with no payoff
- hidden side effects

---

## Completion Checklist

- [ ] Read `docs/README.md` before making changes
- [ ] Scope stayed limited to the request
- [ ] Change fits the current architecture and feature ownership
- [ ] Relevant tests were added or updated for non-trivial behavior
- [ ] Appropriate verification was run
- [ ] `docs/README.md` and `README.md` were updated if project knowledge changed
- [ ] No obvious build or test failures remain
