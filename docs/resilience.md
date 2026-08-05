# Resilience

Use this file for runtime failure handling, degraded behavior, and rollback posture.

## Typical Topics

- timeout and retry policy
- offline and reconnect behavior
- degraded states when services are unavailable
- startup and recovery behavior
- rollback expectations for risky releases or migrations

## Default Template Guidance

- document timeout, retry, and backoff ownership so retries do not accidentally stack across layers
- degraded states should still give users stable messaging and a safe recovery path
- offline behavior should be intentional for native-capable flows and explicit for web-only flows
- startup must tolerate partial service outages without cascading into unusable blank states
- risky releases should define rollback expectations before rollout, especially when auth, route, schema, or SDK changes are involved
