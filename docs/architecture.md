# Brew-Workspace architecture

Status: agreed direction; incremental migration pending.
Baseline: 2026-12-23.

This document distinguishes the **current implementation** from the **target
architecture**. It does not authorize an immediate rewrite.

## 1. Context and goals

Brew-Workspace (repository `k_and_d`) is a pnpm workspace containing independently
deployable products. Optimize for reliable business behavior, simple onboarding,
testability, isolated changes and predictable delivery by humans and agents.

| Application | Role | Current stack |
| --- | --- | --- |
| `apps/web` | Public brewStudio marketing site | Next.js 16.2.12, React 19.2.4, Tailwind 4, Framer Motion |
| `apps/korriban` | Create estimates, edit local drafts, preview and export PDF | Next.js 16.4.3, React 19.3.0, Tailwind 4, shadcn/Base UI, Zustand, Zod, react-pdf |
| `apps/korelia` | CRM application foundation | Next.js 16.5.3, React 19.3.0, Tailwind 4, daisyUI 5 |
| Workspace | Installation and orchestration | pnpm 10.33.2, TypeScript strict, ESLint |

Package manifests and the lockfile are authoritative for versions; the table
records the baseline. Supabase SDKs are present in Korriban but are not part of
the active estimate flow. The deployment provider is not specified here.

```mermaid
flowchart LR
  Visitor --> Web["brewStudio / web"]
  Estimator --> K["Korriban"]
  CrmUser["CRM user"] --> Korelia["Korelia"]
  K --> Browser[("Browser localStorage")]
  K --> PDF["Client-generated PDF"]
  K -. "Future, separately approved" .-> Supabase[("Supabase")]
```

Each application runs independently.

## 2. Current code map

### web

| Path (relative to apps/web) | Responsibility |
| --- | --- |
| `src/app/[locale]/` | Localized layouts, home, not-found, service detail routes |
| `src/app/sitemap.ts`, `robots.ts`, `opengraph-image/` | Search and social metadata endpoints |
| `src/components/` | Sections, navigation, visual primitives, interactive animations |
| `src/lib/content.ts`, `services.ts` | Marketing and service copy |
| `src/lib/i18n.ts`, `translations/pl.json` | English-source translation with fallback |
| `src/lib/routing.ts`, `site.ts` | Language routing and SEO metadata |
| `src/proxy.ts` | Root language negotiation and legacy redirects |
| `tests/` | Routing unit tests and HTTP/SEO integration tests |

The site uses static generation and small interactive components. Preserve
these characteristics. Main concerns are mixed responsibilities in components
and lib, and recursive translation of arbitrary string fields.

### korriban

| Path (relative to apps/korriban) | Responsibility |
| --- | --- |
| `app/[lang]/` | Localized root layout, landing route, generator route |
| `app/[lang]/generate/estimate-form.tsx` | Editor orchestration, validation trigger, local UI state |
| `app/[lang]/generate/use-estimate-editor.ts` | Draft mutation commands |
| `app/[lang]/generate/estimate-*-fields.tsx` | Details, categories and task inputs |
| `app/[lang]/generate/estimate-validation.ts` | Translated validation errors |
| `app/[lang]/generate/estimate-preview.tsx` | HTML preview |
| `app/[lang]/generate/estimate-pdf-*.tsx` | PDF rendering and download |
| `app/lib/estimate-draft.ts` | Draft schemas, defaults, parsing, cost calculations |
| `app/lib/estimate-store.ts` | Zustand state, persistence, legacy draft loading |
| `app/components/ui/` | UI primitives |
| `app/i18n/` | Typed PL/EN dictionaries and server-side loading |
| `app/lib/supabase/` | Unwired browser/server/session helpers |
| `proxy.ts` | Root redirect to Polish |
| `next.config.ts` | Cache components, legacy route redirect and noindex |

Baseline risks: cost formulas duplicated across views; floating-point rounding
can produce inconsistent displayed amounts, incomplete vs finalized data
validation is mixed, store is coupled to persistence, and invalid/duplicate
IDs can enter through persisted input. No Korriban automated test suite or
tracked CI workflow exists at baseline.

### korelia

The Next.js App Router lives in `apps/korelia/src/app/`. The initial Polish
home route is static. The root layout loads Tailwind CSS and daisyUI through
the app's PostCSS configuration.

## 3. Target repository structure

```text
k_and_d/
  apps/
    web/
    korriban/
    korelia/
  docs/
    architecture.md
    engineering-standards.md
    migration-plan.md
    adr/
  AGENTS.md
  README.md
  package.json
  pnpm-workspace.yaml
  pnpm-lock.yaml
```

Add `packages/*` to the workspace configuration only when introducing actual
shared packages. Shared tooling configuration is a likely first candidate.
Shared UI requires a demonstrated design need across applications and
compatibility between React versions.

Apps may consume shared packages through explicit exports, but must never
import other applications' internal source. Shared packages must not import
apps. Avoid a central dumping ground for unrelated business code.

## 4. Target web structure

```text
apps/web/src/
  app/                      # Existing routes and metadata entry points
  features/
    home/
      components/
      content.ts
    services/
      components/
      content.ts
  shared/
    ui/
    layout/
    animations/
    i18n/
    seo/
  config/
  proxy.ts
```

This is feature-based organization, not a mandatory domain/application/
infrastructure split. Feature-specific content and components belong together;
shared code must be genuinely generic. Routes compose features and implement
Next.js conventions. Preserve existing explicit locale URLs, legacy 308
redirects, metadata, query parameters, initial negotiation, 404s and SEO tests.

