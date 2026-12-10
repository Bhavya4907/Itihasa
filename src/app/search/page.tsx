import type { Metadata } from "next";
import { getAllEntities } from "@/lib/data/repository";
import { searchEntities, summarizeSearch } from "@/lib/search";
import type { EntityKind, SubcontinentRegion } from "@/types/historical";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SearchExplorerClient } from "@/components/explorers/SearchExplorerClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Search the Collection",
  description:
    "Search historical entities, alternate spellings, inscriptions, museum artifacts, eras, scripts, and active years across South Asian history.",
  alternates: { canonical: "/search" },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    type?: string;
    era?: string;
    region?: string;
    topic?: string;
    language?: string;
    year?: string;
    objectType?: string;
    hasMedia?: string;
    tier?: string;
  }>;
}) {
  const sp = await searchParams;
  const q = sp.q ?? "";
  const parsedYear = sp.year ? Number.parseInt(sp.year, 10) : null;
  const safeYear = parsedYear !== null && !Number.isNaN(parsedYear) && parsedYear !== 0 ? parsedYear : null;
  const hasMedia = sp.hasMedia === "true";
  const verificationTier =
    sp.tier === "source_checked" || sp.tier === "reviewed" ? sp.tier : "all";

  const initial = summarizeSearch(
    searchEntities(await getAllEntities(), {
      q,
      entityType: (sp.type as EntityKind) || "all",
      eraKey: sp.era || "all",
      region: (sp.region as SubcontinentRegion) || "all",
      topic: sp.topic || "all",
      language: sp.language || "all",
      objectType: sp.objectType || "all",
      year: safeYear,
      hasMedia,
      verificationTier,
    }),
    q
  );

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div>
        <Breadcrumbs items={[{ label: "Universal Search" }]} />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
          Search the collection
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
          Search Across Eras, Scripts, Aliases &amp; Collections
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[var(--text-ink-muted)]">
          Search a name in its older or modern spelling. Narrow the results by place, period, language or object type.
        </p>
      </div>

      <SearchExplorerClient
        key={JSON.stringify(sp)}
        initialResults={initial}
        initialQuery={sp.q ?? ""}
        initialType={sp.type ?? "all"}
        initialEra={sp.era ?? "all"}
        initialRegion={sp.region ?? "all"}
        initialYear={safeYear !== null ? String(safeYear) : ""}
        initialTopic={sp.topic ?? ""}
        initialLanguage={sp.language ?? ""}
        initialHasMedia={hasMedia}
        initialTier={verificationTier}
      />
    </div>
  );
}
