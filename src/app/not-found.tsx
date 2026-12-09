import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[900px] px-4 py-16 sm:px-6 lg:px-8">
      <div className="archival-surface p-10 space-y-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
          404 · Uncatalogued Reference
        </p>
        <h1 className="font-editorial text-4xl font-semibold">
          Historical Record Not Found
        </h1>
        <p className="text-sm leading-relaxed text-[var(--text-ink-muted)]">
          The requested permanent ID, slug, or archival resource is not in the published corpus. Try searching by alternate spelling or historical name.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/search"
            className="bg-[var(--accent-forest)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FAF8F3]"
          >
            Search Archive
          </Link>
          <Link
            href="/encyclopedia"
            className="border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold uppercase tracking-wider"
          >
            Encyclopedia Index
          </Link>
        </div>
      </div>
    </div>
  );
}
