---
title: "Migrating from Heroku to Dokku: checklist, costs and trade-offs"
description: "Replace Heroku with Dokku: the same git-push workflow on a single server you control."
date: "2026-11-30"
category: "paas"
type: "migration"
generated: true
draft: false
---

Replace Heroku with Dokku: the same git-push workflow on a single server you control.

**Difficulty:** medium. **Estimated time:** 1-2 days per app.

## Side-by-side

| | Heroku | Dokku |
| --- | --- | --- |
| Model | Proprietary SaaS | Open source |
| Pricing | Paid dynos and add-ons billed per resource; no free tier for new accounts | Free (MIT); you pay for the VPS |
| Self-hosting | No | Yes (medium) |
| Requirements | Not self-hostable | 1 vCPU, 1-2 GB RAM VPS, Docker |

## Data migration

Dump Heroku Postgres and restore with the Dokku Postgres plugin. Set config again with dokku config:set.

## Checklist

- [ ] Provision a VPS with Docker and install Dokku
- [ ] Add your SSH key and set the global domain
- [ ] Create the app and Postgres service (plugin)
- [ ] Restore the pg_dump into the new database
- [ ] Set environment variables with dokku config:set
- [ ] Add a git remote and push to deploy
- [ ] Enable Let's Encrypt and update DNS

Full interactive guide: [Heroku to Dokku](/migrate/heroku-to-dokku/).

Pricing and features are taken from this directory's catalogue. Vendors change plans often, so always confirm on the official pricing page before you decide.
