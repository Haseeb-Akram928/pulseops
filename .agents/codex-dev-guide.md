# Codex Development Guide

Use this guide when asking Codex or another AI coding agent to work on PulseOps.

## Good first implementation prompt

```text
Implement monitor CRUD in the NestJS API using the existing Prisma schema and organization membership rules. Add DTO validation and tests. Keep worker scheduling separate.
```

## Good review prompt

```text
Review the monitor check and incident state transition logic. Focus on duplicate jobs, repeated failures, recovery edge cases, alert delivery failure, and missing tests.
```

## Agent rules

- Read `README.md`, `AGENTS.md`, and relevant docs before editing.
- Keep no-paid-API as a hard project rule.
- Add tests for state machines and worker behavior.
- Avoid unrelated refactors.
- Keep docs updated when architecture changes.

