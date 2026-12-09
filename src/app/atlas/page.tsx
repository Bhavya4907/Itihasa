import { getAllEntities, getStaticCatalogData } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { HistoricalAtlasClient } from "@/components/explorers/HistoricalAtlasClient";

export const dynamic = "force-dynamic";

export default async function AtlasPage({
  searchParams,
}: {
  searchParams: Promise<{ year?: string }>;
}) {
  const sp = await searchParams;
  const parsedYear = sp.year ? Number.parseInt(sp.year, 10) : -256;
  const initialYear = !Number.isNaN(parsedYear) && parsedYear !== 0 ? parsedYear : -256;

  const entities = await getAllEntities();
  const places = entities.filter((e) => Boolean(e.placeDetails));
  const catalog = getStaticCatalogData();

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div>
        <Breadcrumbs items={[{ label: "Historical Atlas" }]} />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
          Historical Cartography · MapLibre GL JS
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
          Interactive Historical Atlas of the Subcontinent
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[var(--text-ink-muted)]">
          Explore shifting spheres of influence, ancient cities, trade highways, river valleys, and oceanic routes across BCE and CE horizons. Dotted and dashed strokes explicitly mark approximate, reconstructed, and disputed extents rather than fabricating crisp modern borders.
        </p>
      </div>

      <HistoricalAtlasClient
        places={places}
        territories={catalog.territories}
        routes={catalog.routes}
        landmassGeoJson={catalog.landmassGeoJson}
        initialYear={initialYear}
      />
    </div>
  );
}
