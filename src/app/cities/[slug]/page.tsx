import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllEntities,
  getEntityBySlug,
  getSourcesMap,
  getStaticCatalogData,
} from "@/lib/data/repository";
import { doesRangeOverlap, formatHistoricalYear } from "@/lib/chronology";
import { findNearbyPlaces, isCityExplorerEligible } from "@/lib/geo/distance";
import { getRelatedEntities } from "@/lib/relations";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CertaintyBadge, VerificationBadge } from "@/components/ui/CertaintyBadge";
import { RelatedRecordsSection } from "@/components/ui/RelatedRecordsSection";
import { SourceCitationList } from "@/components/ui/SourceCitationList";
import { RecordCitation } from "@/components/ui/RecordCitation";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const city = await getEntityBySlug(slug);
  if (!city?.placeDetails) return { title: "Historical City Not Found" };
  return {
    title: `${city.canonicalName} · Historical City Explorer`,
    description: city.summary,
    alternates: { canonical: `/cities/${slug}` },
  };
}

export default async function CityExplorerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const city = await getEntityBySlug(slug);
  if (!city || !city.placeDetails || !isCityExplorerEligible(city)) {
    notFound();
  }

  const [allEntities, sourcesMap] = await Promise.all([getAllEntities(), getSourcesMap()]);
  const catalog = getStaticCatalogData();
  const pd = city.placeDetails;

  const cityStart = city.date.startYear ?? -3000;
  const cityEnd = city.date.endYear ?? 2026;

  // Polities/kingdoms overlapping the city's lifespan and regions
  const overlappingPolities = allEntities
    .filter((e) => {
      if (
        e.entityType !== "civilization" &&
        e.entityType !== "empire" &&
        e.entityType !== "kingdom" &&
        e.entityType !== "polity" &&
        e.entityType !== "dynasty"
      ) {
        return false;
      }
      const sharedRegion = e.regions.some((r) => city.regions.includes(r));
      return (
        sharedRegion &&
        doesRangeOverlap(e.date.startYear, e.date.endYear, cityStart, cityEnd)
      );
    })
    .sort((a, b) => (a.date.startYear ?? -3000) - (b.date.startYear ?? -3000));

  // Artifacts / manuscripts / inscriptions originating or discovered here
  const linkedArtifactsAndSources = allEntities.filter(
    (e) =>
      e.slug !== city.slug &&
      (e.objectDetails?.originPlaceSlug === city.slug ||
        e.objectDetails?.discoveryPlaceSlug === city.slug ||
        e.documentDetails?.findspotPlaceSlug === city.slug)
  );

  // Nearby monuments, monasteries, forts, or neighboring settlements within 250 km
  const nearbySites = findNearbyPlaces(
    pd.latitude,
    pd.longitude,
    allEntities,
    city.slug,
    280,
    8
  );

  const relatedRecommendations = getRelatedEntities(
    city,
    allEntities,
    catalog.relationships,
    6
  );

  const cityPeople = relatedRecommendations
    .filter((r) => r.entity.entityType === "person")
    .map((r) => r.entity);

  const cityEvents = relatedRecommendations
    .filter((r) => r.entity.entityType === "event" || r.entity.entityType === "battle_treaty")
    .map((r) => r.entity);

  const atlasFocusYear =
    city.date.startYear !== null && city.date.startYear !== 0
      ? Math.max(-2500, Math.min(1947, city.date.startYear))
      : -256;

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      <Breadcrumbs
        items={[
          { label: "Cities & Settlements", href: "/cities" },
          { label: city.canonicalName },
        ]}
      />

      <header className="border-b border-[var(--border-strong)] pb-6 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest">
            <span className="font-semibold text-[var(--accent-terracotta)]">
              City Stratigraphy · {pd.placeType.replaceAll("_", " ")}
            </span>
            <span className="font-mono text-[var(--text-ink-muted)]">{city.permanentId}</span>
            <VerificationBadge
              status={city.verificationStatus}
              hasSourceCheck={Boolean(city.sourceCheck)}
              hasIndependentReview={Boolean(city.independentReview)}
            />
            <CertaintyBadge certainty={city.date.certainty} />
          </div>
          <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
            {city.canonicalName}
          </h1>
          <p className="mt-2 text-sm text-[var(--text-ink-muted)]">
            {city.nativeName ? `${city.nativeName} · ` : ""}
            {pd.modernAdminArea}, {pd.modernCountry} ·{" "}
            {pd.latitude.toFixed(3)}°N, {pd.longitude.toFixed(3)}°E · {city.date.displayLabel}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href={`/atlas?year=${atlasFocusYear}&place=${city.slug}`}
            className="bg-[var(--accent-forest)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FAF8F3] hover:bg-[var(--accent-terracotta)]"
          >
            Locate on Interactive Atlas →
          </Link>
          <Link
            href={`/encyclopedia/${city.slug}`}
            className="border border-[var(--border-strong)] bg-[var(--bg-ivory)] px-4 py-2 text-xs font-medium uppercase tracking-wider hover:border-[var(--accent-terracotta)]"
          >
            Encyclopedia Article
          </Link>
        </div>
      </header>

      {/* Top Grid: Narrative + Archival Plates + Historical Toponyms */}
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <section className="archival-surface p-6 space-y-4">
            <h2 className="font-editorial text-2xl font-semibold">
              Founding Traditions &amp; Historical Overview
            </h2>
            <p className="text-base leading-relaxed font-medium text-[var(--text-ink)]">
              {city.summary}
            </p>
            {city.overview.map((para, i) => (
              <p key={i} className="text-sm leading-relaxed text-[var(--text-ink)]">
                {para}
              </p>
            ))}
            {city.historicalBackground.map((para, i) => (
              <p key={i} className="text-sm leading-relaxed text-[var(--text-ink-muted)]">
                {para}
              </p>
            ))}
          </section>

          {city.media.length > 0 ? (
            <section className="space-y-3">
              <h2 className="font-editorial text-2xl font-semibold">
                Photographic &amp; Documentary Plates
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {city.media.map((m) => (
                  <figure key={m.id} className="archival-surface overflow-hidden">
                    <div className="relative h-56 w-full bg-[var(--bg-parchment)]">
                      <Image
                        src={m.assetUrl}
                        alt={m.altText}
                        fill
                        sizes="(max-width: 768px) 100vw, 480px"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="p-3 text-xs text-[var(--text-ink-muted)] space-y-1">
                      <p className="font-medium text-[var(--text-ink)]">{m.title}</p>
                      <p>
                        {m.attributionText} · License: {m.license}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          ) : null}

          {/* Chronological Urban Strata */}
          <section className="archival-surface p-6 space-y-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                Chronological Strata · Overlapping Regional Polities
              </p>
              <h2 className="mt-1 font-editorial text-2xl font-semibold">
                How the City &amp; Its Region Evolved Across Centuries
              </h2>
            </div>

            {overlappingPolities.length > 0 ? (
              <ol className="space-y-3 border-l-2 border-[var(--accent-sandstone)] pl-4">
                {overlappingPolities.map((polity) => (
                  <li key={polity.slug} className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono font-semibold text-[var(--accent-terracotta)]">
                        {polity.date.displayLabel}
                      </span>
                      <span className="uppercase tracking-wider text-[var(--text-ink-muted)]">
                        {polity.entityType.replaceAll("_", " ")}
                      </span>
                      <CertaintyBadge certainty={polity.date.certainty} />
                    </div>
                    <h3 className="font-editorial text-lg font-semibold">
                      <Link
                        href={`/encyclopedia/${polity.slug}`}
                        className="hover:text-[var(--accent-terracotta)] hover:underline"
                      >
                        {polity.canonicalName}
                      </Link>
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--text-ink-muted)]">
                      {polity.summary}
                    </p>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-xs text-[var(--text-ink-muted)]">
                Chronological horizon recorded directly as {city.date.displayLabel} (
                {cityStart < 0 ? `${Math.abs(cityStart)} BCE` : formatHistoricalYear(cityStart)} –{" "}
                {formatHistoricalYear(cityEnd)}).
              </p>
            )}
          </section>
        </div>

        {/* Right Gazetteer Infobox & Archaeology Sidebar */}
        <aside className="space-y-5 lg:col-span-4">
          <div className="archival-surface p-5 space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
              Urban Gazetteer &amp; Toponymy
            </p>
            <dl className="space-y-2.5 text-xs">
              <div>
                <dt className="font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
                  Documented Historical Names
                </dt>
                <dd className="mt-0.5 text-sm font-medium">
                  {pd.historicalNames.length > 0
                    ? pd.historicalNames.join(" · ")
                    : city.canonicalName}
                </dd>
              </div>
              {city.alternateNames.length > 0 ? (
                <div>
                  <dt className="font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
                    Attested Variant Forms
                  </dt>
                  <dd className="mt-0.5">
                    {city.alternateNames.map((n) => `${n.name} (${n.nameType})`).join(" · ")}
                  </dd>
                </div>
              ) : null}
              {pd.archaeologicalFindings ? (
                <div>
                  <dt className="font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
                    Archaeological Stratigraphy
                  </dt>
                  <dd className="mt-0.5 leading-relaxed">{pd.archaeologicalFindings}</dd>
                </div>
              ) : null}
              {pd.conservationStatus ? (
                <div>
                  <dt className="font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
                    Conservation Status
                  </dt>
                  <dd className="mt-0.5 leading-relaxed">{pd.conservationStatus}</dd>
                </div>
              ) : null}
              {pd.coordinateSource ? (
                <div>
                  <dt className="font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
                    Coordinate Authority
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={pd.coordinateSource.url}
                      target="_blank"
                      rel="noreferrer"
                      className="underline hover:text-[var(--accent-terracotta)]"
                    >
                      {pd.coordinateSource.title}
                    </a>
                  </dd>
                </div>
              ) : null}
              {Object.entries(city.infobox).map(([k, v]) => (
                <div key={k}>
                  <dt className="font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
                    {k}
                  </dt>
                  <dd className="mt-0.5">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {nearbySites.length > 0 ? (
            <div className="archival-surface p-5 space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-ink-muted)]">
                Nearby Monuments, Sanctuaries &amp; Sites
              </p>
              <ul className="space-y-2 text-xs">
                {nearbySites.map(({ entity: site, distanceKm }) => (
                  <li
                    key={site.slug}
                    className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-1.5 last:border-none"
                  >
                    <Link
                      href={
                        isCityExplorerEligible(site)
                          ? `/cities/${site.slug}`
                          : `/encyclopedia/${site.slug}`
                      }
                      className="font-medium hover:text-[var(--accent-terracotta)] hover:underline"
                    >
                      {site.canonicalName}
                    </Link>
                    <span className="shrink-0 text-[var(--text-ink-muted)]">
                      {distanceKm} km · {site.placeDetails!.placeType.replaceAll("_", " ")}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {cityPeople.length > 0 || cityEvents.length > 0 ? (
            <div className="archival-surface p-5 space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-ink-muted)]">
                Associated Figures &amp; Historical Events
              </p>
              <ul className="space-y-1.5 text-xs">
                {[...cityPeople, ...cityEvents].map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/encyclopedia/${item.slug}`}
                      className="font-medium hover:text-[var(--accent-terracotta)] hover:underline"
                    >
                      {item.canonicalName}
                    </Link>{" "}
                    <span className="text-[var(--text-ink-muted)]">({item.date.displayLabel})</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>
      </div>

      {linkedArtifactsAndSources.length > 0 ? (
        <section className="archival-surface p-6 space-y-4">
          <h2 className="font-editorial text-2xl font-semibold">
            Trade Goods, Artifacts &amp; Primary Sources Discovered Here (
            {linkedArtifactsAndSources.length})
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {linkedArtifactsAndSources.map((item) => (
              <Link
                key={item.slug}
                href={item.objectDetails ? `/museum/${item.slug}` : `/archive/${item.slug}`}
                className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-4 hover:border-[var(--accent-terracotta)]"
              >
                <p className="text-[11px] uppercase tracking-wider text-[var(--accent-terracotta)]">
                  {item.entityType.replaceAll("_", " ")} · {item.date.displayLabel}
                </p>
                <p className="mt-1 font-editorial text-lg font-semibold">{item.canonicalName}</p>
                <p className="mt-1 text-xs text-[var(--text-ink-muted)] line-clamp-2">
                  {item.summary}
                </p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <RelatedRecordsSection
        recommendations={relatedRecommendations}
        currentSlug={city.slug}
        heading="Connected Polities, Trade Networks & Collections"
      />

      <section id="references" className="archival-surface p-6 space-y-4">
        <h2 className="font-editorial text-2xl font-semibold">
          Citations, Uncertainty &amp; Permanent Reference
        </h2>
        {city.uncertaintyNotes.length > 0 ? (
          <ul className="list-disc pl-5 text-xs text-[var(--text-ink-muted)] space-y-1">
            {city.uncertaintyNotes.map((note, idx) => (
              <li key={idx}>{note}</li>
            ))}
          </ul>
        ) : null}
        <SourceCitationList citations={city.citations} sourcesMap={sourcesMap} />
        <RecordCitation title={city.canonicalName} permanentId={city.permanentId} />
      </section>
    </div>
  );
}
