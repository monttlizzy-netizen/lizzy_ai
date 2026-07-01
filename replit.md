# English With Lizzy™

A premium AI-powered SaaS platform for teachers, tutors and homeschool educators to generate professional teaching resources in seconds using Lizzy AI™.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/english-with-lizzy run dev` — run the frontend (port 21548)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Wouter + Tailwind CSS + shadcn/ui + Recharts
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — OpenAPI spec (source of truth)
- `lib/db/src/schema/resources.ts` — resources table schema
- `artifacts/api-server/src/routes/` — backend route handlers (health, resources, dashboard, generate)
- `artifacts/english-with-lizzy/src/` — frontend React app
  - `pages/` — landing, login, register, dashboard, generate, resources, marketplace, settings
  - `components/` — shared UI components including resource-viewer, app-sidebar, app-layout
  - `hooks/use-auth.tsx` — auth context (mock auth, localStorage)

## Architecture decisions

- Contract-first: OpenAPI spec gates all codegen; never hand-write types that codegen produces.
- The AI generate endpoint (`POST /api/generate`) uses a high-quality template generator (no external AI key needed). It can be upgraded to a real LLM later.
- Auth is mock (localStorage) on the frontend — no backend auth endpoint. Can be replaced with Clerk or Replit Auth.
- Resources are stored per-user in the `resources` table; content is stored as JSONB.
- The dashboard uses three dedicated aggregation endpoints (stats, recent, by-type) rather than client-side computation.

## Product

- **Landing page**: Hero, feature cards, pricing, testimonials, CTA sections
- **Auth**: Login, Register, Forgot Password (mock, localStorage)
- **Dashboard**: Stats cards, recent resources, resource type chart
- **AI Generator**: Form with Curriculum, Resource Type, Grade, Level, Topic, Duration, Instructions → generates rich structured content
- **Resource types**: Worksheet, Lesson Plan, Quiz, Reading Passage, Vocabulary List
- **Curriculums**: South African CAPS, ESL, EFL, General English, Cambridge English, Homeschool
- **My Resources**: Save, browse, filter, view, delete generated resources
- **Marketplace**: Coming Soon page
- **Settings**: Profile and preferences

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Import types from `@workspace/api-client-react` (the package root), never from `@workspace/api-client-react/src/generated/api.schemas` — that deep import path is not exported and breaks Vite's module resolution.
- Workflows are managed by the artifact system: `artifacts/api-server: API Server` and `artifacts/english-with-lizzy: web`. Do not create duplicate manual workflows for these.
- The API server dev script builds first then starts — so `dev` is slower than just `start`. This is intentional.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
