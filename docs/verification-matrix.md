# Verification Matrix

## Default Matrix

- feature-state or business-rule change
  - unit tests covering all changed rules, selectors, and state transitions in the affected scope
- route or navigation change
  - unit tests plus one flow-level verification path
- interactive UI or shared design primitive change
  - component tests or flow checks for rendering, accessibility, and affected states across at least one representative consumer
- repository, persistence, or cache change
  - integration tests for changed repository, serialization, persistence, cache, and invalidation assumptions
- platform adapter change
  - unit tests for adapter mapping plus platform-specific verification from the matching platform doc
- auth or privileged-flow change
  - unit tests for changed decisions plus one wiring-level verification path
- operational or release wiring change
  - smoke verification in addition to the smallest relevant automated suite

## Purpose

This file keeps verification risk-based instead of relying on one oversized default test command for every change.

## Principal Verification Gates

These checks are mandatory once the real repository has commands for them. Until then, keep the intended command documented in `docs/README.md` under Principal Engineering Controls.

- ownership or dependency-boundary change
  - architecture/import-boundary verification plus affected tests for every moved owner
- public contract change
  - contract tests or snapshots plus consumer-facing compatibility notes
- persisted data or migration change
  - forward migration verification, rollback or forward-fix notes, and integration tests for affected readers and writers
- generated artifact or client change
  - regeneration command, drift check, typecheck/build of affected consumers, and contract snapshot review
- release, CI, or deployment change
  - dry-run or smoke verification, rollback notes, and owner review
- Tier 4 critical change
  - ADR, rollout plan, rollback or forward-fix plan, monitoring or smoke checks, and stakeholder sign-off before release

Do not downgrade verification because the change is small in lines of code. Verify by contract, owner, and blast radius.
