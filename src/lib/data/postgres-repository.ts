import { SEED_ENTITIES } from "@/data/seed";
import { createPublicSupabaseClient } from "@/lib/supabase/client";
import type { HistoricalEntity } from "@/types/historical";

interface EntityRow {
  id: string;
  permanent_id: string;
  entity_type: HistoricalEntity["entityType"];
  slug: string;
  canonical_name: string;
  native_name: string | null;
  native_script: string | null;
  summary: string;
  overview_markdown: string | null;
  historical_background_markdown: string | null;
  uncertainty_notes: string | null;
  start_year: number | null;
  end_year: number | null;
  date_precision: HistoricalEntity["date"]["precision"];
  date_certainty: HistoricalEntity["date"]["certainty"];
  display_date: string;
  region_tags: HistoricalEntity["regions"];
  era_tags: string[];
  topic_tags: string[];
  verification_status: HistoricalEntity["verificationStatus"];
  completeness_score: number;
  updated_at: string;
  places?: Array<{
    place_type: NonNullable<HistoricalEntity["placeDetails"]>["placeType"];
    historical_names: string[];
    modern_country: string;
    modern_admin_area: string | null;
    latitude: number | null;
    longitude: number | null;
    conservation_status: string | null;
    archaeological_findings: string | null;
  }>;
  objects?: Array<{
    object_type: NonNullable<HistoricalEntity["objectDetails"]>["objectType"];
    materials: string[];
    dimensions: string | null;
    current_repository: string;
    accession_number: string | null;
    iiif_manifest_url: string | null;
    provenance_notes: string | null;
  }>;
  documents?: Array<{
    document_type: NonNullable<HistoricalEntity["documentDetails"]>["documentType"];
    repository_name: string;
    collection_ref: string | null;
    license: string;
    original_text: string | null;
    transliteration: string | null;
    translation: string | null;
    historical_commentary: string | null;
  }>;
}

const seedBySlug = new Map(SEED_ENTITIES.map((e) => [e.slug, e]));

export async function fetchPublishedEntitiesFromPostgres(): Promise<HistoricalEntity[] | null> {
  const client = createPublicSupabaseClient();
  if (!client) return null;

  try {
    const { data, error } = await client
      .from("entities")
      .select(
        `
        id, permanent_id, entity_type, slug, canonical_name, native_name, native_script,
        summary, overview_markdown, historical_background_markdown, uncertainty_notes,
        start_year, end_year, date_precision, date_certainty, display_date,
        region_tags, era_tags, topic_tags, verification_status, completeness_score, updated_at,
        places (place_type, historical_names, modern_country, modern_admin_area, latitude, longitude, conservation_status, archaeological_findings),
        objects (object_type, materials, dimensions, current_repository, accession_number, iiif_manifest_url, provenance_notes),
        documents (document_type, repository_name, collection_ref, license, original_text, transliteration, translation, historical_commentary)
        `
      )
      .eq("verification_status", "published")
      .order("completeness_score", { ascending: false });

    if (error || !data || data.length === 0) {
      return null;
    }

    return (data as unknown as EntityRow[]).map((row) => {
      const seedFallback = seedBySlug.get(row.slug);
      const place = row.places?.[0];
      const obj = row.objects?.[0];
      const doc = row.documents?.[0];

      return {
        permanentId: row.permanent_id,
        slug: row.slug,
        canonicalName: row.canonical_name,
        nativeName: row.native_name ?? seedFallback?.nativeName,
        nativeScript: row.native_script ?? seedFallback?.nativeScript,
        entityType: row.entity_type,
        summary: row.summary,
        overview: row.overview_markdown
          ? row.overview_markdown.split("\n\n").filter(Boolean)
          : seedFallback?.overview ?? [],
        historicalBackground: row.historical_background_markdown
          ? row.historical_background_markdown.split("\n\n").filter(Boolean)
          : seedFallback?.historicalBackground ?? [],
        date: {
          startYear: row.start_year,
          endYear: row.end_year,
          precision: row.date_precision,
          certainty: row.date_certainty,
          displayLabel: row.display_date,
          uncertaintyNote: seedFallback?.date.uncertaintyNote,
        },
        eraKey: row.era_tags[0] || seedFallback?.eraKey || "classical-early-medieval",
        regions: row.region_tags,
        timelineTrack: seedFallback?.timelineTrack ?? "political",
        topics: row.topic_tags,
        alternateNames: seedFallback?.alternateNames ?? [],
        infobox: seedFallback?.infobox ?? {},
        claims: seedFallback?.claims ?? [],
        uncertaintyNotes: row.uncertainty_notes
          ? row.uncertainty_notes.split("\n").filter(Boolean)
          : seedFallback?.uncertaintyNotes ?? [],
        citations: seedFallback?.citations ?? [],
        media: seedFallback?.media ?? [],
        placeDetails: place && place.latitude !== null && place.longitude !== null
          ? {
              placeType: place.place_type,
              historicalNames: place.historical_names ?? [],
              modernCountry: place.modern_country,
              modernAdminArea: place.modern_admin_area ?? seedFallback?.placeDetails?.modernAdminArea ?? "",
              latitude: place.latitude,
              longitude: place.longitude,
              conservationStatus: place.conservation_status ?? undefined,
              archaeologicalFindings: place.archaeological_findings ?? undefined,
              coordinateSource: seedFallback?.placeDetails?.coordinateSource,
            }
          : seedFallback?.placeDetails,
        objectDetails: obj
          ? {
              objectType: obj.object_type,
              materials: obj.materials ?? [],
              dimensions: obj.dimensions ?? undefined,
              currentRepository: obj.current_repository,
              accessionNumber: obj.accession_number ?? undefined,
              iiifManifestPath: obj.iiif_manifest_url ?? seedFallback?.objectDetails?.iiifManifestPath,
              provenanceNotes: obj.provenance_notes ?? "",
            }
          : seedFallback?.objectDetails,
        documentDetails: doc
          ? {
              documentType: doc.document_type,
              repositoryName: doc.repository_name,
              collectionRef: doc.collection_ref ?? undefined,
              license: doc.license,
              scriptName: seedFallback?.documentDetails?.scriptName ?? "Unspecified",
              languageName: seedFallback?.documentDetails?.languageName ?? "Unspecified",
              originalText: doc.original_text ?? "",
              transliteration: doc.transliteration ?? "",
              translation: doc.translation ?? "",
              historicalCommentary: doc.historical_commentary ?? "",
            }
          : seedFallback?.documentDetails,
        verificationStatus: row.verification_status,
        sourceCheck: seedFallback?.sourceCheck,
        independentReview: seedFallback?.independentReview,
        completenessScore: row.completeness_score,
        recentlyUpdatedAt: row.updated_at.slice(0, 10),
        revisions: seedFallback?.revisions ?? [],
      };
    });
  } catch {
    return null;
  }
}

export async function fetchAtlasSnapshotPostgis(targetYear: number) {
  if (targetYear === 0) return null;
  const client = createPublicSupabaseClient();
  if (!client) return null;

  const { data, error } = await client.rpc("atlas_snapshot_geojson", {
    target_year: targetYear,
  });
  if (error) return null;
  return data;
}

export async function fetchNearbyPlacesPostgis(lat: number, lon: number, radiusKm = 250) {
  const client = createPublicSupabaseClient();
  if (!client) return null;

  const { data, error } = await client.rpc("nearby_historical_places", {
    lat,
    lon,
    radius_km: radiusKm,
  });
  if (error) return null;
  return data;
}
