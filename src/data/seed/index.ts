import { CMA_OBJECTS } from "./cma-collection";
import { CMA_GENERATED_OBJECTS } from "./cma-generated";
import { DEPTH_INTELLECTUAL_ENTITIES } from "./entities-depth-intellectual";
import { DEPTH_REGIONAL_ENTITIES } from "./entities-depth-regions";
import { DEPTH_SITES_AND_ERAS_ENTITIES } from "./entities-depth-sites-and-eras";
import { EDITION05_REGIONAL_ENTITIES } from "./entities-edition05-regions";
import { EXPANDED_COVERAGE_ENTITIES } from "./entities-expanded";
import { HERITAGE_PLACES } from "./heritage-places";
import { MET_OBJECTS } from "./met-collection";
import { buildCmaKnowledgeGraphEdges, EXPANDED_RELATIONSHIP_EDGES } from "./relationships-expanded";
import { attachVerifiedSiteMedia } from "./wikimedia-media";
import { ADDITIONAL_PLACES_AND_TOPICS } from "@/data/seed/places-and-topics";
import { CLASSICAL_MEDIEVAL_ENTITIES } from "@/data/seed/entities-classical-medieval";
import { EARLY_ENTITIES } from "@/data/seed/entities-early";
import { EARLY_MODERN_CONTEMPORARY_ENTITIES } from "@/data/seed/entities-early-modern-contemporary";
import {
  COLLECTIONS,
  CULTURE_TOPICS_CATALOG,
  EDITORIAL_ARTICLES,
  EDUCATION_MODULES,
  EXHIBITIONS,
  GLOBAL_COMPARISON_EVENTS,
  INDIA_AND_THE_WORLD_REGIONS,
  KNOWLEDGE_GRAPH_RELATIONSHIPS as BASE_RELATIONSHIPS,
} from "@/data/seed/editorial-and-education";
import {
  GEOGRAPHIC_ROUTES,
  HISTORICAL_TERRITORIES,
  SUBCONTINENT_LANDMASS_GEOJSON,
} from "@/data/seed/geospatial";
import { MUSEUM_AND_ARCHIVE_ENTITIES } from "@/data/seed/museum-and-archive";
import { VERIFIED_SOURCES } from "@/data/seed/sources";
import type { ContributionSubmission, HistoricalEntity, SubcontinentRegion } from "@/types/historical";

export const SEED_ENTITIES: HistoricalEntity[] = attachVerifiedSiteMedia([
  ...EARLY_ENTITIES,
  ...CLASSICAL_MEDIEVAL_ENTITIES,
  ...EARLY_MODERN_CONTEMPORARY_ENTITIES,
  ...MUSEUM_AND_ARCHIVE_ENTITIES,
  ...ADDITIONAL_PLACES_AND_TOPICS,
  ...EXPANDED_COVERAGE_ENTITIES,
  ...DEPTH_INTELLECTUAL_ENTITIES,
  ...DEPTH_REGIONAL_ENTITIES,
  ...DEPTH_SITES_AND_ERAS_ENTITIES,
  ...EDITION05_REGIONAL_ENTITIES,
  ...MET_OBJECTS,
  ...CMA_OBJECTS,
  ...CMA_GENERATED_OBJECTS,
  ...HERITAGE_PLACES,
]);

export const REGION_LABELS: Record<SubcontinentRegion, string> = {
  indus_northwest: "Indus Basin & Northwest",
  gangetic_plain: "Gangetic Plain",
  deccan: "Deccan Plateau",
  southern_peninsula: "Southern Peninsula & Tamilakam",
  eastern_bengal_odisha: "Bengal & Coastal Odisha",
  northeast_india: "Northeast India & Brahmaputra Valley",
  western_gujarat_rajasthan: "Gujarat, Kutch & Rajasthan",
  central_india: "Central India & Vindhyas",
  himalayan_kashmir: "Himalayan & Kashmir Regions",
  maritime_islands: "Islands & Maritime Corridors",
  transregional_afghan_central_asia: "Gandhara, Bactria & Hindu Kush",
  sri_lanka_maldives: "Sri Lanka & Maldives",
};

export const SEED_CONTRIBUTIONS: ContributionSubmission[] = [
  {
    id: "contrib-seed-1",
    contributorName: "Dr. Ananya Rao (Visiting Epigraphist)",
    contributionType: "citation_addition",
    targetEntitySlug: "dholavira",
    title: "Add 2021 UNESCO World Heritage Site ICOMOS dossier page citations",
    summary:
      "Supplements Dholavira hydraulic reservoir conservation notes with specific boundary buffer measurements from the UNESCO ICOMOS evaluation dossier.",
    sourceJustification:
      "ICOMOS Evaluation Report No. 1645 (Dholavira: A Harappan City, 2021), pp. 142–150.",
    proposedStartYear: -3000,
    proposedEndYear: -1500,
    status: "editorial_review",
    createdAt: "2026-12-01T10:15:00Z",
    updatedAt: "2026-12-03T14:20:00Z",
    reviews: [
      {
        reviewer: "Dr. Kabir Deshmukh",
        decision: "advance_to_review",
        comment: "Citation verified against ICOMOS dossier PDF; ready for editorial sign-off.",
        reviewedAt: "2026-12-03T14:20:00Z",
      },
    ],
  },
  {
    id: "contrib-seed-2",
    contributorName: "Farhan Siddiqui",
    contributionType: "new_entity",
    title: "Proposed Entry: Malik Ambar & Ahmadnagar Deccan Urban Hydraulics",
    summary:
      "Biographical and infrastructural entry documenting Malik Ambar's career (1548–1626 CE), Khadki (Aurangabad) canal karez waterworks, and Ethiopian-Deccan military mobility.",
    sourceJustification:
      "Richard M. Eaton, 'Malik Ambar (1548–1626): The Rise and Fall of Military Slavery', in A Social History of the Deccan, 1300–1761 (Cambridge University Press, 2005), pp. 105–128.",
    proposedStartYear: 1548,
    proposedEndYear: 1626,
    status: "source_verification",
    createdAt: "2026-12-05T09:00:00Z",
    updatedAt: "2026-12-05T09:00:00Z",
    reviews: [],
  },
];

export const KNOWLEDGE_GRAPH_RELATIONSHIPS = [
  ...BASE_RELATIONSHIPS,
  ...EXPANDED_RELATIONSHIP_EDGES,
  ...buildCmaKnowledgeGraphEdges(CMA_GENERATED_OBJECTS),
];

export {
  VERIFIED_SOURCES,
  HISTORICAL_TERRITORIES,
  GEOGRAPHIC_ROUTES,
  SUBCONTINENT_LANDMASS_GEOJSON,
  GLOBAL_COMPARISON_EVENTS,
  EDITORIAL_ARTICLES,
  EXHIBITIONS,
  COLLECTIONS,
  EDUCATION_MODULES,
  CULTURE_TOPICS_CATALOG,
  INDIA_AND_THE_WORLD_REGIONS,
};
