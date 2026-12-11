"use client";

import Image from "next/image";
import Link from "next/link";
import { CertaintyBadge, VerificationBadge } from "@/components/ui/CertaintyBadge";
import { getCanonicalEntityHref, getRelatedEntities } from "@/lib/relations";
import { findNearbyPlaces, isCityExplorerEligible } from "@/lib/geo/distance";
import type {
  GeographicRouteFeature,
  HistoricalEntity,
  RelationshipEdge,
  SourceRecord,
  TerritoryFeature,
} from "@/types/historical";

interface AtlasInspectorCardProps {
  selectedEntity?: HistoricalEntity | null;
  selectedTerritory?: TerritoryFeature | null;
  selectedRoute?: GeographicRouteFeature | null;
  allEntities: HistoricalEntity[];
  places: HistoricalEntity[];
  relationships: RelationshipEdge[];
  sources: SourceRecord[];
  onSelectPlaceSlug: (slug: string) => void;
}

export function AtlasInspectorCard({
  selectedEntity,
  selectedTerritory,
  selectedRoute,
  allEntities,
  places,
  relationships,
  sources,
  onSelectPlaceSlug,
}: AtlasInspectorCardProps) {
  const sourceMap = new Map(sources.map((s) => [s.id, s]));

  if (!selectedEntity && !selectedTerritory && !selectedRoute) {
    return (
      <div className="archival-surface p-5 text-sm text-[var(--text-ink-muted)]">
        Click any mapped site, settlement, inscription, territory polygon, or trade corridor to inspect its primary sources, coordinates, boundary methodology, and connected records.
      </div>
    );
  }

  if (selectedTerritory) {
    const src = sourceMap.get(selectedTerritory.sourceId);
    const polityEntity = allEntities.find((e) => e.slug === selectedTerritory.politySlug);
    const boundaryLabel = (selectedTerritory.boundaryKind ?? "approximate_territory").replaceAll("_", " ");

    return (
      <div className="archival-surface p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
            Political Sphere · {boundaryLabel}
          </span>
          <CertaintyBadge certainty={selectedTerritory.certainty} />
        </div>

        <div>
          <h3 className="font-editorial text-2xl font-semibold text-[var(--text-ink)]">
            {selectedTerritory.name}
          </h3>
          <p className="mt-1 text-xs text-[var(--text-ink-muted)]">
            Chronological Window: {selectedTerritory.startYear < 0 ? `${Math.abs(selectedTerritory.startYear)} BCE` : `${selectedTerritory.startYear} CE`} – {selectedTerritory.endYear < 0 ? `${Math.abs(selectedTerritory.endYear)} BCE` : `${selectedTerritory.endYear} CE`}
          </p>
        </div>

        <p className="text-sm leading-relaxed text-[var(--text-ink)]">{selectedTerritory.note}</p>

        {selectedTerritory.reconstructionMethodology ? (
          <div className="border-t border-[var(--border-hairline)] pt-3 text-xs space-y-1">
            <p className="font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
              Reconstruction Methodology
            </p>
            <p className="leading-relaxed text-[var(--text-ink)]">
              {selectedTerritory.reconstructionMethodology}
            </p>
          </div>
        ) : null}

        {selectedTerritory.supportingEvidence ? (
          <div className="border-t border-[var(--border-hairline)] pt-3 text-xs space-y-1">
            <p className="font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
              Supporting Historical Evidence
            </p>
            <p className="leading-relaxed text-[var(--text-ink)]">
              {selectedTerritory.supportingEvidence}
            </p>
          </div>
        ) : null}

        {src ? (
          <div className="border-t border-[var(--border-hairline)] pt-3 text-xs text-[var(--text-ink-muted)]">
            <span className="font-semibold uppercase tracking-wider">Cartographic Source:</span>{" "}
            {src.citationFormatted}
          </div>
        ) : null}

        {polityEntity ? (
          <Link
            href={`/encyclopedia/${polityEntity.slug}`}
            className="inline-block bg-[var(--accent-forest)] px-3.5 py-2 text-xs font-medium text-[#FAF8F3] hover:bg-[var(--accent-terracotta)]"
          >
            Explore Full Polity Record →
          </Link>
        ) : null}
      </div>
    );
  }

  if (selectedRoute) {
    return (
      <div className="archival-surface p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
            Geographic &amp; Exchange Feature · {selectedRoute.featureType.replaceAll("_", " ")}
          </span>
          <CertaintyBadge certainty={selectedRoute.certainty} />
        </div>
        <h3 className="font-editorial text-2xl font-semibold">{selectedRoute.name}</h3>
        <p className="text-sm leading-relaxed text-[var(--text-ink)]">{selectedRoute.description}</p>
        <Link
          href="/world"
          className="inline-block border border-[var(--border-strong)] bg-[var(--bg-parchment)] px-3 py-1.5 text-xs font-medium hover:border-[var(--accent-terracotta)]"
        >
          Explore Trade &amp; Global Connections →
        </Link>
      </div>
    );
  }

  if (!selectedEntity) return null;

  const photo = selectedEntity.media.find((m) => !m.isDiagrammaticPlate) ?? selectedEntity.media[0];
  const related = getRelatedEntities(selectedEntity, allEntities, relationships, 4);
  const placeRef = selectedEntity.placeDetails
    ? selectedEntity
    : selectedEntity.documentDetails?.findspotPlaceSlug
      ? places.find((p) => p.slug === selectedEntity.documentDetails!.findspotPlaceSlug)
      : undefined;

  const nearby = placeRef?.placeDetails
    ? findNearbyPlaces(
        placeRef.placeDetails.latitude,
        placeRef.placeDetails.longitude,
        places,
        placeRef.slug,
        650,
        4
      )
    : [];

  const cityEligible = isCityExplorerEligible(selectedEntity);
  const primaryHref = getCanonicalEntityHref(selectedEntity);

  return (
    <div className="archival-surface p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
          {selectedEntity.placeDetails
            ? selectedEntity.placeDetails.placeType.replaceAll("_", " ")
            : selectedEntity.entityType.replaceAll("_", " ")}
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          <VerificationBadge
            status={selectedEntity.verificationStatus}
            hasSourceCheck={Boolean(selectedEntity.sourceCheck)}
            hasIndependentReview={Boolean(selectedEntity.independentReview)}
          />
          <CertaintyBadge certainty={selectedEntity.date.certainty} />
        </div>
      </div>

      <div>
        <h3 className="font-editorial text-2xl font-semibold text-[var(--text-ink)]">
          {selectedEntity.canonicalName}
        </h3>
        {selectedEntity.nativeName ? (
          <p className="text-xs text-[var(--text-ink-muted)]">
            {selectedEntity.nativeName} · {selectedEntity.date.displayLabel}
          </p>
        ) : (
          <p className="text-xs text-[var(--text-ink-muted)]">{selectedEntity.date.displayLabel}</p>
        )}
      </div>

      {photo ? (
        <div className="relative h-40 w-full overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-parchment)]">
          <Image
            src={photo.assetUrl}
            alt={photo.altText}
            fill
            sizes="420px"
            className="object-cover"
          />
        </div>
      ) : null}

      {selectedEntity.placeDetails?.historicalNames.length ? (
        <div className="text-xs">
          <span className="font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
            Historical Names:{" "}
          </span>
          <span className="text-[var(--text-ink)]">
            {selectedEntity.placeDetails.historicalNames.join(" · ")}
          </span>
        </div>
      ) : null}

      <p className="text-sm leading-relaxed text-[var(--text-ink)]">{selectedEntity.summary}</p>

      {selectedEntity.placeDetails ? (
        <div className="border-t border-[var(--border-hairline)] pt-2 text-[11px] text-[var(--text-ink-muted)] space-y-1">
          <p>
            Coordinates: {selectedEntity.placeDetails.latitude.toFixed(2)}°N,{" "}
            {selectedEntity.placeDetails.longitude.toFixed(2)}°E
          </p>
          {selectedEntity.placeDetails.coordinateSource ? (
            <p>
              Coordinate source:{" "}
              <a
                href={selectedEntity.placeDetails.coordinateSource.url}
                target="_blank"
                rel="noreferrer"
                className="underline hover:text-[var(--accent-terracotta)]"
              >
                {selectedEntity.placeDetails.coordinateSource.title}
              </a>
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="flex flex-wrap gap-2">
        <Link
          href={primaryHref}
          className="bg-[var(--accent-forest)] px-3.5 py-2 text-xs font-medium text-[#FAF8F3] hover:bg-[var(--accent-terracotta)]"
        >
          Open Full Record →
        </Link>
        {cityEligible ? (
          <Link
            href={`/cities/${selectedEntity.slug}`}
            className="border border-[var(--accent-terracotta)] bg-[var(--bg-parchment)] px-3.5 py-2 text-xs font-medium text-[var(--accent-terracotta)] hover:bg-[var(--accent-terracotta)] hover:text-[#FAF8F3]"
          >
            Open City Explorer →
          </Link>
        ) : null}
      </div>

      {related.length > 0 ? (
        <div className="border-t border-[var(--border-hairline)] pt-3 space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
            Related Entities ({related.length})
          </p>
          <ul className="space-y-1.5 text-xs">
            {related.map((rel) => (
              <li key={rel.entity.slug} className="flex items-center justify-between gap-2">
                <Link
                  href={rel.href}
                  className="font-medium text-[var(--text-ink)] hover:text-[var(--accent-terracotta)] hover:underline truncate"
                >
                  {rel.entity.canonicalName}
                </Link>
                <span className="shrink-0 text-[10px] uppercase tracking-wider text-[var(--text-ink-muted)]">
                  {rel.relationshipLabel}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {nearby.length > 0 ? (
        <div className="border-t border-[var(--border-hairline)] pt-3 space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
            Nearby Historical Places
          </p>
          <div className="grid gap-1.5 sm:grid-cols-2">
            {nearby.map(({ entity: near, distanceKm }) => (
              <button
                key={near.slug}
                type="button"
                onClick={() => onSelectPlaceSlug(near.slug)}
                className="flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2.5 py-1.5 text-left text-xs hover:border-[var(--accent-terracotta)]"
              >
                <span className="truncate font-medium">{near.canonicalName}</span>
                <span className="ml-2 shrink-0 text-[10px] text-[var(--text-ink-muted)]">
                  {distanceKm} km
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {selectedEntity.citations.length > 0 ? (
        <div className="border-t border-[var(--border-hairline)] pt-3 space-y-1 text-[11px] text-[var(--text-ink-muted)]">
          <p className="font-semibold uppercase tracking-wider">Citations</p>
          {selectedEntity.citations.slice(0, 2).map((c, idx) => (
            <p key={idx}>
              {sourceMap.get(c.sourceId)?.citationFormatted ?? c.sourceId}
              {c.pageReference ? `, ${c.pageReference}` : ""}
            </p>
          ))}
        </div>
      ) : null}
    </div>
  );
}
