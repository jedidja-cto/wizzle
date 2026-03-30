# Wizzle

Production-grade monorepo scaffold for the Wizzle education platform.

## Stack

- `apps/mobile`: Expo React Native app
- `apps/web`: Next.js App Router app
- `packages/*`: shared TypeScript packages
- `infra/supabase`: local Supabase configuration and migrations
- `turbo` + `pnpm` workspaces + `changesets`

## Quick start

```bash
pnpm install
pnpm dev
```

## Scripts

- `pnpm dev`: runs all workspace dev servers through Turbo
- `pnpm build`: builds all buildable workspaces
- `pnpm lint`: runs lint tasks across the monorepo
- `pnpm typecheck`: runs TypeScript checks across the monorepo
- `pnpm changeset`: create a changeset entry
- `pnpm version-packages`: apply Changesets version bumps
- `pnpm release`: publish via Changesets

## Environment

Copy `.env.example` to `.env` and fill in Supabase and Claude credentials.

