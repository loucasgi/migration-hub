---
title: "Migrating from Intercom to Chatwoot: checklist, costs and trade-offs"
description: "Move your shared inbox and website chat to Chatwoot, self-hosted, and keep control of conversation data."
date: "2026-11-30"
category: "support"
type: "migration"
generated: true
draft: false
---

Move your shared inbox and website chat to Chatwoot, self-hosted, and keep control of conversation data.

**Difficulty:** medium. **Estimated time:** 2-5 days.

## Side-by-side

| | Intercom | Chatwoot |
| --- | --- | --- |
| Model | Proprietary SaaS | Open source |
| Pricing | Paid plans with per-seat and per-resolution AI pricing | Free community edition (MIT); hosted plans available |
| Self-hosting | No | Yes (medium) |
| Requirements | Not self-hostable | 2 vCPU, 4 GB RAM, Docker, PostgreSQL and Redis |

## Data migration

Export conversations via Intercom's export and import them as CSV or recreate key threads. Historical data rarely imports one-to-one.

## Checklist

- [ ] Export conversations, contacts and help-center articles from Intercom
- [ ] Deploy Chatwoot with PostgreSQL, Redis and HTTPS
- [ ] Create inboxes for website chat, email and social channels
- [ ] Install the Chatwoot widget script and remove the Intercom snippet
- [ ] Recreate canned responses, automations and team assignments
- [ ] Run both tools for a week and monitor missed messages
- [ ] Cancel Intercom after the contract end date

Full interactive guide: [Intercom to Chatwoot](/migrate/intercom-to-chatwoot/).

Pricing and features are taken from this directory's catalogue. Vendors change plans often, so always confirm on the official pricing page before you decide.
