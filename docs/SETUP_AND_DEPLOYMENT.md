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

## Hosted editorial release

Database schema development lives in `supabase/migrations/`, including `0003_discussions_and_dynamic_crud.sql`. The SQL exporter covers source and entity headers. A hosted editorial release requires authenticated roles and owner-scoped records, complete relational import, a reviewed publication transaction and a fresh-database restore rehearsal.
