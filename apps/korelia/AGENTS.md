<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Korelia

Follow the root [AGENTS.md](../../AGENTS.md), the [architecture](../../docs/architecture.md),
and [engineering standards](../../docs/engineering-standards.md).

## Current application

- The Next.js App Router lives in `src/app/`.
- The initial user-facing language is Polish.
- Tailwind CSS and daisyUI are configured in `src/app/globals.css`.

## External documentation

- Use Context7 MCP when working with external libraries
  and frameworks.
- Verify documentation against the installed package version.
- Follow official daisyUI and Tailwind CSS conventions.
- Do not use deprecated APIs or component classes.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