Translation should target explicit content fields or stable message IDs instead
of blindly translating identifiers and route values. Migrate incrementally
without changing published copy or SEO.

## 5. Target Korriban structure

```text
apps/korriban/src/
  app/
    [locale]/
      page.tsx
      layout.tsx
      generate/page.tsx
    globals.css
  modules/
    estimates/
      domain/
      application/
      infrastructure/
      presentation/
  shared/
    ui/
    i18n/
    utils/
  config/
  integrations/
    supabase/               # When activated
  proxy.ts
```

Move the root app and proxy together when migrating to src; update tsconfig
aliases, shadcn configuration, asset references and Next route types. Renaming
the dynamic parameter from lang to locale must preserve URLs. Do not create
empty folders or placeholder modules for hypothetical products.

### Estimate module responsibilities

| Layer | Owns | Excludes |
| --- | --- | --- |
| Domain | Valid estimate model, constraints, rate resolution, calculation, money policy | React, browser APIs, SDKs, translated strings |
| Application | Use cases, draft/estimate mapping, typed errors, storage ports, orchestration | React, Next.js, concrete storage |
| Infrastructure | Browser storage, persisted schemas and migrations, PDF rendering, future database adapters | Business policy, page orchestration |
| Presentation | Editor, controls, preview, locale formatting, hooks, Zustand | Independent pricing formulas, raw database access |
| Composition | Wiring adapters, routes, config, environment boundaries | Business rules |

An illustrative directory, not a required file per operation:

```text
modules/estimates/
  domain/
    estimate.ts
    estimate-calculator.ts
    estimate-rules.ts
  application/
    estimate-draft.ts
    estimate-commands.ts
    prepare-estimate.ts
    ports/draft-storage.ts
  infrastructure/
    storage/local-draft-storage.ts
    storage/draft-schema.ts
    storage/draft-migrations.ts
    pdf/
  presentation/
    components/
    hooks/
    store/
    i18n/
  # Explicit browser-safe/server-only entry points if needed.
```

Use pure functions and types before classes or a DI container. Introduce a port
where an external effect needs isolation; do not invent an interface for every
function. A browser storage port is sufficient until remote persistence is
actually designed. Do not pretend synchronous local storage and async remote
storage are identical.

### Dependencies

Arrows represent permitted source-code dependencies, not runtime calls.

```mermaid
flowchart TD
  Route["App route / composition"] --> P[Presentation]
  Route --> I[Infrastructure]
  Route --> A[Application]
  P --> A
  P --> D[Domain]
  P --> S[Shared UI / formatting]
  A --> D
  I --> A
  I --> D
```

Domain imports only its own pure logic (and justified platform-neutral
utilities); application imports domain and owns ports; infrastructure
implements the ports; presentation accesses the domain/application API.
A browser-safe composition entry point may wire client adapters for
presentation; server-only adapters must have a separate entry point. PDF
rendering is an outbound adapter of a prepared result, not a dependency of
the domain. Do not re-export server and browser modules through one barrel.
Cross-module imports use explicit public APIs; do not reach into other
modules' internals or introduce cycles. Generic shared modules never import
business features.

### Estimate data flow

```mermaid
flowchart LR
  Editor --> Draft["Editable draft"]
  Draft --> Prepare["Validate / normalize"]
  Prepare --> Calculator["Domain calculator"]
  Calculator --> Result["Calculated estimate"]
  Result --> Preview["HTML preview"]
  Result --> Pdf["PDF adapter"]
  Draft --> Store["Storage port"]
  Store --> Local[("Versioned localStorage")]
```

- Drafts can contain incomplete raw text inputs. Conversion to a valid estimate
  must be explicit, validate constraints and return field-addressable error
  codes. Presentation maps codes to translations.
- Fixed means fixed hours, not a separate fixed-price contract. Preserve
  range hours, category rate override, default rate and PLN/EUR behavior.
- Derive a single calculated result for tasks, categories, total, and effective
  rates. Editor can represent incomplete totals explicitly; a finalized
  preview/PDF must not silently replace invalid values with zero.
- Define precision and rounding in one place; see [ADR 0003](adr/0003-estimate-money-precision.md).
- Preserve ID stability, order and legacy draft migration. Zustand holds
  client state, not the authoritative source of business logic.

## 6. Runtime and data boundaries

Keep Server Components default and client islands narrow. A client entry
point cannot import server-only configuration, secret-bearing SDKs or
server data access. Mark server-only boundaries explicitly. Browser storage
access occurs after hydration or in a browser-only event; never during server
rendering. Do not share mutable user-specific state between requests.

Caching is a data-specific decision: public static content differs from
per-user data. Do not enable shared caching for private data or guess API
semantics across different Next.js versions.

Local data is not a secure long-term record or cross-device synchronization.
Before enabling Supabase or authenticated estimates, decide on ownership,
authorization/RLS, schema migrations, retention, recovery and session handling;
then implement and test the server/data boundary. noindex is not a permission
check. Do not introduce auth or cloud storage as part of the structural migration.

## 7. Evolution

The chosen architecture is a modular application, not a distributed system
inside the repository. No separate backend, microservices, message bus,
CQRS, or task orchestrator is planned merely for architectural purity.
Record a new ADR when a real constraint changes the design.

See [engineering standards](engineering-standards.md) and
[migration plan](migration-plan.md) for enforceable expectations and sequencing.
