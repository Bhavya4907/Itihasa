import type { HistoricalEntity } from "@/types/historical";

export interface MediaRegistryEntry {
  assetUrl: string;
  title: string;
  sourceInstitution: string;
  creator: string;
  license: string;
  attribution: string;
  caption: string;
  altText: string;
  dimensions?: string;
  retrievalDate?: string;
  isReconstruction: boolean;
  isDiagrammaticPlate: boolean;
  relatedEntities: Array<{
    slug: string;
    permanentId: string;
    canonicalName: string;
    entityType: HistoricalEntity["entityType"];
  }>;
}

export interface MediaRegistrySummary {
  total: number;
  photographsCount: number;
  reconstructionsCount: number;
  sourceInstitutions: Array<{ name: string; count: number }>;
  licenses: Array<{ name: string; count: number }>;
  items: MediaRegistryEntry[];
}

function inferInstitution(attributionText: string, assetUrl: string): string {
  const hay = `${attributionText} ${assetUrl}`.toLowerCase();
  if (hay.includes("cleveland")) return "Cleveland Museum of Art Open Access";
  if (hay.includes("metropolitan") || hay.includes("metmuseum")) return "The Metropolitan Museum of Art";
  if (hay.includes("wikimedia") || hay.includes("commons")) return "Wikimedia Commons";
  if (hay.includes("british museum")) return "British Museum";
  if (hay.includes("archaeological survey") || hay.includes("asi")) return "Archaeological Survey of India";
  if (hay.includes("/plates/")) return "ITIHASA Study Plates (Editorial)";
  return "Institutional Open-Access Archive";
}

export function buildMediaRegistry(
  entities: HistoricalEntity[],
  filter?: {
    sourceInstitution?: string;
    license?: string;
    onlyPhotographs?: boolean;
    q?: string;
  }
): MediaRegistrySummary {
  const byUrl = new Map<string, MediaRegistryEntry>();

  for (const entity of entities) {
    for (const m of entity.media) {
      const existing = byUrl.get(m.assetUrl);
      const ref = {
        slug: entity.slug,
        permanentId: entity.permanentId,
        canonicalName: entity.canonicalName,
        entityType: entity.entityType,
      };
      if (existing) {
        if (!existing.relatedEntities.some((r) => r.slug === entity.slug)) {
          existing.relatedEntities.push(ref);
        }
      } else {
        byUrl.set(m.assetUrl, {
          assetUrl: m.assetUrl,
          title: m.title,
          sourceInstitution: inferInstitution(m.attributionText, m.assetUrl),
          creator: m.creator ?? m.attributionText,
          license: m.license,
          attribution: m.attributionText,
          caption: m.title,
          altText: m.altText,
          dimensions: undefined,
          retrievalDate: m.retrievalDate,
          isReconstruction: Boolean(m.isReconstruction || m.isDiagrammaticPlate),
          isDiagrammaticPlate: Boolean(m.isDiagrammaticPlate),
          relatedEntities: [ref],
        });
      }
    }
  }

  let items = Array.from(byUrl.values());
  if (filter?.onlyPhotographs) {
    items = items.filter((item) => !item.isDiagrammaticPlate && !item.isReconstruction);
  }
  if (filter?.sourceInstitution && filter.sourceInstitution !== "all") {
    items = items.filter((item) => item.sourceInstitution === filter.sourceInstitution);
  }
  if (filter?.license && filter.license !== "all") {
    items = items.filter((item) => item.license === filter.license);
  }
  if (filter?.q?.trim()) {
    const q = filter.q.trim().toLowerCase();
    items = items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.caption.toLowerCase().includes(q) ||
        item.attribution.toLowerCase().includes(q) ||
        item.relatedEntities.some((r) => r.canonicalName.toLowerCase().includes(q))
    );
  }

  const instMap = new Map<string, number>();
  const licMap = new Map<string, number>();
  for (const item of items) {
    instMap.set(item.sourceInstitution, (instMap.get(item.sourceInstitution) ?? 0) + 1);
    licMap.set(item.license, (licMap.get(item.license) ?? 0) + 1);
  }

  return {
    total: items.length,
    photographsCount: items.filter((i) => !i.isReconstruction && !i.isDiagrammaticPlate).length,
    reconstructionsCount: items.filter((i) => i.isReconstruction || i.isDiagrammaticPlate).length,
    sourceInstitutions: Array.from(instMap.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count),
    licenses: Array.from(licMap.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count),
    items,
  };
}
