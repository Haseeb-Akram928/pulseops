# PulseOps

Self-hostable uptime monitoring and public status page platform.

PulseOps monitors websites and APIs, records uptime history, opens incidents after repeated failures, sends free Discord webhook alerts, and publishes public status pages.

## Project goals

- Build a production-style full-stack project without required paid APIs.
- Keep the architecture clear: web app, API, worker, PostgreSQL, and Redis.
- Make the repo impressive on GitHub through real engineering practices: Docker, CI, tests, docs, and clean boundaries.

## No paid APIs required

PulseOps is designed to run with local or self-hosted infrastructure:

- Node.js
- PostgreSQL
- Redis
- Docker Compose
- Discord webhooks for free alerts

Paid services can be added later only as optional integrations.

## Tech stack

- Web: Next.js, React, TypeScript
- API: NestJS, TypeScript
- Worker: Node.js, BullMQ
- Database: PostgreSQL, Prisma
- Queue: Redis
- Tooling: pnpm workspaces, Docker Compose, GitHub Actions

## Repository structure

```text
apps/
  web/      Next.js app
  api/      NestJS API
  worker/   Background worker
packages/
  db/       Prisma schema and database package
  shared/   Shared constants and types
  config/   Shared environment helpers
docs/       Product and architecture notes
infra/      Infrastructure notes and future deployment files
```

## Local development

Prerequisites:

- Node.js 20 or newer
- pnpm
- Docker Desktop

Install dependencies:

```bash
pnpm install
```

Start PostgreSQL and Redis:

```bash
docker compose up -d
```

Copy environment variables:

```bash
cp .env.example .env
```

Generate the Prisma client:

```bash
pnpm db:generate
```

Run all apps in development:

```bash
pnpm dev
```

Default local URLs:

- Web: `http://localhost:3000`
- API: `http://localhost:4000/health`

## Day 1 status

This repository currently contains the foundation:

- Monorepo structure
- Web app shell
- API health route
- Worker Redis connection check
- Prisma schema starter
- Docker Compose for PostgreSQL and Redis
- CI workflow
- Project docs and AI agent guide

## Future sessions

To continue this project in a new Codex session without re-explaining everything, use:

[docs/SESSION_HANDOFF.md](docs/SESSION_HANDOFF.md)

## License

MIT
