# Architecture

PulseOps uses separate services for the web app, API, worker, database, and queue.

```mermaid
flowchart LR
  User["User"] --> Web["Next.js Web App"]
  Visitor["Public Visitor"] --> Web
  Web --> API["NestJS API"]
  API --> Postgres["PostgreSQL"]
  API --> Redis["Redis"]
  Worker["Worker Service"] --> Redis
  Worker --> Postgres
  Worker --> Target["Monitored Website/API"]
  Worker --> Discord["Discord Webhook"]
```

## Day 1 service boundaries

- `apps/web`: user interface
- `apps/api`: REST API and auth boundary
- `apps/worker`: background jobs and monitor checks
- `packages/db`: Prisma schema and database client
- `packages/shared`: shared constants and types
- `packages/config`: shared environment parsing

## Important rule

Redis is for queues and short-lived coordination. PostgreSQL is the source of truth.

