# ADR 0000: Decision Title

## Status

Proposed | Accepted | Superseded | Deprecated

## Date

YYYY-MM-DD

## Owners

- decision owner:
- reviewers:
- affected teams, packages, apps, or features:

## Context

Describe the problem, constraints, and why this decision matters now.

Include:

- current behavior or architecture
- forces and constraints
- affected contracts, data, packages, routes, clients, or users
- risk tier and blast radius
- why doing nothing is not enough

## Decision

State the chosen approach clearly and concretely.

Include:

- new ownership boundaries
- dependency direction
- public entry points or contract surfaces
- migration or compatibility strategy
- rollout and rollback posture when relevant

## Non-Goals

List what this decision explicitly does not solve.

## Alternatives Considered

| Option | Why Not Chosen |
| --- | --- |
| Option A | Reason |
| Option B | Reason |

## Consequences

### Positive

- what becomes simpler, safer, faster, or easier to operate

### Negative

- what becomes harder, more expensive, or more constrained

### Follow-Up Work

- owner, task, and expected completion point for each follow-up

## Compatibility And Migration

Document required compatibility windows, data migration steps, deprecation path, generated-client refreshes, or downstream coordination.

If no compatibility impact exists, state why.

## Verification Plan

List the commands, tests, contract checks, snapshots, smoke checks, or manual verification required before merge and before release.

## Rollback Plan

Explain how to reverse or forward-fix the decision if production behavior is wrong.

If rollback is impossible or destructive, state that explicitly and explain the mitigation.

## Related Docs

- `docs/architecture.md`
- `docs/contracts.md`
- `docs/risk-tier-model.md`
- `docs/verification-matrix.md`
- add any affected docs here
