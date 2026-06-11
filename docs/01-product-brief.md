# Product Brief

PulseOps is a self-hostable uptime monitoring and public status page platform for developers, students, indie hackers, and small teams.

## Problem

Small projects often go down silently. Many monitoring tools are paid, limited, or hidden behind hosted services. PulseOps gives users a free, self-hostable way to monitor websites and APIs, create incidents, notify themselves, and publish a public status page.

## MVP goals

- A user can create an account and organization.
- A user can create HTTP monitors.
- A worker checks monitors on a schedule.
- Check history is stored in PostgreSQL.
- Repeated failures open incidents.
- Recovery updates incidents.
- Discord webhook alerts are supported for free.
- Public status pages show current service health.

## Non-goals for MVP

- SMS alerts
- Billing
- Kubernetes
- Paid AI features
- Hosted email providers
- Multi-region checks

