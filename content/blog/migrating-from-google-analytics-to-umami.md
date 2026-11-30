---
title: "Migrating from Google Analytics to Umami: checklist, costs and trade-offs"
description: "Move from Google Analytics to a minimal, MIT-licensed analytics tool with very low hosting needs."
date: "2026-11-30"
category: "web-analytics"
type: "migration"
generated: true
draft: false
---

Move from Google Analytics to a minimal, MIT-licensed analytics tool with very low hosting needs.

**Difficulty:** easy. **Estimated time:** 1-3 hours.

## Side-by-side

| | Google Analytics | Umami |
| --- | --- | --- |
| Model | Proprietary SaaS | Open source |
| Pricing | Free (GA4 standard); GA360 enterprise pricing is custom | Free self-hosted (MIT); Umami Cloud has paid plans |
| Self-hosting | No | Yes (easy) |
| Requirements | Not self-hostable | 1 vCPU, 1 GB RAM, Node.js + PostgreSQL or Docker |

## Data migration

Historical GA data does not transfer. Export reports to CSV before switching off.

## Checklist

- [ ] Export key GA4 reports to CSV
- [ ] Deploy Umami with PostgreSQL (Docker or Node)
- [ ] Create a website in Umami and copy the tracking script
- [ ] Replace the GA script on your site and deploy
- [ ] Set up event tracking for key actions
- [ ] Compare traffic for one week and confirm
- [ ] Retire GA property and tag manager tags

Full interactive guide: [Google Analytics to Umami](/migrate/google-analytics-to-umami/).

Pricing and features are taken from this directory's catalogue. Vendors change plans often, so always confirm on the official pricing page before you decide.
