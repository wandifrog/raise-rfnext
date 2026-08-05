# Risk Tier Model

Use this file to classify changes before implementation or release. Choose the highest applicable tier and map it to `docs/verification-matrix.md` before claiming the work is complete.

## Tiers

| Tier | Meaning | Examples | Minimum Bar |
| --- | --- | --- | --- |
| Tier 0 | Documentation-only or comment-only change with no executable impact | typo fix, doc clarification, comment update | local review of edited docs and links |
| Tier 1 | Narrow internal change with no public contract or ownership impact | private refactor, additive internal helper, isolated bug fix | focused tests or local check for touched behavior |
| Tier 2 | User-visible or contract-adjacent change with bounded rollback | UI state change, additive API field, route behavior change, repository behavior change | affected unit tests plus lint/typecheck/build equivalent |
| Tier 3 | High-risk contract, data, security, integration, or release behavior change | auth flow, migration, data deletion, provider integration, public API compatibility, privileged SDK | affected unit, integration, and contract tests; owner review; rollback notes |
| Tier 4 | Critical or hard-to-rollback change with broad blast radius | breaking contract, destructive migration, release automation change, cross-feature/platform ownership change, security boundary redesign | ADR, explicit rollout plan, rollback or forward-fix plan, monitoring/smoke checks, stakeholder review |

## Escalation Rules

- Choose the highest applicable tier, not the average risk.
- If rollback is unclear, classify at least Tier 3.
- If compatibility is broken or a migration is destructive, classify Tier 4 unless an ADR justifies a lower tier.
- If multiple subsystems change together, classify by combined blast radius.
- Escalate when changes touch auth, routes, deep links, persisted state, platform adapters, generated clients, SDK events, public APIs, or app release behavior.

## Required Fields For Tier 3+

- owner
- affected consumers or user paths
- migration or compatibility plan
- rollback or forward-fix plan
- verification commands and evidence
- docs updated in the same change

## Relationship To Principal Engineering Controls

Tier 2+ changes must update the ownership matrix when ownership changes.
Tier 3+ changes must identify the contract, data, release, or operations doc that owns the risk.
Tier 4 changes require an ADR unless the change is an emergency fix and the ADR is created immediately after stabilization.
