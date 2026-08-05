# Architecture

This template assumes a feature-based Next.js architecture with explicit App Router runtime boundaries for:

- App Router routes and layouts
- Server Components and Client Components
- route handlers and server actions
- deployment/runtime behavior

Shared rules:

- feature ownership comes before broad layer folders
- business logic stays outside route, screen, component, and platform glue files
- state, data, and side-effect boundaries must stay explicit and testable
- platform-specific behavior must be isolated behind clear seams
- feature internals are private to the owning feature unless a public entry point or shared contract is documented

Read the runtime-specific docs before making routing, rendering, persistence, device, or release-sensitive decisions.

## Default Repository Model

- organize code by feature first
- keep UI, state, data, and routing concerns explicit
- keep business logic outside route files, screens, components, and platform glue
- keep shared modules intentionally small and truly cross-cutting
- keep platform-specific behavior at explicit seams

## Suggested Structure

```text
app/                         # optional framework file-system routes when the stack requires them
src/
  app/                       # bootstrap and composition
  features/
    <feature>/
      ui/
      state/
      data/
      routes/
      index.ts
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

## Dependency Direction

Preferred dependency flow:

```text
app routes/bootstrap -> feature public entry points -> feature ui/state/data
feature ui -> feature state -> feature data
runtime adapters -> feature data or explicit core seams
core/design -> no feature imports
```

Default import rules:

- `app/` and `src/app/` compose features but should not reach into feature internals when a feature public entry point exists
- `src/features/<feature>/index.ts` is the preferred public entry point for route files and cross-feature integration
- `src/features/<feature>/*` may import its own feature internals and `src/core/*`
- `src/core/*` may not import feature code
- runtime-specific modules may import runtime SDKs; shared feature code may not import runtime SDKs directly

Use the real repository's structure once the project is bootstrapped. Replace this file's generic guidance with concrete boundaries as they become stable.
