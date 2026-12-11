import type { HistoricalEntity, SourceRecord } from "@/types/historical";

function escapeBibtex(value: string): string {
  return value
    .replaceAll("\\", "\\textbackslash{}")
    .replaceAll("{", "\\{")
    .replaceAll("}", "\\}")
    .replaceAll("&", "\\&")
    .replaceAll("%", "\\%");
}

function getCanonicalPath(entity: HistoricalEntity): string {
  if (entity.documentDetails) return `/archive/${entity.slug}`;
  if (entity.objectDetails) return `/museum/${entity.slug}`;
  return `/encyclopedia/${entity.slug}`;
}

export function toBibtexCitation(
  entity: HistoricalEntity,
  sourcesMap: Map<string, SourceRecord>,
  baseUrl: string
): string {
  const key = `itihasa_${entity.slug.replace(/[^a-z0-9]/gi, "_")}`;
  const url = `${baseUrl}${getCanonicalPath(entity)}`;
  const citedTitles = entity.citations
    .map((c) => {
      const src = sourcesMap.get(c.sourceId);
      const label = src?.citationFormatted ?? c.sourceId;
      return c.pageReference ? `${label} (${c.pageReference})` : label;
    })
    .filter(Boolean);

  const lines = [
    `@misc{${key},`,
    `  author       = {{ITIHASA Historical Editorial Desk}},`,
    `  title        = {{${escapeBibtex(entity.canonicalName)}}},`,
    `  year         = {${new Date().getUTCFullYear()}},`,
    `  howpublished = {\\url{${url}}},`,
    `  publisher    = {{ITIHASA — The Digital Encyclopedia of Indian Civilization}},`,
    `  note         = {{Permanent ID: ${entity.permanentId}; Chronology: ${escapeBibtex(entity.date.displayLabel)}; Certainty: ${entity.date.certainty}${citedTitles.length ? `; Primary/Academic Sources: ${escapeBibtex(citedTitles.slice(0, 3).join("; "))}` : ""}}},`,
    `  keywords     = {${escapeBibtex([entity.entityType, ...entity.topics].slice(0, 6).join(", "))}}`,
    `}`,
  ];
  return lines.join("\n");
}

export function toCslJsonCitation(
  entity: HistoricalEntity,
  sourcesMap: Map<string, SourceRecord>,
  baseUrl: string
) {
  const url = `${baseUrl}${getCanonicalPath(entity)}`;
  const cited = entity.citations
    .map((c) => {
      const src = sourcesMap.get(c.sourceId);
      return src?.citationFormatted ?? c.sourceId;
    })
    .filter(Boolean);

  return {
    id: entity.permanentId,
    type: entity.documentDetails ? "manuscript" : "entry-encyclopedia",
    title: entity.canonicalName,
    "container-title": "ITIHASA — The Digital Encyclopedia of Indian Civilization",
    publisher: "ITIHASA Digital Humanities Platform",
    URL: url,
    issued: {
      "date-parts": [[new Date().getUTCFullYear()]],
    },
    "event-date": {
      literal: entity.date.displayLabel,
    },
    language: entity.documentDetails?.languageName ?? "English",
    abstract: entity.summary,
    note: `Permanent ID: ${entity.permanentId}. Chronological certainty: ${entity.date.certainty}. Cited corpus references: ${cited.join("; ") || "Cited inside record"}`,
    keyword: [entity.entityType, ...entity.topics].join(", "),
  };
}

export function toCorpusBibtex(
  entities: HistoricalEntity[],
  sourcesMap: Map<string, SourceRecord>,
  baseUrl: string
): string {
  return entities.map((e) => toBibtexCitation(e, sourcesMap, baseUrl)).join("\n\n");
}

export function toCorpusCslJson(
  entities: HistoricalEntity[],
  sourcesMap: Map<string, SourceRecord>,
  baseUrl: string
) {
  return entities.map((e) => toCslJsonCitation(e, sourcesMap, baseUrl));
}
