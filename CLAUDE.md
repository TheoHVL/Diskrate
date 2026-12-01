# Diskrate

Music listening journal, statistics and communities across Spotify, Deezer and Apple Music. See `README.md`, `ROADMAP.md` and `docs/`.

## Repository

- pnpm + Turborepo monorepo: `apps/api` (NestJS + Prisma), `apps/web` (Next.js), `packages/shared` (Zod schemas and types shared by API and web).
- `packages/shared` is compiled to `dist/`; Turborepo builds it before dependent tasks.
- The Prisma client is generated into `apps/api/src/generated/` (git-ignored) by the api scripts.
- The API is ESM: relative imports end in `.js`.

## Commands

- `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`, `pnpm format:check`
- `pnpm test:e2e` needs PostgreSQL and `DATABASE_URL` / `JWT_SECRET` (see `apps/api/.env.example`).
- Schema change: edit `apps/api/prisma/schema.prisma`, then `pnpm --filter @diskrate/api db:migrate`.

## Conventions

- Commit messages: `[TAG] Description`, with tags `[INIT]`, `[ADD]`, `[UPDATE]`, `[FIX]`, `[DEL]`, `[REFACTO]`, `[DOC]`, `[TEST]`, `[CONF]`. Specific tags (`[DOC]`, `[TEST]`, `[CONF]`) take precedence over generic ones.
- The owner pushes commits themselves.
- Documentation is in French; code, identifiers and code comments are in English.
- Strategy, unannounced features and business model are kept outside this public repository. Do not add them here.
- Record structural decisions in `docs/DECISIONS.md`.
