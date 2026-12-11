import type { Metadata } from "next";
import { getAllEntities, getStaticCatalogData } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { HistoricalAtlasClient } from "@/components/explorers/HistoricalAtlasClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Interactive Historical Atlas",
  description:
    "Explore historical territories, ancient sites, rivers, and land and maritime trade networks across BCE and CE horizons with explicit boundary certainty.",
  alternates: { canonical: "/atlas" },
  openGraph: {
    title: "Interactive Historical Atlas | ITIHASA",
    description:
      "BCE–CE chronological atlas distinguishing established, approximate, reconstructed, and disputed geographical spheres.",
  },
};

export default async function AtlasPage({
  searchParams,
}: {
  searchParams: Promise<{ year?: string; place?: string }>;
}) {
  const sp = await searchParams;
  const parsedYear = sp.year ? Number.parseInt(sp.year, 10) : -256;
  const initialYear = !Number.isNaN(parsedYear) && parsedYear !== 0 ? parsedYear : -256;
  const initialPlaceSlug = sp.place?.trim() || undefined;

  const entities = await getAllEntities();
  const places = entities.filter((e) => Boolean(e.placeDetails));
  const catalog = getStaticCatalogData();

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div>
        <Breadcrumbs items={[{ label: "Historical Atlas" }]} />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
          Historical geography
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
          Interactive Historical Atlas of the Subcontinent
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[var(--text-ink-muted)]">
          Explore shifting spheres of influence, ancient cities, trade highways, river valleys, and sea lanes across BCE and CE dates. Dotted and dashed lines distinguish approximate, reconstructed, and contested territories so uncertain historical boundaries are never shown as rigid modern borders.
        </p>
      </div>

      <details className="archival-surface p-4"><summary className="cursor-pointer font-medium">How to read the map and its sources</summary>
        <p className="my-3">Borders are editorial reconstructions. Rivers and trade routes show general courses. A source beside a place identifies the reference used for its point.</p>
        <ul className="list-disc pl-6">{catalog.territories.map(t => <li key={t.id}><strong>{t.name}</strong> · {catalog.sources.find(s => s.id === t.sourceId)?.citationFormatted ?? "Source pending"}</li>)}</ul>
      </details>
      <HistoricalAtlasClient
        places={places}
        allEntities={entities}
        territories={catalog.territories}
        routes={catalog.routes}
        relationships={catalog.relationships}
        sources={catalog.sources}
        landmassGeoJson={catalog.landmassGeoJson}
        initialYear={initialYear}
        initialPlaceSlug={initialPlaceSlug}
      />
    </div>
  );
}
