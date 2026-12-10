import type { HistoricalEntity, SourceRecord } from "@/types/historical";

function mapEntityToSchemaOrgAndCidoc(entity: HistoricalEntity): {
  schemaType: string;
  cidocClass: string;
} {
  switch (entity.entityType) {
    case "person":
      return { schemaType: "Person", cidocClass: "crm:E21_Person" };
    case "place":
    case "settlement":
    case "archaeological_site":
      return { schemaType: "Place", cidocClass: "crm:E53_Place" };
    case "event":
    case "battle_treaty":
      return { schemaType: "Event", cidocClass: "crm:E5_Event" };
    case "object":
      return { schemaType: "VisualArtwork", cidocClass: "crm:E22_Human-Made_Object" };
    case "document":
    case "inscription":
    case "manuscript":
    case "literary_work":
      return { schemaType: "CreativeWork", cidocClass: "crm:E31_Document" };
    default:
      return { schemaType: "DefinedTerm", cidocClass: "crm:E74_Group" };
  }
}

export function toEntityJsonLd(entity: HistoricalEntity, baseUrl: string) {
  const { schemaType, cidocClass } = mapEntityToSchemaOrgAndCidoc(entity);
  return {
    "@context": {
      "@vocab": "https://schema.org/",
      crm: "http://www.cidoc-crm.org/cidoc-crm/",
      dc: "http://purl.org/dc/elements/1.1/",
    },
    "@id": `${baseUrl}/id/${entity.permanentId}`,
    "@type": [schemaType, cidocClass],
    identifier: entity.permanentId,
    url: `${baseUrl}/encyclopedia/${entity.slug}`,
    name: entity.canonicalName,
    alternateName: entity.alternateNames.map((n) => n.name),
    description: entity.summary,
    temporalCoverage: entity.date.displayLabel,
    "dc:identifier": entity.permanentId,
    "dc:date": entity.date.displayLabel,
    ...(entity.placeDetails
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: entity.placeDetails.latitude,
            longitude: entity.placeDetails.longitude,
          },
        }
      : {}),
  };
}

export function toDublinCoreMetadata(entity: HistoricalEntity, sources: SourceRecord[]) {
  const matchedSources = entity.citations
    .map((c) => sources.find((s) => s.id === c.sourceId)?.citationFormatted)
    .filter(Boolean);

  return {
    "dc:title": entity.canonicalName,
    "dc:identifier": entity.permanentId,
    "dc:type": entity.entityType,
    "dc:coverage": entity.regions.join("; "),
    "dc:date": entity.date.displayLabel,
    "dc:description": entity.summary,
    "dc:source": matchedSources,
    "dc:rights": entity.media[0]?.license ?? "Rights unspecified",
  };
}

export function toIiifPresentationManifest(entity: HistoricalEntity, baseUrl: string) {
  const primaryMedia = entity.media[0];
  const canvasId = `${baseUrl}/api/iiif/${entity.slug}/canvas/p1`;
  if (!primaryMedia) throw new Error("No image is catalogued for this record");
  const imageUrl = new URL(primaryMedia.assetUrl, baseUrl).href;

  return {
    "@context": "http://iiif.io/api/presentation/3/context.json",
    id: `${baseUrl}/api/iiif/${entity.slug}/manifest.json`,
    type: "Manifest",
    label: { en: [entity.canonicalName] },
    summary: { en: [entity.summary] },
    requiredStatement: {
      label: { en: ["Attribution & Provenance"] },
      value: {
        en: [
          primaryMedia?.attributionText ??
            entity.objectDetails?.currentRepository ??
            "ITIHASA Digital Archive",
        ],
      },
    },
    rights: primaryMedia.license.startsWith("CC0") ? "https://creativecommons.org/publicdomain/zero/1.0/" : primaryMedia.license.startsWith("CC BY-SA 4.0") ? "https://creativecommons.org/licenses/by-sa/4.0/" : undefined,
    metadata: [
      { label: { en: ["Permanent ID"] }, value: { en: [entity.permanentId] } },
      { label: { en: ["Chronology"] }, value: { en: [entity.date.displayLabel] } },
      ...(entity.objectDetails
        ? [
            {
              label: { en: ["Repository"] },
              value: { en: [entity.objectDetails.currentRepository] },
            },
            {
              label: { en: ["Accession Number"] },
              value: { en: [entity.objectDetails.accessionNumber ?? "Unassigned"] },
            },
          ]
        : []),
    ],
    items: [
      {
        id: canvasId,
        type: "Canvas",
        label: { en: [primaryMedia?.title ?? entity.canonicalName] },
        width: primaryMedia?.width ?? 1400,
        height: primaryMedia?.height ?? 1000,
        items: [
          {
            id: `${canvasId}/page`,
            type: "AnnotationPage",
            items: [
              {
                id: `${canvasId}/annotation`,
                type: "Annotation",
                motivation: "painting",
                body: {
                  id: imageUrl,
                  type: "Image",
                  format: imageUrl.endsWith(".svg") ? "image/svg+xml" : imageUrl.endsWith(".webp") ? "image/webp" : "image/jpeg",
                  width: primaryMedia?.width ?? 1400,
                  height: primaryMedia?.height ?? 1000,
                },
                target: canvasId,
              },
            ],
          },
        ],
      },
    ],
  };
}

function escapeXml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function toTeiXmlDocument(entity: HistoricalEntity): string {
  const doc = entity.documentDetails;
  const original = escapeXml(doc?.originalText ?? entity.summary);
  const transliteration = escapeXml(doc?.transliteration ?? "");
  const translation = escapeXml(doc?.translation ?? entity.overview.join("\n\n"));
  const repository = escapeXml(doc?.repositoryName ?? "ITIHASA Repository");
  const script = escapeXml(doc?.scriptName ?? entity.nativeScript ?? "Latin");
  const language = escapeXml(doc?.languageName ?? "Multiple");

  return `<?xml version="1.0" encoding="UTF-8"?>
<TEI xmlns="http://www.tei-c.org/ns/1.0">
  <teiHeader>
    <fileDesc>
      <titleStmt>
        <title>${escapeXml(entity.canonicalName)}</title>
        <idno type="ITIHASA">${escapeXml(entity.permanentId)}</idno>
      </titleStmt>
      <publicationStmt>
        <publisher>ITIHASA — Digital Encyclopedia of Indian Civilization</publisher>
        <availability>
          <licence>${escapeXml(doc?.license ?? "Public Domain / CC BY-SA 4.0")}</licence>
        </availability>
      </publicationStmt>
      <sourceDesc>
        <msDesc>
          <msIdentifier>
            <repository>${repository}</repository>
            <idno>${escapeXml(doc?.collectionRef ?? entity.permanentId)}</idno>
          </msIdentifier>
          <physDesc>
            <scriptDesc><p>Script: ${script}; Language: ${language}</p></scriptDesc>
          </physDesc>
        </msDesc>
      </sourceDesc>
    </fileDesc>
  </teiHeader>
  <text>
    <body>
      <div type="edition" xml:lang="und">
        <p>${original}</p>
      </div>
      <div type="transliteration">
        <p>${transliteration}</p>
      </div>
      <div type="translation" xml:lang="en">
        <p>${translation}</p>
      </div>
    </body>
  </text>
</TEI>`;
}
