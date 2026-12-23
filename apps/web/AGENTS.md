# brewStudio web

Follow the root [AGENTS.md](../../AGENTS.md), the [architecture](../../docs/architecture.md)
and [engineering standards](../../docs/engineering-standards.md).
Read the relevant guide in this application's `node_modules/next/dist/docs/`
before writing Next.js code.

## Responsibilities

This is a public, bilingual studio website. Keep it primarily static and
content-oriented; do not introduce backend or enterprise domain layers without
a concrete use case.

- The current route entry points are under `src/app/[locale]/`.
- `src/components/` holds page sections, shared layouts and animation helpers;
  `src/lib/` holds localized content, route helpers and SEO metadata.
- Group new content-heavy functionality by feature as the application evolves.
- Prefer Server Components and small client-only interactive islands; avoid
  importing whole content dictionaries into client bundles when unnecessary.
- Preserve keyboard accessibility, reduced-motion behavior, and meaningful
  server-rendered HTML even without JavaScript.
- Localize user-facing text in both English and Polish; never translate route
  slugs, IDs, anchors or external URLs through a generic text mapper.

## Public URL and SEO contracts

- `/en` and `/pl` are explicit language URLs and must not be redirected based on browser preference.
- Only `/` negotiates the initial locale. Polish wins when it is the highest-priority preference; otherwise English. Preserve query parameters and cache/Vary behavior.
- Services use the existing English slugs in both locales. Preserve legacy permanent redirects from `/uslugi/...`.
- Language switching must retain the current logical page.
- Keep canonical, reciprocal hreflang, English x-default, translated metadata,
  structured data, sitemap, robots and Open Graph behavior consistent.
- Unknown locales and service slugs must return 404.

## Checks

From the repository root:

```sh
corepack pnpm --filter web lint
corepack pnpm --filter web exec tsc --noEmit
corepack pnpm --filter web test
corepack pnpm --filter web build
```

For HTTP/SEO integration tests, start a production build on port 3011
(`corepack pnpm --filter web exec next start -p 3011`) and run
`corepack pnpm test:integration`. Use `SITE_TEST_URL` to override the test target.
The production build currently requires network access for Google Fonts.
