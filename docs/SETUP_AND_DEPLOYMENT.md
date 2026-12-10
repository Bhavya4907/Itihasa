# Deploy the curated reading collection

Use Node.js 24.14.1 and install locked dependencies with `npm ci`. Set `NEXT_PUBLIC_SITE_URL` to the public HTTPS origin before building so metadata and sitemap links use the correct domain.

```sh
npm run lint
npm test
npm run build
npm run typecheck
npm run test:e2e
npm start
```

The browser suite starts a production server on port 3010 and uses the Playwright Chrome channel. Deploy the tested revision. Roll back by redeploying the previous revision. The public release reads published entries from `src/data/seed/` and needs no writable volume or database credentials. Publish a correction by reviewing a versioned change to the entry and its references, then rebuilding.

## Local editorial prototype

For single-user experiments set `NEXT_PUBLIC_ENABLE_LOCAL_EDITORIAL=true` in `.env.local` and run `npm run dev -- --hostname 127.0.0.1`. This enables shared file-backed state in `.local-data/`. Use a disposable checkout for the prototype browser suite, which creates sample submissions, threads and entities. Set `ITIHASA_E2E_LOCAL_EDITORIAL=1` when running that suite. Production builds always serve the read-only collection.

## Hosted PostgreSQL / PostGIS & Supabase release

Database schema development lives in `supabase/migrations/`:

1. Apply `0001_initial_schema.sql`, `0002_rls_and_indexes.sql`, `0003_discussions_and_dynamic_crud.sql`, and `0004_public_read_and_postgis_rpcs.sql` in order on a PostgreSQL 15+ database with `postgis`, `pgcrypto`, and `pg_trgm` enabled.
2. Export the verified corpus transactionally and load it into the database:
   ```sh
   npm run seed:export-sql > seed.sql
   ```
3. Set `ITIHASA_DATA_MODE=supabase`, `NEXT_PUBLIC_SUPABASE_URL`, and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (plus `SUPABASE_SERVICE_ROLE_KEY` server-only when enabling editorial writes) in your runtime environment. When unset or in `curated` mode, the application continues serving the verified local catalog from `src/data/seed/`.
