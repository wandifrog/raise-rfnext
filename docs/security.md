# Security

Use this file for security architecture rules that should remain explicit and durable.

## Typical Topics

- trust boundaries and actor classes
- auth and session handling
- privileged surfaces and operator behavior
- secret handling and token storage rules
- auditability expectations
- platform-specific abuse prevention

## Default Template Guidance

- keep authentication and session bootstrap at explicit boundaries, not scattered across routes, screens, or shared hooks
- keep authorization decisions close to the feature or policy seam that owns them
- never treat hidden routes, gated UI, or client-side checks as a security boundary
- document how tokens, secrets, and session material are stored, rotated, and cleared across Next.js frontend contexts
- keep secrets out of source control, logs, analytics payloads, and crash reports
- document which platform security signals are advisory only and which are enforced as hard controls
