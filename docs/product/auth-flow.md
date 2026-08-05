# Product: Auth Flow

## User-Visible Intent

Authentication should feel strict, predictable, and recoverable across Next.js frontend targets. Users should always know whether they are signed in, expired, blocked, or required to sign in again.

## Lifecycle States

- signed out
- signing in
- signed in
- expired
- revoked
- blocked when applicable

## Core Product Rules

- users should never appear authenticated if the app cannot validate the session contract
- expiry and revocation should lead to a clear recovery path, not ambiguous broken screens
- logout should clear privileged ability immediately
- role or permission changes should take effect without requiring users to guess why access changed
- platform differences should not change the meaning of auth states without explicit product intent

## Forbidden States

- route or screen appears authenticated while the backend treats the session as invalid
- logout leaves cached privileged data presented as current
- users can continue destructive flows after role downgrade without re-evaluation
- Next.js frontend presents contradictory auth state for the same logical session

## Why This Exists

Auth mistakes break both trust and safety. The product should optimize for clarity and correctness before convenience, even when Next.js frontend runtime details differ.
