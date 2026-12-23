# Engineering standards

Applies to all Brew-Workspace applications, packages and contributions.
Use the architecture document for boundaries and each app's AGENTS.md for
product-specific constraints. MUST indicates a required rule; SHOULD is the
default, with a reasoned exception. Legacy code migrates incrementally.

## 1. Design and scope

- MUST protect existing behavior, data and public contracts unless a change
  is explicitly agreed. Keep feature work separate from unrelated refactors.
- MUST keep one authoritative implementation of each business rule (DRY);
  similar-looking UI alone does not justify an abstraction.
- SHOULD favor single responsibility, high cohesion, loose coupling,
  dependency inversion at external effects, and composition over inheritance.
- SHOULD prefer pure functions, plain data and small named interfaces. Apply
  SOLID to actual variability, not to justify unnecessary layers or classes.
- MUST avoid speculative dependencies, generic base repositories, empty
  modules and frameworks without a demonstrated requirement (KISS/YAGNI).
- MUST document meaningful architecture trade-offs in ADRs. A breaking
  contract, new deployment component, new storage provider or security model
  requires an explicit migration or rollout plan before implementation.

## 2. Source conventions and TypeScript

- New application folders and files SHOULD use kebab-case; React exports and
  types use PascalCase, functions/variables camelCase, hooks useFoo. Preserve
  framework-reserved names and avoid naming-only churn in legacy code.
- Use English identifiers, technical comments and documents. User-visible copy
  must follow the application's locale conventions.
- Name functions by behavior; use clear domain terminology. Prefer named
  exports for reusable code, default exports for framework routes and existing
  framework conventions. Keep files cohesive rather than enforcing line counts.
- MUST maintain strict typing. Avoid any, unchecked type assertions and
  non-null assertions; if an external library makes an exception necessary,
  narrow its scope and explain it. Never suppress checks just to pass CI.
- External input (API, forms, URL, storage, environment) starts as untrusted
  data. Parse and validate at the boundary, then use an appropriate typed model.
- Prefer discriminated unions for exclusive states or business variants,
  immutable updates for shared state, and explicit return types at important
  public boundaries. Do not equate transport/form DTOs with validated models.
- Keep error codes stable and separate from user-facing text. Expected domain
  failures should be explicit; unexpected failures retain context. Do not
  silently swallow errors or substitute valid-looking values for invalid data.

## 3. Modules and imports

- MUST follow the permitted dependency directions in [architecture](architecture.md).
- Keep application-specific code inside that application. Cross-feature
  communication uses explicit feature APIs, not private file imports.
- Keep route entries focused on framework concerns and assembling features.
- Keep shared code generic. UI primitives do not know pricing rules; utilities
  do not become a hidden location for business policy.
- Separate server-only and browser-only entry points. Avoid broad barrel
  exports that mix runtimes or introduce circular imports.
- During migration, legacy boundaries can remain until their planned phase.
  New code must not deepen existing coupling. Add automated import boundaries
  as part of the migration, not blanket exceptions that weaken enforcement.

## 4. React and Next.js

- MUST consult the installed application's Next.js documentation when
  implementing framework-specific behavior; package versions differ.
- Server Components are the default. Introduce client components only where
  browser APIs, event handling or client state are needed. Do not put
  use-client indiscriminately on layouts or routes.
- Business decisions and calculations belong outside JSX. UI components own
  interaction and rendering; hooks coordinate React behavior, not domain rules.
- Keep state at the narrowest necessary scope. Keep derived state derived;
  do not synchronize it through effects when calculation is enough.
- Use effects to synchronize external systems, with proper cleanup. Handle
  hydration and loading/empty/error/success states intentionally.
- Avoid redundant state, effect loops, unnecessary context and speculative
  memoization. Measure before optimizing; preserve correctness first.
- Keep stable keys for dynamic collections. Preserve focus and keyboard
  interactions, labels, accessible error messages, contrast and reduced motion.
- Use semantic elements; test responsive layouts and long translations.
- Do not use shared caches for private user data. Define freshness and
  invalidation per use case; verify the installed framework's behavior.

## 5. Data and security

- MUST validate input at each trust boundary, including imports and stored
  drafts. Client-side checks are not a substitute for server-side enforcement.
- MUST enforce access to protected resources at the operation/data boundary,
  not just navigation or UI. Future Supabase use requires explicit RLS and
  ownership tests (including denied cross-user/cross-tenant access).
- MUST keep private secrets in server-only configuration and never commit
  .env files, credentials, private keys or real customer fixtures. NEXT_PUBLIC
  values must be safe to expose. Provide names and safe placeholders in
  a sanitized environment template when introduced.
