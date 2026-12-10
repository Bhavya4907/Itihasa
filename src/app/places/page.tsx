import Link from "next/link";
import { getAllEntities } from "@/lib/data/repository";
import { FilteredDirectoryPage } from "@/components/explorers/FilteredDirectoryPage";

export const dynamic = "force-dynamic";

export default async function PlacesPage() {
  const entities = await getAllEntities();
  const filtered = entities.filter((e) => Boolean(e.placeDetails));

  return (
    <FilteredDirectoryPage
      eyebrow="Places &amp; Sites Directory"
      title="Historical Places, Cities & Archaeological Sites"
      description="Directory of cities, forts, temples, monasteries, and excavations linking ancient and modern names, coordinates, architectural notes, and preservation status."
      breadcrumbLabel="Places"
      entities={filtered}
      extraSection={
        <div className="archival-surface flex flex-wrap items-center justify-between gap-4 p-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-forest)]">
              Spatial Exploration
            </p>
            <p className="text-sm text-[var(--text-ink-muted)]">
              Inspect every gazetteer coordinate alongside rivers, trade roads, and territory bounds on the interactive atlas.
            </p>
          </div>
          <Link
            href="/atlas"
            className="bg-[var(--accent-forest)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FAF8F3]"
          >
            Explore on Atlas →
          </Link>
        </div>
      }
    />
  );
}
