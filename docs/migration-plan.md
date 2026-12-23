# Architecture migration plan

This is a sequence of reviewable work packages, not an instruction to start
implementation automatically. Set phase status only after its acceptance
criteria are verified. Preserve current behavior unless a specific change is
approved.

## Baseline (2026-12-23)

- Both applications: ESLint and TypeScript checks passed during the analysis.
- web: 6 routing unit tests passed; production build and HTTP integration
  suite not run during that audit.
- Korriban: no automated test script or tracked test suite.
- A reproducible amount inconsistency exists: two tasks of 0.01 h at 0.50 PLN/h
  render 0.01 PLN each, but the total renders 0.01 PLN.
- The persisted draft schema accepts duplicate category IDs.
- The repo has no tracked CI workflow. Node 22 is documented but local runtime
  differs; Next/React versions differ by app.

## Phase 0 — Engineering foundations

- [x] Inventory current code and identify risks.
- [x] Document agreed architecture direction and engineering standards.
- [x] Establish workspace and application agent instructions.
- [x] Record decisions, open questions and migration order.

Exit: documentation present, consistent with current repository and clear about
future work. No implementation changes are required.

## Phase 1 — Characterization and quality baseline

- [ ] Agree on supported Node version, pin it consistently and align tooling.
- [ ] Add a minimal Korriban test suite and a test/typecheck command per app.
- [ ] Cover existing calculation modes, rate resolution, numeric parsing, totals,
  validation, category/task editing and legacy draft migration.
- [ ] Capture known defects separately from intentional behavior; do not lock
  in an incorrect financial result as a requirement.
- [ ] Run both production builds and web HTTP/SEO integration tests; establish
  a reproducible baseline and record any environmental blockers.

Exit: a clean baseline can be reproduced and tests characterize behavior
before moving code. Known defects are documented and testable.

## Phase 2 — Isolate estimate domain and correct arithmetic

- [ ] Approve money representation/rounding decision (ADR 0003).
- [ ] Separate editable draft input, validated domain model and storage schema.
- [ ] Extract rate resolution, normalization, calculation and domain rules
  into framework-independent functions.
- [ ] Produce a common calculated result for task, category and final totals;
  consume it in the editor, HTML preview and PDF.
- [ ] Test malformed data, duplicate IDs, numeric bounds, precision, range and
  fixed cases; resolve rounding inconsistency per approved policy.
- [ ] Preserve both languages, UX and existing routes.

Exit: domain unit tests do not require React or a browser, and all views
agree on the same results. Any intentional validation/rounding change is
explicitly reviewed.

## Phase 3 — Persistence and structural migration

- [ ] Extract local draft adapter, versioned schema and legacy migration.
- [ ] Isolate editor state and commands from concrete storage.
- [ ] Preserve v1 drafts and legacy session drafts; implement explicit handling
  for corrupted/unavailable storage without destructive recovery.
- [ ] Move estimate feature into its agreed module structure incrementally.
- [ ] Move Korriban to src and align locale parameter/aliases/shadcn setup
  without changing public routes; verify generated route types and proxy.
- [ ] Check editor, preview, export, language choice and hydration in a browser.

Exit: existing valid drafts survive, route behavior is unchanged, and
implementation follows module boundaries. Supabase is not activated here.

## Phase 4 — Web organization and automated enforcement

- [ ] Group web page-specific sections/content by feature and shared elements
  by purpose; preserve public content and design.
- [ ] Separate translated text from route slugs and identifiers, detect missing
  translations, and verify both languages plus SEO contracts.
- [ ] Introduce concrete ESLint import-boundary rules for the final structure.
- [ ] Add CI for frozen install, lint, typecheck, tests and production build.
- [ ] Add critical browser/E2E checks for Korriban and web; document CI and
  deployment prerequisites.
- [ ] Extract shared config packages only if duplication and compatibility
  justify them.

Exit: both applications build and test independently; dependency boundaries and
quality gates are automated. Reorganization has no unintended public behavior
changes.

## Phase 5 — Future product work (not approved for implementation)

Accounts, cloud persistence, collaboration, estimate history or additional
products require separate requirements and architectural decisions. Before
activating Supabase, specify access model, storage contracts, migrations, data
security, failure/recovery and testing. Do not create mock or empty modules
for these possibilities.

## Working method

Use a focused PR per coherent change. Prefer characterization tests, then
behavior-preserving moves, then reviewed behavior changes. For each phase,
record actual checks, migration compatibility and unresolved issues.
