import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SearchExplorerClient } from "@/components/explorers/SearchExplorerClient";

export const dynamic = "force-dynamic";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; type?: string; era?: string; region?: string }>;
}) {
  const sp = await searchParams;

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div>
        <Breadcrumbs items={[{ label: "Universal Search" }]} />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
          Multi-Field Discovery Engine
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
          Search Across Eras, Scripts, Aliases &amp; Collections
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[var(--text-ink-muted)]">
          Supports typo tolerance, ancient and colonial place aliases, negative BCE/CE year filtering, and grouped results by entity type.
        </p>
      </div>

      <SearchExplorerClient
        initialQuery={sp.q ?? ""}
        initialType={sp.type ?? "all"}
        initialEra={sp.era ?? "all"}
        initialRegion={sp.region ?? "all"}
      />
    </div>
  );
}
