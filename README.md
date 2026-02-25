# Library Control

Library Control is a small monorepo with a TypeScript API and a Vite-based UI to manage books, loans and readers.

Project layout
- packages/api — TypeScript backend (Drizzle ORM, migrations)
- packages/ui — Frontend (Vite + React + Tailwind)
- docker-compose.yaml, workspace package.json at repo root

Quick start (dev)
1. Install dependencies:
   ```sh
   pnpm install
   ```
2. Run both packages:
   ```sh
   pnpm -w run dev
   ```
3. Or run only one package:
   ```sh
   pnpm --filter api run dev
   pnpm --filter ui run dev
   ```

Environment
- API environment variables: packages/api/.env

Database & migrations
- Drizzle config: packages/api/drizzle.config.ts
- Migrations folder: packages/api/drizzle/

Testing / API examples
- Manual HTTP requests: api-tests.http

Useful files
- packages/api/src — API source
- packages/ui/src — UI source
- packages/ui/index.html — UI entry

Contributing
- Follow repository conventions, add migrations for schema changes.

