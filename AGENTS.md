# Agent Guide for PulseOps

This file gives AI coding agents the project rules and context.

## Project identity

PulseOps is a self-hostable uptime monitoring and public status page platform.

The project should demonstrate production-minded full-stack engineering: clean architecture, reliable background jobs, tests, Dockerized local development, and clear documentation.

## Non-negotiables

- Do not make any paid API or paid managed service required for the core product.
- Do not add SMS, hosted email, hosted logging, hosted databases, hosted Redis, or AI API calls as required features.
- Optional integrations must be adapters with graceful disabled states.
- Keep the worker separate from the web request path.
- Keep the product demo-friendly. Seed data and screenshots matter.
- Prefer boring, understandable engineering over clever abstractions.

## Default technical direction

- Monorepo: pnpm workspaces.
- Frontend: Next.js, React, TypeScript.
- Backend API: NestJS, TypeScript, REST.
- Worker: Node service using BullMQ.
- Database: PostgreSQL with Prisma.
- Queue/cache: Redis with BullMQ.
- Local infra: Docker Compose.

## MVP features

- Auth
- Organizations and members
- Monitors
- Scheduled HTTP checks
- Uptime history
- Incidents
- Discord webhook alerts
- Public status pages
- Audit logs for important events

## Implementation style

- Use DTO validation at API boundaries.
- Put business rules in services, not controllers.
- Keep background job handlers idempotent when possible.
- Store check results even when alerts fail.
- Record alert delivery attempts separately from incidents.
- Add migrations for schema changes.
- Add tests when changing monitor state transitions, incident rules, or alert delivery.

