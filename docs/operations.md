# Operations

Document setup, build, deploy, environment, and runtime notes here.

## Typical Topics

- environments and secrets
- CI commands
- local development prerequisites
- release and deployment notes
- observability and logging
- routing, deep-link, and platform-runtime notes

## Default Template Guidance

- keep environment-specific configuration explicit and easy to audit
- separate local, staging, and production configuration clearly
- do not hide runtime, build, or deployment behavior in undocumented scripts
- document which services are required for local development and which are optional
- keep analytics, error reporting, and logging setup explicit so operators know what is emitted in each environment
- document Next.js deployment constraints, environment prerequisites, cache behavior, and runtime checks
- release notes should call out compatibility-sensitive changes such as route contract changes, token handling changes, or new platform permissions

## Enforcement Baseline

When this template becomes a real app, add project-owned enforcement for:

- Biome formatting and linting
- strict TypeScript checking
- import-boundary rules for feature, core, design-system, and platform-adapter ownership
- CI verification that runs format/lint checks, typecheck, tests, build, and platform-specific checks

Keep one top-level verification command for CI and document it here once the command exists.
