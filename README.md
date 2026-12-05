# ShelfLife — Nie marnuj, podaj dalej

ShelfLife connects abandoned GitHub repositories (_cmentarzysko repozytoriów_) with everyday people, micro-businesses, and local NGOs who need simple digital tools for free — powered by plain-language Polish AI matching.

Built for **BIT Festival 2026 (Gliwice)**.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript 5** (`strict`)
- **Tailwind CSS 4** + **shadcn/ui** + accessible Polish UI (`<html lang="pl">`, high-contrast & large-font toggles, PWA manifest)
- **PostgreSQL + pgvector** (Supabase) via **Prisma 6**
- **Auth.js v5** (GitHub OAuth for project authors only; no login required for seekers)
- **Google Gemini on Vertex AI** (`@google/genai`) with deterministic `mock` provider for CI & E2E
- **Resend** transactional email (graceful log fallback when `RESEND_API_KEY` is unset)
- **Vitest 5** (unit) + **Playwright** (E2E desktop & mobile Chromium)

## Local Setup

```bash
cp .env.example .env.local   # fill values (set AI_PROVIDER=mock for offline dev)
pnpm install
pnpm db:generate
pnpm api:types
pnpm db:migrate
pnpm seed
pnpm dev
```

`pnpm db:migrate`, `pnpm seed`, and `pnpm db:studio` load `.env.local` through `dotenv-cli` before running Prisma. Set `DATABASE_URL` and `DIRECT_URL` in that file for local development and keep it out of version control. Exported variables take precedence, so CI can supply its connection URLs without creating `.env.local`.

## Key Scripts

| Script                             | Purpose                                                                  |
| ---------------------------------- | ------------------------------------------------------------------------ |
| `pnpm dev`                         | Run local development server                                             |
| `pnpm build`                       | Production build                                                         |
| `pnpm typecheck`                   | TypeScript strict check (`tsc --noEmit`)                                 |
| `pnpm lint`                        | ESLint + Prettier check                                                  |
| `pnpm test` / `pnpm test:coverage` | Vitest unit tests                                                        |
| `pnpm e2e`                         | Playwright E2E suite                                                     |
| `pnpm db:migrate`                  | Apply pending Prisma migrations                                          |
| `pnpm seed`                        | Idempotently seed demo projects & needs from `prisma/seed/projects.json` |
| `pnpm db:studio`                   | Open Prisma Studio                                                       |
| `pnpm api:types`                   | Regenerate `openapi/generated/api.d.ts` from `openapi/api.yaml`          |

## Documentation

- Product specification: `docs/spec.md`
- Architecture & API map: `docs/architecture.md`
- Decision log: `docs/decisions.md`
- Agent & zone guidelines: `AGENTS.md`
