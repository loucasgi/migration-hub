---
title: "Migrating from Postman to Bruno: checklist, costs and trade-offs"
description: "Move API collections to Bruno's plain-text format so your requests live in git, not in a cloud account."
date: "2026-11-30"
category: "api-client"
type: "migration"
generated: true
draft: false
---

Move API collections to Bruno's plain-text format so your requests live in git, not in a cloud account.

**Difficulty:** easy. **Estimated time:** 2-6 hours.

## Side-by-side

| | Postman | Bruno |
| --- | --- | --- |
| Model | Proprietary SaaS | Open source |
| Pricing | Free plan; paid plans per user/month | Free (MIT) |
| Self-hosting | No | Yes (easy) |
| Requirements | Not self-hostable | Desktop app; no server needed |

## Data migration

Export Postman collections and environments as JSON and convert with the Bruno importer. Review environment secrets manually.

## Checklist

- [ ] Export collections and environments from Postman as JSON
- [ ] Import into Bruno via the Postman importer
- [ ] Move secrets into local environment files and out of git
- [ ] Recreate pre-request and test scripts where needed
- [ ] Commit the collections folder to your repository
- [ ] Tell the team to switch and archive the Postman workspace

Full interactive guide: [Postman to Bruno](/migrate/postman-to-bruno/).

Pricing and features are taken from this directory's catalogue. Vendors change plans often, so always confirm on the official pricing page before you decide.
