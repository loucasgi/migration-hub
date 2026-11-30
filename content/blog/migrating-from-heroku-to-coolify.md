---
title: "Migrating from Heroku to Coolify: checklist, costs and trade-offs"
description: "Move apps and Postgres from Heroku dynos to a self-hosted Coolify server on a VPS."
date: "2026-11-30"
category: "paas"
type: "migration"
generated: true
draft: false
---

Move apps and Postgres from Heroku dynos to a self-hosted Coolify server on a VPS.

**Difficulty:** medium. **Estimated time:** 1-3 days per app.

## Side-by-side

| | Heroku | Coolify |
| --- | --- | --- |
| Model | Proprietary SaaS | Open source |
| Pricing | Paid dynos and add-ons billed per resource; no free tier for new accounts | Free (Apache-2.0); you pay for the VPS |
| Self-hosting | No | Yes (easy) |
| Requirements | Not self-hostable | 2 vCPU, 2 GB RAM VPS, Docker; installs with one command |

## Data migration

Dump the Heroku Postgres database with pg_dump and restore it into a Coolify-managed database. Set environment variables again.

## Checklist

- [ ] Buy a VPS (2 vCPU, 2-4 GB RAM) and install Coolify
- [ ] Connect your Git provider and create a project
- [ ] Dump Heroku Postgres with pg_dump and restore on the VPS
- [ ] Copy config vars into Coolify environment settings
- [ ] Point the Dockerfile or buildpack deploy at the repository
- [ ] Update DNS and verify SSL certificates
- [ ] Monitor for a week, then remove Heroku apps

Full interactive guide: [Heroku to Coolify](/migrate/heroku-to-coolify/).

Pricing and features are taken from this directory's catalogue. Vendors change plans often, so always confirm on the official pricing page before you decide.
