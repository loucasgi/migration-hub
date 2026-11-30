---
title: "Migrating from Dropbox to Nextcloud: checklist, costs and trade-offs"
description: "Move files from Dropbox to a Nextcloud server you control, with desktop sync for your team."
date: "2026-11-30"
category: "file-storage"
type: "migration"
generated: true
draft: false
---

Move files from Dropbox to a Nextcloud server you control, with desktop sync for your team.

**Difficulty:** medium. **Estimated time:** 2-5 days (depends on data size).

## Side-by-side

| | Dropbox | Nextcloud |
| --- | --- | --- |
| Model | Proprietary SaaS | Open source |
| Pricing | Free 2 GB; paid plans by storage and seats | Free self-hosted; paid support and hosting plans from partners |
| Self-hosting | No | Yes (medium) |
| Requirements | Not self-hostable | 2 vCPU, 4 GB RAM, PHP + database, Docker AIO image available |

## Data migration

Download folders from Dropbox (or use rclone) and upload into Nextcloud, preserving folder structure. Shared links must be recreated.

## Checklist

- [ ] Estimate total data size and check free disk space on the server
- [ ] Deploy Nextcloud (Docker AIO) with HTTPS and external storage if needed
- [ ] Copy files with rclone (Dropbox remote to Nextcloud WebDAV)
- [ ] Verify file counts and checksums on a sample
- [ ] Install desktop sync client and onboard users
- [ ] Recreate shared folders and permissions
- [ ] Set up backups for data and database
- [ ] Pause Dropbox sync and cancel after 30 days of parallel running

Full interactive guide: [Dropbox to Nextcloud](/migrate/dropbox-to-nextcloud/).

Pricing and features are taken from this directory's catalogue. Vendors change plans often, so always confirm on the official pricing page before you decide.
