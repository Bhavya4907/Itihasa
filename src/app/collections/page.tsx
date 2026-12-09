import Link from "next/link";
import { getStaticCatalogData, getWorkspaceState } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { WorkspaceClient } from "@/components/explorers/WorkspaceClient";

export const dynamic = "force-dynamic";

export default async function CollectionsPage() {
  const { collections } = getStaticCatalogData();
  const workspace = await getWorkspaceState();

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      <div>
        <Breadcrumbs items={[{ label: "Collections & Workspace" }]} />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
          Curated Holdings &amp; Personal Study
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
          Curated Collections &amp; Personal Research Shelf
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[var(--text-ink-muted)]">
          Browse thematic collections assembled by ITIHASA curators alongside your persistent personal bookmarks, research notes, reading history, and saved searches.
        </p>
      </div>

      <section className="grid gap-6 md:grid-cols-3">
        {collections.map((col) => (
          <article key={col.slug} className="archival-surface p-6 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                {col.collectionType} Collection · {col.entitySlugs.length} records
              </span>
              <h2 className="mt-1 font-editorial text-2xl font-semibold">
                <Link href={`/collections/${col.slug}`} className="hover:text-[var(--accent-terracotta)]">
                  {col.title}
                </Link>
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-ink-muted)]">
                {col.description}
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-3 text-xs">
              <span className="text-[var(--text-ink-muted)]">{col.curator}</span>
              <Link
                href={`/collections/${col.slug}`}
                className="font-semibold uppercase tracking-wider text-[var(--accent-forest)] hover:underline"
              >
                Open Collection →
              </Link>
            </div>
          </article>
        ))}
      </section>

      <WorkspaceClient
        initialBookmarks={workspace.bookmarks}
        readingHistory={workspace.readingHistory}
        savedSearches={workspace.savedSearches}
      />
    </div>
  );
}
