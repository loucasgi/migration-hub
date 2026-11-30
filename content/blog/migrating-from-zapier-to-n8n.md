---
title: "Migrating from Zapier to n8n: checklist, costs and trade-offs"
description: "Rebuild Zapier automations as n8n workflows you host yourself, removing per-task billing."
date: "2026-11-30"
category: "automation"
type: "migration"
generated: true
draft: false
---

Rebuild Zapier automations as n8n workflows you host yourself, removing per-task billing.

**Difficulty:** medium. **Estimated time:** 1-5 days (depends on zap count).

## Side-by-side

| | Zapier | n8n |
| --- | --- | --- |
| Model | Proprietary SaaS | Open source |
| Pricing | Free plan with limited tasks; paid plans by task volume | Free self-hosted Community Edition; cloud plans by executions |
| Self-hosting | No | Yes (easy) |
| Requirements | Not self-hostable | 1 vCPU, 1 GB RAM, Docker, optional PostgreSQL |

## Data migration

Zapier zaps do not export to n8n directly. Rebuild each zap as a workflow and re-authenticate each app connection.

## Checklist

- [ ] List all active zaps, their triggers and task volume
- [ ] Deploy n8n with Docker, HTTPS and a database
- [ ] Rebuild each zap as a workflow, starting with the highest-volume ones
- [ ] Re-create credentials for each integration
- [ ] Run in parallel and compare outputs for a week
- [ ] Turn off the Zapier zap as each n8n workflow goes live
- [ ] Set up backups for workflows and credentials

Full interactive guide: [Zapier to n8n](/migrate/zapier-to-n8n/).

Pricing and features are taken from this directory's catalogue. Vendors change plans often, so always confirm on the official pricing page before you decide.
