# Session Handoff

Use this file to start future Codex sessions without re-explaining the whole project.

## Copy-paste prompt for a new session

```text
We are building PulseOps: a self-hostable uptime monitoring and public status page platform.

Repo: https://github.com/Haseeb-Akram928/pulseops

Important rule: do not add any required paid API or paid managed service. If a dependency install is needed, give me the exact command and wait for me to run it manually.

Before working, read:
- README.md
- AGENTS.md
- docs/01-product-brief.md
- docs/02-roadmap.md
- docs/03-architecture.md
- docs/SESSION_HANDOFF.md

Current project status:
- Day 1 scaffold is done.
- Monorepo exists with apps/web, apps/api, apps/worker, packages/db, packages/shared, and packages/config.
- Docker Compose exists for PostgreSQL and Redis.
- Prisma starter schema exists.
- API has GET /health.
- Worker has a Redis queue connection check.
- Next.js web shell exists.

When you start, inspect the repo, check git status, and continue from the next unfinished milestone. Do not re-plan the entire product unless I ask.
```

## Current next milestone

Phase 0 verification:

1. Install dependencies.
2. Generate `pnpm-lock.yaml`.
3. Start PostgreSQL and Redis.
4. Generate Prisma client.
5. Run typecheck/build.
6. Start web, API, and worker locally.
7. Fix any scaffold issues found during verification.

## Manual install rule

The user prefers running dependency installation manually from their own terminal.

When a dependency command is needed, provide the exact command and wait for the user to run it. Do not run package install commands automatically.

Examples:

```bash
corepack enable
corepack pnpm install
corepack pnpm add zod
corepack pnpm add -D vitest
```

## Development priorities

Build in this order:

1. Phase 0 verification and fixes.
2. Auth and organizations.
3. Monitor CRUD.
4. Scheduled worker checks.
5. Incident state machine.
6. Discord webhook alerts.
7. Public status pages.

