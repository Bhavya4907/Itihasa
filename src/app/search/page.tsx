import type { Metadata } from "next";
import { getAllEntities, getStaticCatalogData } from "@/lib/data/repository";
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
    polity?: string;
    sourceId?: string;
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

  const [allEntities] = await Promise.all([getAllEntities()]);
  const catalog = getStaticCatalogData();

  const initial = summarizeSearch(
    searchEntities(allEntities, {
      q,
      entityType: (sp.type as EntityKind) || "all",
      eraKey: sp.era || "all",
      region: (sp.region as SubcontinentRegion) || "all",
      topic: sp.topic || "all",
      language: sp.language || "all",
      objectType: sp.objectType || "all",
      polity: sp.polity || "all",
      sourceId: sp.sourceId || "all",
      year: safeYear,
      hasMedia,
      verificationTier,
    }),
    q
  );

  const qLower = q.trim().toLowerCase();
  const matchingStories = catalog.articles
    .filter((a) =>
      !qLower
        ? true
        : a.title.toLowerCase().includes(qLower) ||
          a.standfirst.toLowerCase().includes(qLower) ||
          a.subtitle.toLowerCase().includes(qLower)
    )
    .slice(0, 6);

  const matchingSources = catalog.sources
    .filter((s) =>
      !qLower
        ? false
        : s.citationFormatted.toLowerCase().includes(qLower) ||
          s.authors.join(" ").toLowerCase().includes(qLower) ||
          s.title.toLowerCase().includes(qLower)
    )
    .slice(0, 8);

  const availablePolities = allEntities
    .filter(
      (e) =>
        e.entityType === "civilization" ||
        e.entityType === "empire" ||
        e.entityType === "kingdom" ||
        e.entityType === "dynasty"
    )
    .map((e) => ({ slug: e.slug, canonicalName: e.canonicalName }));

  const availableSources = catalog.sources.slice(0, 40).map((s) => ({
    id: s.id,
    label: s.title,
  }));

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div>
        <Breadcrumbs items={[{ label: "Universal Search" }]} />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
          Universal Historical Search 2.0
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
          Search Across Eras, Scripts, Aliases &amp; Collections
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[var(--text-ink-muted)]">
          Search alternate historical spellings, scripts, polities, research sources, or structured historical questions such as &ldquo;cities around 300 BCE&rdquo; or &ldquo;ports on western coast&rdquo;.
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
        initialPolity={sp.polity ?? "all"}
        initialSourceId={sp.sourceId ?? "all"}
        initialHasMedia={hasMedia}
        initialTier={verificationTier}
        availablePolities={availablePolities}
        availableSources={availableSources}
        matchingStories={matchingStories.map((s) => ({
          slug: s.slug,
          title: s.title,
          summary: s.standfirst,
          readTimeMinutes: s.readingTimeMinutes,
        }))}
        matchingSources={matchingSources.map((s) => ({
          id: s.id,
          citationFormatted: s.citationFormatted,
          sourceKind: s.sourceKind,
        }))}
      />
    </div>
  );
}
