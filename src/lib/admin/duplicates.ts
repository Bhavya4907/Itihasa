import { levenshteinDistance } from "@/lib/search";
import type { HistoricalEntity } from "@/types/historical";

export interface DuplicateCandidate {
  entityA: { slug: string; permanentId: string; canonicalName: string; entityType: string };
  entityB: { slug: string; permanentId: string; canonicalName: string; entityType: string };
  similarityScore: number;
  reason: string;
}

export interface CompletenessAuditItem {
  slug: string;
  permanentId: string;
  canonicalName: string;
  entityType: string;
  score: number;
  missingFields: string[];
}

export function detectDuplicateEntities(entities: HistoricalEntity[]): DuplicateCandidate[] {
  const candidates: DuplicateCandidate[] = [];

  for (let i = 0; i < entities.length; i += 1) {
    for (let j = i + 1; j < entities.length; j += 1) {
      const a = entities[i];
      const b = entities[j];
      const normA = a.canonicalName.toLowerCase().trim();
      const normB = b.canonicalName.toLowerCase().trim();

      const maxLen = Math.max(normA.length, normB.length);
      const dist = levenshteinDistance(normA, normB);
      const ratio = maxLen > 0 ? 1 - dist / maxLen : 0;

      const sharedAlias = a.alternateNames.some((na) =>
        b.alternateNames.some(
          (nb) => na.name.toLowerCase().trim() === nb.name.toLowerCase().trim()
        )
      );

      if (ratio >= 0.78 || sharedAlias) {
        candidates.push({
          entityA: {
            slug: a.slug,
            permanentId: a.permanentId,
            canonicalName: a.canonicalName,
            entityType: a.entityType,
          },
          entityB: {
            slug: b.slug,
            permanentId: b.permanentId,
            canonicalName: b.canonicalName,
            entityType: b.entityType,
          },
          similarityScore: Math.round((sharedAlias ? Math.max(ratio, 0.88) : ratio) * 100),
          reason: sharedAlias ? "Shared historical alias" : "Lexical title similarity",
        });
      }
    }
  }

  return candidates.sort((a, b) => b.similarityScore - a.similarityScore);
}

export function auditRecordCompleteness(entities: HistoricalEntity[]): CompletenessAuditItem[] {
  return entities
    .map((entity) => {
      const missingFields: string[] = [];
      if (!entity.nativeName) missingFields.push("Native name / script");
      if (entity.citations.length === 0) missingFields.push("Primary/secondary citations");
      if (entity.claims.length === 0) missingFields.push("Structured historical claims");
      if (entity.uncertaintyNotes.length === 0) missingFields.push("Epistemic uncertainty register");
      if (entity.media.length === 0) missingFields.push("Licensed visual plate");
      if (entity.overview.length < 2) missingFields.push("Expanded overview");

      const maxChecklist = 6;
      const computedScore = Math.round(((maxChecklist - missingFields.length) / maxChecklist) * 100);

      return {
        slug: entity.slug,
        permanentId: entity.permanentId,
        canonicalName: entity.canonicalName,
        entityType: entity.entityType,
        score: computedScore,
        missingFields,
      };
    })
    .sort((a, b) => a.score - b.score);
}
