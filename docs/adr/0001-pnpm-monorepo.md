# ADR 0001 — Independent applications in a pnpm monorepo

- Date: 2026-12-23
- Status: Accepted (records existing arrangement and agreed direction)

## Context

The repository already contains two distinct Next.js apps with a pnpm
workspace and a shared lockfile. They differ in purpose, design and installed
framework versions; neither relies on the other's runtime.

## Decision

Keep apps independently buildable and deployable in the existing pnpm
workspace. Keep app-specific dependencies local. Explicit shared packages may
be added when there is actual reuse; they cannot import application internals.
Do not add a monorepo orchestration framework solely for two apps.

## Alternatives

- Separate repositories: strongest repo-level isolation, extra onboarding and
  coordination costs.
- Merge both products in one Next app: simpler deployment count, but couples
  independent application requirements and release cycles.
- Add an orchestration layer immediately: potentially useful at scale, but
  no demonstrated current bottleneck.

## Consequences

The workspace offers common commands and one dependency lockfile while keeping
product ownership separate. CI and runtime compatibility must be explicit.
Version changes or shared packages need independent build verification.
