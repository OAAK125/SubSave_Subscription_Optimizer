# SubSave — Subscription Cost Optimizer

A free, no-login-required tool that lets users pick their current subscriptions and see where they could switch to cheaper alternatives, bundles, or plans. The north-star metric is **savings accepted per session**.

## Run & Operate

- `pnpm --filter @workspace/subscription-optimizer run dev` — run the frontend (port $PORT, auto-assigned)
- `pnpm --filter @workspace/api-server run dev` — run the API server (requires DATABASE_URL)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env for API: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind CSS + shadcn/ui + Framer Motion
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (v4), drizzle-zod
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild

## Where things live

- `artifacts/subscription-optimizer/` — React frontend (the main user-facing app)
- `artifacts/api-server/` — Express API server
- `artifacts/mockup-sandbox/` — Design canvas / component preview server
- `lib/api-client-react/` — Generated React Query hooks for the API
- `lib/api-spec/` — OpenAPI spec + Orval config
- `attached_assets/subscription-optimizer-PRD_1785326875334.md` — Full product PRD

## Architecture decisions

- No bank linking by design — users manually select subscriptions; privacy-first differentiator
- Frontend-only MVP: the subscription data and recommendations are bundled in the client; the API is scaffolded but not yet wired to the frontend
- Framer Motion used for animated savings numbers and transition effects in the hero

## Product

Users arrive at the hero, click "Find my savings", select which subscriptions they pay for, and receive a list of cheaper alternatives/bundles with estimated monthly savings. No account required.

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Always run `pnpm install` from the workspace root before starting workflows — artifact node_modules are managed by the root lockfile
- The API server requires `DATABASE_URL`; the frontend runs standalone without it

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
- PRD: `attached_assets/subscription-optimizer-PRD_1785326875334.md`
