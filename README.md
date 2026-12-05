# k_and_d monorepo

This repository contains two independent Next.js applications managed by a pnpm workspace:

| Application | Directory | Development URL |
| --- | --- | --- |
| Studio website | `apps/web` | http://localhost:3000 |
| Korriban | `apps/korriban` | http://localhost:3001 |

## Setup

Use Node.js 22 and pnpm 10.33.2 (the version declared in `package.json`). Install dependencies from the repository root:

```bash
corepack pnpm install --frozen-lockfile
```

Run both apps, or one app at a time:

```bash
corepack pnpm dev
corepack pnpm dev:web
corepack pnpm dev:korriban
```

Run checks from the root:

```bash
corepack pnpm lint
corepack pnpm build
corepack pnpm test
```

The web integration test needs a production server on port 3011. Start it with `corepack pnpm --filter web exec next start -p 3011`, then run `corepack pnpm test:integration`. Set `SITE_TEST_URL` to override the test URL.

Keep application environment files in their application directories, for example `apps/korriban/.env.local`. They are ignored by Git.

See the READMEs in each application for application-specific details.
