# Korelia

Korelia is a CRM application built with the Next.js App Router, TypeScript,
Tailwind CSS 4, and daisyUI 5. The initial app serves a static Polish home page
and requires no environment variables.

Run Korelia from the workspace root with `corepack pnpm dev:korelia` and open
[localhost:3002](http://localhost:3002).

See the [product roadmap](roadmap.md) for the proposed CRM phases.

## Checks

```sh
corepack pnpm --filter korelia lint
corepack pnpm --filter korelia typecheck
corepack pnpm --filter korelia build
```

Serve the production build on the same port with `corepack pnpm --filter korelia start`.
