---
title: "Migrating from Firebase to Supabase: checklist, costs and trade-offs"
description: "Move from Firestore and Firebase Auth to Postgres-based Supabase with SQL, row-level security and realtime."
date: "2026-11-30"
category: "baas"
type: "migration"
generated: true
draft: false
---

Move from Firestore and Firebase Auth to Postgres-based Supabase with SQL, row-level security and realtime.

**Difficulty:** hard. **Estimated time:** 1-3 weeks.

## Side-by-side

| | Firebase | Supabase |
| --- | --- | --- |
| Model | Proprietary SaaS | Open source |
| Pricing | Spark (free) plan with quotas; Blaze pay-as-you-go | Free hosted tier; paid plans per project; self-hosting free |
| Self-hosting | No | Yes (hard) |
| Requirements | Not self-hostable | 4 vCPU, 8 GB RAM, Docker Compose (about a dozen services) |

## Data migration

Firestore is document-based; model collections as tables. Export Auth users, then re-hash or force password resets. Move files from Cloud Storage to Supabase Storage.

## Checklist

- [ ] Export Firestore collections (JSON) and list security rules
- [ ] Design a Postgres schema and map document references to foreign keys
- [ ] Create Supabase project and enable row-level security
- [ ] Import data with a script and verify counts
- [ ] Export Firebase Auth users and plan password reset / magic link flow
- [ ] Move files from Cloud Storage to Supabase Storage
- [ ] Rewrite client SDK calls and realtime subscriptions
- [ ] Cut over with a short write freeze and monitor errors

Full interactive guide: [Firebase to Supabase](/migrate/firebase-to-supabase/).

Pricing and features are taken from this directory's catalogue. Vendors change plans often, so always confirm on the official pricing page before you decide.
