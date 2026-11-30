---
title: "Migrating from Notion to AFFiNE: checklist, costs and trade-offs"
description: "Move docs and databases from Notion to AFFiNE, a local-first workspace you can self-host."
date: "2026-11-30"
category: "wiki"
type: "migration"
generated: true
draft: false
---

Move docs and databases from Notion to AFFiNE, a local-first workspace you can self-host.

**Difficulty:** medium. **Estimated time:** 1-3 days.

## Side-by-side

| | Notion | AFFiNE |
| --- | --- | --- |
| Model | Proprietary SaaS | Open source |
| Pricing | Free plan; paid plans per member/month | Free community edition; paid cloud plans |
| Self-hosting | No | Yes (medium) |
| Requirements | Not self-hostable | 2 vCPU, 4 GB RAM, Docker, PostgreSQL |

## Data migration

Export Notion pages as Markdown/CSV and import into AFFiNE. Databases and embedded content may need manual rebuilding.

## Checklist

- [ ] Export the Notion workspace as Markdown and CSV
- [ ] Install AFFiNE desktop app or deploy the self-hosted server
- [ ] Import pages and check formatting, links and images
- [ ] Rebuild databases and views that Markdown cannot carry
- [ ] Fix internal links and re-embed key media
- [ ] Set up user access and backups
- [ ] Announce the switch and make Notion read-only

Full interactive guide: [Notion to AFFiNE](/migrate/notion-to-affine/).

Pricing and features are taken from this directory's catalogue. Vendors change plans often, so always confirm on the official pricing page before you decide.
