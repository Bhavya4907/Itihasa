# Setup, Database Migrations, Backup & Deployment Guide

## 1. Prerequisites

- **Node.js** `20+` (verified on `24.14.1`) and **npm** `10+`
- Optional for production database mode: **PostgreSQL 15+ with PostGIS** or a **Supabase** project

---

## 2. Quick Start (Local Development Mode)

ITIHASA works immediately without external credentials using **Local Development Mode**, which reads the verified historical corpus (`src/data/seed/`) and persists bookmarks, annotations, contributions, editorial reviews, and admin edits inside `.local-data/` (excluded from Git).

```bash
cd z:\itihasa
cp .env.example .env.local
npm install
npm run dev
```

Visit `http://localhost:3000`.

---

## 3. Production Database Setup (Supabase / PostgreSQL + PostGIS)

1. Provision a PostgreSQL 15+ / Supabase instance with the `postgis` and `pg_trgm` extensions enabled.
2. Apply migrations in order:
   - `supabase/migrations/0001_initial_schema.sql`
   - `supabase/migrations/0002_rls_and_indexes.sql`
3. Set environment variables in `.env.local` (or your hosting provider):
   - `ITIHASA_DATA_MODE=supabase`
   - `NEXT_PUBLIC_SUPABASE_URL=...`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY=...`
   - `SUPABASE_SERVICE_ROLE_KEY=...` (server-side only; never expose to client bundles)
4. Seed initial verified corpus:
   ```bash
   npm run seed:export-sql
   ```
   (Generates deterministic SQL insert statements or imports via the admin `/admin` ingestion pipeline.)

---

## 4. Verification Commands

| Command | Purpose |
|---|---|
| `npm run typecheck` | Strict TypeScript validation (`tsc --noEmit`) |
| `npm run lint` | Next.js / ESLint checks |
| `npm test` | Vitest unit & integration test suite |
| `npm run build` | Production Next.js build verification |
| `npm run test:e2e` | Playwright browser end-to-end verification |

---

## 5. Backup & Data Portability

- Historical records can be exported at any time in **JSON**, **CSV**, and **GeoJSON** from `/admin` or `/api/export?format=json`.
- For PostgreSQL deployments, schedule automated `pg_dump --format=custom` snapshots prior to schema migrations and retain immutable `revisions` rows.
