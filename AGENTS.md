<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes - APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Brew-Workspace engineering rules

The pnpm monorepo contains three independent products. The brewStudio marketing
site lives in `apps/web`, the Korriban estimate generator in `apps/korriban`,
and the Korelia CRM in `apps/korelia`.
Apply this file throughout the repository and the closest application AGENTS.md.

## Before changing code

- Read the relevant [architecture](docs/architecture.md), [engineering standards](docs/engineering-standards.md), and application instructions.
- Inspect the actual implementation, package versions, and Git status. Do not assume the target directory structure has been implemented.
- For Next.js, resolve the installed documentation from the affected application, not the workspace root.
- Keep changes within the requested scope. Do not alter unrelated code, overwrite existing user changes, or perform a broad migration as a side effect of a feature.
- For cross-module changes, new dependencies, security/data changes or breaking contracts, explain the trade-offs and seek approval before implementation when outside the agreed scope.

## MCP Usage Policy

- Use MCP tools only when relevant to the current task.
- Retrieve only necessary documentation sections.
- Reuse previously retrieved context when possible.
- Avoid redundant MCP calls.
- Prefer local source code for understanding existing behavior.
- Use Next.js DevTools for runtime diagnostics.
- Verify library versions before requesting documentation.

## Architecture and implementation

- Keep applications independently buildable. Never import another application's internal files.
- Organize business code by capability, not generic file type. Keep Next.js routes as entry points and composition boundaries.
- Keep business rules independent of React, Next.js, state libraries, and storage. Centralize each business rule; do not duplicate it in different views.
- Maintain one-way dependencies, explicit public module boundaries, and a clear separation between browser-only and server-only code.
- Prefer the simplest solution satisfying current requirements. Do not create speculative abstractions, packages, services, or dependencies.
- Use strict TypeScript; validate external data at boundaries. Never expose a secret or trust client-side authorization.
- Preserve current public routes, supported languages and persisted data unless an explicit migration is agreed.
- Use English for source identifiers, comments and engineering documentation; keep user copy localized.

## Verification and delivery

- Add or update tests for behavioral changes, especially business rules, permissions and migrations. Do not alter tests merely to hide regressions.
- Run the relevant lint, typecheck, tests and build when feasible. Consult the current scripts; root test currently covers only the web app.
- Check the final diff and report what changed, actual verification results, known limitations and remaining work. Never claim checks that were not run.
- Update documentation when changing contracts or architectural decisions. Use [ADRs](docs/adr/README.md) for significant decisions.

The [migration plan](docs/migration-plan.md) records planned work. Do not execute later phases automatically.
