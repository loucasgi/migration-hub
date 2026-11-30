---
title: "Migrating from Slack to Mattermost: checklist, costs and trade-offs"
description: "Move a team from Slack to a self-hosted Mattermost server while keeping channels, users and history where possible."
date: "2026-11-30"
category: "team-chat"
type: "migration"
generated: true
draft: false
---

Move a team from Slack to a self-hosted Mattermost server while keeping channels, users and history where possible.

**Difficulty:** medium. **Estimated time:** 1-2 days (plus user onboarding).

## Side-by-side

| | Slack | Mattermost |
| --- | --- | --- |
| Model | Proprietary SaaS | Open source |
| Pricing | Paid plans from roughly $8-9 per user/month (annual billing) | Free self-hosted Team Edition; paid Enterprise license for advanced features |
| Self-hosting | No | Yes (medium) |
| Requirements | Not self-hostable | 2 vCPU, 4 GB RAM, PostgreSQL, Docker recommended |

## Data migration

Export the Slack workspace (ZIP) and use Mattermost's Slack import. Attachments and very old history may need a separate archive.

## Checklist

- [ ] Provision a server (2 vCPU, 4 GB RAM) with Docker and a domain with TLS
- [ ] Install Mattermost with PostgreSQL and configure SMTP for invitations
- [ ] Export the Slack workspace data from the admin panel
- [ ] Run the Slack import and verify channels, users and message counts
- [ ] Map SSO / login method and invite users
- [ ] Install mobile apps and reconnect integrations (webhooks, bots)
- [ ] Set up nightly database and file backups
- [ ] Announce cutover and archive Slack read-only

Full interactive guide: [Slack to Mattermost](/migrate/slack-to-mattermost/).

Pricing and features are taken from this directory's catalogue. Vendors change plans often, so always confirm on the official pricing page before you decide.
