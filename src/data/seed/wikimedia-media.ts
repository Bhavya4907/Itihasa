import wikimediaManifest from "../../../data/intake/wikimedia-manifest.json";
import type { HistoricalEntity, MediaAsset } from "@/types/historical";

interface WikimediaManifestEntry {
  slug: string;
  fileTitle: string;
  assetUrl: string;
  width: number;
  height: number;
  artist: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
  description: string;
  capturedAt: string;
}

const entriesBySlug = wikimediaManifest as Record<string, WikimediaManifestEntry>;

export function attachVerifiedSiteMedia(entities: HistoricalEntity[]): HistoricalEntity[] {
  return entities.map((entity) => {
    const wm = entriesBySlug[entity.slug];
    if (!wm) return entity;

    const alreadyAttached = entity.media.some((m) => m.assetUrl === wm.assetUrl);
    if (alreadyAttached) return entity;

    const photoAsset: MediaAsset = {
      id: `wm-${entity.slug}`,
      title: `${entity.canonicalName} — Documentary Photograph`,
      assetUrl: wm.assetUrl,
      width: wm.width,
      height: wm.height,
      mediaKind: "archival_plate",
      creator: wm.artist,
      captureYear: wm.capturedAt.slice(0, 4),
      rightsHolder: wm.artist,
      license: wm.license,
      attributionText: `${wm.artist} via Wikimedia Commons (${wm.fileTitle}).`,
      sourceUrl: wm.sourceUrl,
      altText: wm.description || `Documentary photograph of ${entity.canonicalName}.`,
      isDiagrammaticPlate: false,
    };

    // Place real licensed photograph ahead of any diagrammatic study plate so primary previews use authentic photography
    return {
      ...entity,
      media: [photoAsset, ...entity.media],
    };
  });
}
