<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Korriban

Read the root [AGENTS.md](../../AGENTS.md), the [architecture](../../docs/architecture.md)
and [engineering standards](../../docs/engineering-standards.md).

## Current application

- Next.js App Router lives in `app/`, with language routes under `app/[lang]/`; the target is `src/app/[locale]/`, not yet implemented.
- The estimate editor, preview and PDF are under `app/[lang]/generate/`.
- `app/lib/estimate-draft.ts` currently contains draft schemas and calculation functions; `app/lib/estimate-store.ts` manages Zustand and browser persistence.
- `app/i18n/` contains typed Polish and English dictionaries; dictionary loading is server-only.
- Supabase helpers exist but are not connected to the active editor flow. Do not presume auth, database migrations, or access control exist.

## Mandatory domain rules

- An editable draft can be incomplete. A finalized/validated estimate cannot contain invalid hours or rates, missing required data, or ambiguous IDs.
- The current estimate types are `range` and `fixed` (fixed hours, not a separate fixed-price billing model). Preserve default/category-specific hourly-rate semantics and currency handling.
- One calculation policy must produce task, category and estimate totals; UI and PDF must display the same result. Do not add independent cost formulas to JSX.
- Do not silently change rounding, monetary units, validation rules or type-switch behavior. The precision decision remains open in [ADR 0003](../../docs/adr/0003-estimate-money-precision.md).
- Maintain compatibility with `korriban:estimate-editor:v1` in localStorage and legacy `korriban:estimate-draft` in sessionStorage. Version persisted schemas and test migrations before changing them.
- Keep browser persistence behind an explicit storage boundary as the module is migrated. Never silently discard a valid draft.
- Generate PDF from validated data; preserve both locales, filenames, font/logo assets and multi-page behavior.
- Keep generic shadcn/Base UI primitives free of estimate-specific rules. Preserve keyboard access, focus management and responsive layouts.
- Keep PDF dependencies off the initial editor path; preserve the dynamic-load boundary.
- Keep the existing noindex behavior; it does not establish authentication. Any future Supabase access must enforce authorization at the data boundary.

## Checks

From the repository root:

```sh
corepack pnpm --filter korriban lint
corepack pnpm --filter korriban exec tsc --noEmit
corepack pnpm --filter korriban build
```

Korriban has no test script at the time these foundations were written. Establish
a regression suite before changing calculation behavior or migrating the editor.
