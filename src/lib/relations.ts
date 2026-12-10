import type { HistoricalEntity, RelationshipEdge } from "@/types/historical";

export interface RelatedEntityRecommendation {
  entity: HistoricalEntity;
  relationshipLabel: string;
  rationale: string;
  isDirectEdge: boolean;
  dateLabel?: string;
  href: string;
}

export function getCanonicalEntityHref(entity: HistoricalEntity): string {
  if (entity.documentDetails) return `/archive/${entity.slug}`;
  if (entity.objectDetails) return `/museum/${entity.slug}`;
  return `/encyclopedia/${entity.slug}`;
}

export function getRelatedEntities(
  target: HistoricalEntity,
  allEntities: HistoricalEntity[],
  relationships: RelationshipEdge[],
  limit = 6
): RelatedEntityRecommendation[] {
  const bySlug = new Map(allEntities.map((e) => [e.slug, e]));
  const seen = new Set<string>([target.slug]);
  const directResults: RelatedEntityRecommendation[] = [];

  for (const edge of relationships) {
    const isSource = edge.sourceSlug === target.slug;
    const isTarget = edge.targetSlug === target.slug;
    if (!isSource && !isTarget) continue;

    const otherSlug = isSource ? edge.targetSlug : edge.sourceSlug;
    if (seen.has(otherSlug)) continue;
    const other = bySlug.get(otherSlug);
    if (!other) continue;

    seen.add(otherSlug);
    directResults.push({
      entity: other,
      relationshipLabel: edge.relationshipType.replaceAll("_", " "),
      rationale: edge.notes || `Cited historical connection (${edge.relationshipType.replaceAll("_", " ")})`,
      isDirectEdge: true,
      dateLabel: edge.dateLabel,
      href: getCanonicalEntityHref(other),
    });
  }

  // Prefer core encyclopedic/document/place diversity ahead of repeating similar object folios when capped
  const directPrioritized = directResults.sort((a, b) => {
    const score = (e: HistoricalEntity) => (e.documentDetails ? 3 : e.placeDetails ? 2 : e.entityType !== "object" ? 2 : 1);
    return score(b.entity) - score(a.entity);
  });

  if (directPrioritized.length >= limit) {
    return directPrioritized.slice(0, limit);
  }

  // Fill remaining slots with evidence-based contextual matches (shared metadata references, era, region, topic)
  const embeddedRefs = new Set<string>(
    [
      target.objectDetails?.originPlaceSlug,
      target.objectDetails?.discoveryPlaceSlug,
      target.documentDetails?.findspotPlaceSlug,
      target.personDetails?.dynastySlug,
      target.personDetails?.predecessorSlug,
      target.personDetails?.successorSlug,
    ].filter((s): s is string => Boolean(s))
  );

  const scored = allEntities
    .filter((candidate) => !seen.has(candidate.slug))
    .map((candidate) => {
      let score = 0;
      const reasons: string[] = [];

      if (embeddedRefs.has(candidate.slug)) {
        score += 10;
        reasons.push("Linked contextual record");
      }
      if (candidate.eraKey === target.eraKey) {
        score += 3;
        reasons.push("Same historical era");
      }
      const sharedRegions = candidate.regions.filter((r) => target.regions.includes(r));
      if (sharedRegions.length > 0) {
        score += sharedRegions.length * 2;
        reasons.push("Overlapping region");
      }
      const sharedTopics = candidate.topics.filter((t) => target.topics.includes(t));
      if (sharedTopics.length > 0) {
        score += sharedTopics.length * 2;
        reasons.push(sharedTopics[0]);
      }
      if (candidate.media.length > 0) {
        score += 0.5;
      }

      return { candidate, score, rationale: reasons.join(" · ") };
    })
    .filter((entry) => entry.score >= 5)
    .sort((a, b) => b.score - a.score);

  const combined = [...directPrioritized];
  for (const item of scored) {
    if (combined.length >= limit) break;
    combined.push({
      entity: item.candidate,
      relationshipLabel: "Related context",
      rationale: item.rationale || "Shared period and thematic scope",
      isDirectEdge: false,
      href: getCanonicalEntityHref(item.candidate),
    });
  }

  return combined.slice(0, limit);
}
