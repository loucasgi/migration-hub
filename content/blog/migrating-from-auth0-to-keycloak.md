---
title: "Migrating from Auth0 to Keycloak: checklist, costs and trade-offs"
description: "Self-host your identity provider with Keycloak: move users, clients and SSO connections without locking yourself in."
date: "2026-11-30"
category: "auth"
type: "migration"
generated: true
draft: false
---

Self-host your identity provider with Keycloak: move users, clients and SSO connections without locking yourself in.

**Difficulty:** hard. **Estimated time:** 2-4 weeks.

## Side-by-side

| | Auth0 | Keycloak |
| --- | --- | --- |
| Model | Proprietary SaaS | Open source |
| Pricing | Free tier for small user counts; paid plans by monthly active users | Free (Apache-2.0); you pay for hosting |
| Self-hosting | No | Yes (medium) |
| Requirements | Not self-hostable | 2 vCPU, 2 GB RAM, Java runtime or container, PostgreSQL |

## Data migration

Export users via the Management API. Password hashes usually cannot be exported, so plan forced resets or a lazy-migration hook.

## Checklist

- [ ] Inventory applications, callback URLs and social connections
- [ ] Deploy Keycloak with PostgreSQL behind TLS and a reverse proxy
- [ ] Recreate realms, clients and roles
- [ ] Import users and handle password migration (lazy hook or reset)
- [ ] Recreate social and enterprise SSO identity providers
- [ ] Update application OIDC configuration and test login/logout
- [ ] Plan MFA enrollment for users
- [ ] Decommission Auth0 tenant after the cutover window

Full interactive guide: [Auth0 to Keycloak](/migrate/auth0-to-keycloak/).

Pricing and features are taken from this directory's catalogue. Vendors change plans often, so always confirm on the official pricing page before you decide.
