# Korriban

Korriban is a Next.js application in the `k_and_d` pnpm workspace.

From the monorepo root, install dependencies and start the development server:

```bash
corepack pnpm install --frozen-lockfile
corepack pnpm dev:korriban
```

The app runs at http://localhost:3001. Its local Supabase and contact settings belong in `apps/korriban/.env.local`; this file is ignored by Git.

Run checks with `corepack pnpm --filter korriban lint` and `corepack pnpm --filter korriban build`.
