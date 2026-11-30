---
title: "Migrating from Calendly to Cal.com: checklist, costs and trade-offs"
description: "Switch booking pages to Cal.com, either hosted or self-hosted, and keep team round-robin routing."
date: "2026-11-30"
category: "scheduling"
type: "migration"
generated: true
draft: false
---

Switch booking pages to Cal.com, either hosted or self-hosted, and keep team round-robin routing.

**Difficulty:** medium. **Estimated time:** 1 day.

## Side-by-side

| | Calendly | Cal.com |
| --- | --- | --- |
| Model | Proprietary SaaS | Open source |
| Pricing | Free plan; paid plans per seat/month | Free self-hosted; hosted plans available |
| Self-hosting | No | Yes (medium) |
| Requirements | Not self-hostable | 2 vCPU, 4 GB RAM, PostgreSQL, Node.js or Docker |

## Data migration

Event types and availability are not exported automatically. Recreate event types and connect calendars again.

## Checklist

- [ ] List all event types and their durations, buffers and questions
- [ ] Deploy Cal.com or create a hosted account
- [ ] Recreate event types and team/round-robin rules
- [ ] Connect Google/Outlook calendars and check conflicts
- [ ] Set up email templates and reminders
- [ ] Replace booking links on your website and email signature
- [ ] Cancel Calendly once active bookings are migrated

Full interactive guide: [Calendly to Cal.com](/migrate/calendly-to-calcom/).

Pricing and features are taken from this directory's catalogue. Vendors change plans often, so always confirm on the official pricing page before you decide.