- Treat logging as a security boundary: omit secrets, tokens and sensitive
  customer/estimate contents. Record safe operation and failure context.
- Introduce persistence schema versions and tested migrations for incompatible
  data changes; do not overwrite good user data after a failed migration.
- Keep monetary arithmetic deterministic and centralized. Document currency,
  precision and rounding. Ensure rendered line items, subtotals and totals
  obey the chosen policy. Do not choose an undocumented rounding policy.
- For future external I/O, define timeout, failure handling and retry policy
  as appropriate; mutating retries must not create duplicates. Use transactions
  for multi-record invariants when there is a real transactional store.

## 6. Dependency and environment management

- Use the declared pnpm version and the workspace lockfile. Install from root
  with `corepack pnpm install --frozen-lockfile` for repeatable builds.
- Node.js 22 is the current documented baseline; the local audit ran on 25.2.1.
  Pin an agreed supported runtime before enforcing CI; do not claim it is
  already pinned. Align Node type definitions as needed.
- Keep dependencies app-local unless they truly belong in shared tooling.
  Consider bundle weight, maintenance, licensing, runtime compatibility and
  risk before adding a package.
- Update the manifest and lockfile together. Avoid unrelated upgrades in
  feature PRs; handle dependency/security updates explicitly.
- Keep framework versions independently compatible; version unification is
  a separate tested change, not a prerequisite for all development.

## 7. Testing strategy

Test behavior rather than internal implementation. Prefer a small number
of meaningful deterministic tests over large fragile snapshots.

| Level | Scope | Example |
| --- | --- | --- |
| Unit | Pure domain/operations | Rate override, decimal input, fixed/range, rounding, constraints |
| Integration | Real boundaries or controlled substitutes | Storage round-trip, v1 and legacy migration, malformed input |
| Component | User interaction | Validation messages, reorder, keyboard and focus |
| E2E / HTTP | Critical paths | Create/preview/download estimate; localized web routing and SEO |

- Add regression tests before fixing a bug when feasible. For behavior changes,
  test both normal and invalid/boundary inputs. Explicitly document intended
  behavior changes rather than silently updating assertions.
- Keep tests isolated; use deterministic IDs/time where relevant. Avoid live
  production services and real customer data. Test expected failure and
  recovery as well as success.
- Korriban: prioritize arithmetic and validation, then draft storage and
  end-to-end export. Test PDF output using semantic text/amount assertions
  plus layout checks for long multi-page documents.
- Web: retain route, SEO and localization contracts. Check both locales and
  client interactions; test browser preference independently of explicit URL.
- Existing web tests use Node's test runner. Korriban test tooling is not
  installed; prefer a minimal suitable runner. Vitest/Testing Library and
  Playwright are candidates, not mandated dependencies until chosen.

## 8. Quality gates and delivery

Current root commands:

```sh
corepack pnpm lint
corepack pnpm test
corepack pnpm build
corepack pnpm --filter web exec tsc --noEmit
corepack pnpm --filter korriban exec tsc --noEmit
```

Root test currently runs only web tests; HTTP SEO integration tests require
a production server (see web README). Korriban has no test command yet.
Report unavailable checks rather than conflating missing coverage with passing.

Target CI: frozen install, lint (including import rules), typecheck, unit and
integration suites, production build of affected apps, critical E2E smoke
tests and review before merge. Until the workflow is implemented, run relevant
checks locally. Avoid weakening checks to unblock delivery.

Use focused commits and PRs. Describe what changed, why, how it was validated,
and implications for API/data/deployment; include visuals for meaningful UI
changes. Avoid combining a large structural migration with a behavioral fix.
For releases with data changes, specify backward compatibility, recovery and
rollback strategy.

### Definition of done

- [ ] Acceptance criteria and product contracts are satisfied.
- [ ] Changes follow module and runtime boundaries.
- [ ] Validation, failure states, security and data compatibility are addressed.
- [ ] Behavioral changes have meaningful regression tests.
- [ ] Relevant lint/typecheck/test/build results are recorded honestly.
- [ ] Both locales and accessibility are checked where UI changed.
- [ ] Docs and ADRs are updated when relevant; no unrelated changes or secrets.
- [ ] Any follow-up work, unverified checks or risks are explicit.

## 9. Working with agents

Follow AGENTS.md at the repository and application level. Read existing source
and local framework documentation before changing code. Do not implement
extra phases without approval. Use the architecture as a constraint, not
permission for a rewrite. Make a small reviewable diff, preserve user edits
and report actual verification. Document material choices and uncertainty.
