---
title: "Migrating from Google Analytics to Plausible Analytics: checklist, costs and trade-offs"
description: "Replace GA4 with a cookieless, privacy-friendly analytics tool that needs no consent banner in many jurisdictions."
date: "2026-11-30"
category: "web-analytics"
type: "migration"
generated: true
draft: false
---

Replace GA4 with a cookieless, privacy-friendly analytics tool that needs no consent banner in many jurisdictions.

**Difficulty:** easy. **Estimated time:** 1-3 hours.

## Side-by-side

| | Google Analytics | Plausible Analytics |
| --- | --- | --- |
| Model | Proprietary SaaS | Open source |
| Pricing | Free (GA4 standard); GA360 enterprise pricing is custom | Hosted plans priced by monthly pageviews; Community Edition free to self-host |
| Self-hosting | No | Yes (easy) |
| Requirements | Not self-hostable | 1 vCPU, 2 GB RAM, Docker, PostgreSQL + ClickHouse |

## Data migration

Historical GA data does not transfer. Export key reports to CSV for your records and start fresh with Plausible.

## Checklist

- [ ] Export key GA4 reports (landing pages, sources, conversions) to CSV
- [ ] Deploy Plausible (self-hosted) or create a hosted site
- [ ] Add the Plausible script to your site and remove the GA snippet
- [ ] Define goals/custom events for conversions that matter
- [ ] Review consent banner requirements with your legal advisor
- [ ] Compare a week of traffic side by side to validate counts
- [ ] Remove GA tags from your tag manager and unlink integrations

Full interactive guide: [Google Analytics to Plausible Analytics](/migrate/google-analytics-to-plausible/).

Pricing and features are taken from this directory's catalogue. Vendors change plans often, so always confirm on the official pricing page before you decide.
