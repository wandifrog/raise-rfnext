# Release Governance

Use this file for rollout, approval, freeze, and rollback rules.

## Default Template Guidance

- every release should identify the highest included risk tier
- `Tier 2` and `Tier 3` changes require explicit rollback notes before release
- releases that include auth, persisted-state, or destructive workflow changes should not rely on informal rollback assumptions
- freeze periods should block non-urgent risky changes unless an owner explicitly accepts the risk
- incident-linked follow-up work should document whether it is mitigation, rollback hardening, or root-cause removal

## Rollout Expectations

- additive changes first
- staged rollout before broad rollout when the platform supports it
- smoke verification after release for any build or deploy containing `Tier 2` or `Tier 3` work
- document operator-visible signals that confirm success or failure

## Rollback Expectations

- rollback steps should be documented before risky releases
- route, token, persisted-state, and contract changes must describe whether rollback is immediate, staged, or unsafe
- if rollback is unsafe, forward-fix posture must be declared before release
