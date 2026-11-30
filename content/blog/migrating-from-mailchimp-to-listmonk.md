---
title: "Migrating from Mailchimp to listmonk: checklist, costs and trade-offs"
description: "Stop paying per-contact fees: host your lists and campaigns with listmonk and send through an SMTP or SES provider."
date: "2026-11-30"
category: "email-marketing"
type: "migration"
generated: true
draft: false
---

Stop paying per-contact fees: host your lists and campaigns with listmonk and send through an SMTP or SES provider.

**Difficulty:** medium. **Estimated time:** 2-4 days.

## Side-by-side

| | Mailchimp | listmonk |
| --- | --- | --- |
| Model | Proprietary SaaS | Open source |
| Pricing | Free tier limited by contacts; paid plans scale by contact count | Free (AGPL-3.0); you pay for SMTP/SES sending |
| Self-hosting | No | Yes (easy) |
| Requirements | Not self-hostable | 1 vCPU, 1 GB RAM, PostgreSQL, Docker |

## Data migration

Export audiences as CSV and import into listmonk. Check consent records and unsubscribe status before importing.

## Checklist

- [ ] Export every audience and segment from Mailchimp as CSV
- [ ] Confirm consent source and unsubscribes for each contact
- [ ] Deploy listmonk with PostgreSQL and configure SMTP/SES
- [ ] Set up SPF, DKIM and DMARC for your sending domain
- [ ] Import subscribers and recreate lists
- [ ] Rebuild key templates and automation (double opt-in, welcome series)
- [ ] Send a test campaign and check deliverability
- [ ] Cancel Mailchimp after the last scheduled campaign

Full interactive guide: [Mailchimp to listmonk](/migrate/mailchimp-to-listmonk/).

Pricing and features are taken from this directory's catalogue. Vendors change plans often, so always confirm on the official pricing page before you decide.
