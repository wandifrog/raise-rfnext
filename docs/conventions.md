# Conventions

Document the repository's implementation defaults here once the target project is real.

## Recommended Topics

- feature and file naming
- route, screen, and component organization
- public feature entry points and import boundaries
- hook and state-container conventions
- async and side-effect ownership
- mapper placement
- accessibility defaults for interactive UI
- error handling conventions
- test naming and helper placement

## Default Template Guidance

- prefer feature-owned folders over broad shared catch-all modules
- keep route files, screens, components, hooks, and state containers predictably organized so ownership stays legible
- keep UI presentational where possible and move business logic into feature-owned state or orchestration seams
- extract repeated UI into reusable components whenever the same component or near-identical pattern appears in two or more places
- expose cross-feature integration through public feature entry points instead of importing another feature's internals
- keep interactive UI accessible by default: semantic element or role, accessible name, focus behavior, keyboard behavior, and error association
- keep async ownership explicit so retries, cancellation, and stale-state behavior are easy to reason about
- keep mappers close to the boundary they translate rather than in generic utility buckets
- use Biome as the default formatter and linter for TypeScript, JavaScript, JSX, and TSX
- keep error handling stable and intentional so UI messaging and operator signals do not drift per feature

## Biome Rule

Biome is the canonical formatting and linting tool for this template:

- use `pnpm biome format --write .` for formatting
- use `pnpm biome lint .` for linting
- use `pnpm biome check .` when CI should verify formatting and lint together
- do not introduce ESLint, Prettier, or overlapping formatters unless the repository documents a specific rule gap that Biome does not cover
- keep TypeScript type checking separate from Biome with the project TypeScript command
- accessibility checks may use additional tooling when Biome does not cover the required UI behavior, but that tooling should complement Biome rather than replace it

## Shared Component Rule

Reusable UI is mandatory once repetition appears:

- if repeated only inside one feature, put the component under `src/features/<feature>/ui` or the feature's local component folder
- if repeated across multiple features, move it to `src/core/design`
- keep shared components presentational; feature policy, data loading, permissions, and navigation decisions stay in feature-owned seams
- do not create a shared component for one-off UI unless it is part of the design system or an explicitly documented primitive

## Import Boundary Rule

Default import boundaries:

- route files and app bootstrap code import feature public entry points, not arbitrary feature internals
- each feature exposes intentional cross-feature surface from `src/features/<feature>/index.ts`
- feature code may import `src/core/*`, but `src/core/*` must not import feature code
- `src/core/design` may depend on design tokens and presentational primitives only
- platform-specific SDK imports belong in platform adapters, route/server seams, or documented integration modules
- shared hooks must not hide feature policy, route decisions, permission checks, or platform branching

## Canonical Example Structure

Use the following as the default example for a Next.js frontend that mixes route entry files, feature ownership, and shared primitives.

Canonical structure from that repo:

```text
app/
  _layout.tsx
  index.tsx
src/
  app/
  features/
    <feature>/
      translation/
      data/
      hook/
      model/
      Screen/
      state/
      types/
      index.ts
  core/
    design/
    i18n/
    navigation/
    network/
    storage/
    testing/
```

Follow these conventions from the example:

- keep `app/` limited to route entry files, layouts, and router concerns
- use `src/app/` for app bootstrap, top-level providers, and non-file-system router composition
- keep feature-owned UI and logic under `src/features/<feature>/`
- use a feature barrel such as `src/features/<feature>/index.ts` when route files should not reach into internal feature files directly
- use `Screen/` for larger screen ownership, `hook/` for feature logic, `state/` for feature-local stores, `data/` for static/demo data or repositories, `model/` for domain mapping, `translation/` for feature-owned language resources, and `types/` for feature-owned types
- use `src/core/design/` for reusable UI primitives, `src/core/i18n/` for shared locale infrastructure, `src/core/network/` for transport boundaries, `src/core/storage/` for storage boundaries, and `src/core/navigation/` for shared navigation primitives
- keep `src/shared/` only for legacy or explicitly documented repo-specific shared areas; prefer `src/core/` for new cross-cutting code
- move UI duplicated in two or more places to the narrowest reusable component location instead of copying markup, styles, or interaction wiring
- keep styles in separate `*.styles.ts` files for shared or feature UI instead of leaving substantial styles inline

## Accessibility Rule

Changed interactive UI should explicitly cover:

- accessible name for buttons, inputs, links, tabs, menus, dialogs, and icon-only controls
- keyboard operation for web targets
- screen-reader labels, hints, and state where native targets require them
- focus management for dialogs, route transitions, validation errors, and destructive confirmations
- visible and programmatic association between form fields and validation messages

Naming guidance reflected by the example:

- feature folders use kebab-case such as `listener-booking/`
- component and screen folders use PascalCase such as `Button/`, `Text/`, `View/`, and `BookingConfirmation/`
- hooks, stores, and helpers use camelCase file names such as `bookingConfirmation.hook.ts` and `appPreferences.store.ts`

## `copy/` vs `translation/`

Prefer:

- `translation/`
  - when the folder owns locale resources, dictionaries, message catalogs, or language-mapping infrastructure for a feature or shared layer
- `copy/`
  - only when the repo intentionally separates product messaging drafts from actual locale resources

Default rule:

- because this template assumes real language-resource management, use `translation/` inside `src/features/<feature>/` for feature-owned strings
- keep shared locale infrastructure in `src/core/i18n/` when multiple features depend on common language wiring
- use `copy/` only if the product intentionally separates raw messaging authoring from shipped locale resources
- do not create both `copy/` and `translation/` in the same feature unless they solve clearly different problems
