# ADR 0002 — Feature boundaries and isolated estimate domain

- Date: 2026-12-23
- Status: Accepted (target direction; migration pending)

## Context

The web app is content-oriented and has limited business logic. Korriban has
business calculations, editing, validation, persistent drafts and PDF output
spread across route files and shared lib. Changes to a single pricing rule can
require changes in multiple views.

## Decision

Use feature-based organization in both apps. Keep web lightweight. Structure
Korriban around an estimates module with domain, application, presentation,
and infrastructure responsibilities and inward dependencies. Centralize
calculation and validation; use explicit boundaries for real external effects.
Keep route entries focused on Next.js and composition.

Migrate incrementally with characterization tests and compatibility checks.
Choose pure functions and types before adding object hierarchies or a DI
container. Do not create new backend services as part of this migration.

## Alternatives

- Keep the current route-centric structure: simple today but mixes domain
  ownership and delivery mechanisms as the app grows.
- Apply full enterprise layering to both apps: uniform but imposes unnecessary
  complexity on the static marketing site.
- Separate microservices: operational and network complexity without a current
  requirement.

## Consequences

Business rules become independently testable and reusable between output
channels. Boundaries introduce some mapping and composition code, and legacy
paths need an orderly migration. Enforce import rules once module boundaries
are in place. The architecture document defines allowed dependencies.
