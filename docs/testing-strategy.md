# Testing Strategy

Default template coverage rule:

- changed business rules, selectors, and state transitions should have complete unit coverage in the affected scope
- changed repository, routing, persistence, network, serialization, or platform seams should have integration or flow coverage at the boundary they affect
- full-repository coverage gates are optional until the target repository defines the metric, excluded files, and CI enforcement command

## Recommended Defaults

- unit tests for business rules, selectors, and feature-owned state transitions
- integration tests for repositories, persistence, network, and serialization boundaries
- end-to-end coverage for critical journeys
- accessibility checks for changed interactive UI and navigation flows
- regression tests for every bug fix
- coverage gates in CI for changed code, affected packages, or explicitly documented strict suites

## Layer Guidance

- test feature-owned state and orchestration before broad UI snapshots
- test repositories against realistic serialization, persistence, or API behavior when they own integration logic
- use end-to-end tests decisively for routing, auth, and multi-boundary flows
- test accessibility behavior where interaction can regress: labels, keyboard behavior, focus movement, validation messages, dialogs, and disabled/loading states
- keep platform-specific test strategy aligned to the relevant platform doc when runtime behavior matters
- avoid relying on visual or component-only tests as the sole proof of business correctness

## Verification Guidance

- run the smallest meaningful test set while iterating
- run the repository's top-level verification command before merging changes that affect architecture, shared primitives, platform adapters, or contracts
- run import-boundary verification after feature-ownership, core, design-system, or platform-adapter changes once that command exists
- expand verification when a change touches routing, persistence, auth, or release-sensitive code
- expand verification when a change touches shared design primitives because one component can affect many screens
- bug fixes are not complete until the failing behavior is covered by an automated regression test

## Canonical Test Folder Example

Use the following as the default reference for how test folders should be organized in a React-based app.

```text
app/__tests__/index.test.tsx
src/features/<feature>/data/__tests__/
src/features/<feature>/hook/__tests__/
src/features/<feature>/model/__tests__/
src/features/<feature>/Screen/__tests__/
src/features/<feature>/state/__tests__/
src/core/design/__tests__/
src/core/network/__tests__/
src/core/storage/__tests__/
src/core/navigation/__tests__/
```

Use that as the default rule:

- co-locate tests in a nearby `__tests__/` folder instead of creating one global test directory
- route-entry tests stay near `app/`
- feature tests stay inside the owning feature subtree
- shared primitive tests stay under the owning core package such as `src/core/design/__tests__/`
- transport and SDK seam tests stay under `src/core/network/__tests__/` or the platform adapter's owning folder
- navigation and storage tests stay under their owning core packages or platform adapter folders

This test-folder model keeps ownership obvious, reduces cross-feature drift, and makes it easier to enforce affected-scope coverage expectations per boundary.
