export type EntityKind =
  | "civilization"
  | "empire"
  | "kingdom"
  | "polity"
  | "dynasty"
  | "person"
  | "place"
  | "settlement"
  | "archaeological_site"
  | "event"
  | "battle_treaty"
  | "period"
  | "religion"
  | "philosophical_school"
  | "language"
  | "literary_work"
  | "scientific_discovery"
  | "technology"
  | "cultural_tradition"
  | "community"
  | "institution"
  | "object"
  | "document"
  | "inscription"
  | "manuscript"
  | "cultural_topic";

export type DatePrecision =
  | "exact"
  | "year"
  | "decade"
  | "century"
  | "millennium"
  | "circa"
  | "range"
  | "unknown";

export type EpistemicCertainty =
  | "well_established"
  | "approximate"
  | "reconstructed"
  | "disputed"
  | "traditional";

export type VerificationStage =
  | "imported"
  | "unreviewed"
  | "draft"
  | "source_verification"
  | "editorial_review"
  | "editorially_reviewed"
  | "independently_reviewed"
  | "published"
  | "disputed"
  | "needs_correction"
  | "archived";

export type TimelineTrack =
  | "political"
  | "social"
  | "religion_philosophy"
  | "science"
  | "architecture"
  | "literature"
  | "economics_trade"
  | "art_culture"
  | "language"
  | "technology"
  | "environment"
  | "global_context";

export type SubcontinentRegion =
  | "indus_northwest"
  | "gangetic_plain"
  | "deccan"
  | "southern_peninsula"
  | "eastern_bengal_odisha"
  | "northeast_india"
  | "western_gujarat_rajasthan"
  | "central_india"
  | "himalayan_kashmir"
  | "maritime_islands"
  | "transregional_afghan_central_asia"
  | "sri_lanka_maldives";

export interface HistoricalDate {
  /** Negative integer = BCE; positive integer = CE; 0 is strictly prohibited. */
  startYear: number | null;
  endYear: number | null;
  precision: DatePrecision;
  certainty: EpistemicCertainty;
  displayLabel: string;
  uncertaintyNote?: string;
  calendarSystem?: "proleptic_gregorian" | "saka" | "vikram" | "hijri" | "radiocarbon";
}

export interface EntityName {
  name: string;
  transliteration?: string;
  script: string;
  languageCode: string;
  nameType: "primary" | "ancient" | "colonial" | "endonym" | "exonym" | "variant" | "epithet";
  notes?: string;
}

export interface SourceRecord {
  id: string;
  sourceKind: "primary" | "secondary" | "archaeological_report" | "archival_record" | "digital_corpus";
  title: string;
  authors: string[];
  publicationYear?: number;
  publisher?: string;
  repository?: string;
  uri?: string;
  license?: string;
  citationFormatted: string;
}

export interface CitationRef {
  sourceId: string;
  pageReference?: string;
  quoteExcerpt?: string;
  url?: string;
}

export interface HistoricalClaim {
  id: string;
  claimText: string;
  category: "chronology" | "attribution" | "geography" | "interpretation" | "debate" | "provenance";
  certainty: EpistemicCertainty;
  consensusLevel: "consensus" | "majority" | "contested" | "minority" | "traditional";
  counterInterpretation?: string;
  citations: CitationRef[];
}

export interface RelationshipEdge {
  id: string;
  sourceSlug: string;
  targetSlug: string;
  relationshipType:
    | "ruled"
    | "ruled_by"
    | "succeeded_by"
    | "successor_of"
    | "preceded_by"
    | "predecessor_of"
    | "contemporaneous_with"
    | "contemporary_of"
    | "located_in"
    | "capital_of"
    | "part_of"
    | "founded_by"
    | "authored"
    | "written_by"
    | "patronized"
    | "participated_in"
    | "traded_with"
    | "influenced"
    | "influenced_by"
    | "commemorates"
    | "discovered_at"
    | "created_during"
    | "belonged_to"
    | "belongs_to_dynasty"
    | "preserved_in"
    | "documented_by"
    | "mentioned_in"
    | "associated_with"
    | "allied_with"
    | "opposed";
  dateLabel?: string;
  startYear?: number | null;
  endYear?: number | null;
  certainty: EpistemicCertainty;
  citations: CitationRef[];
  notes?: string;
  reviewStatus?: VerificationStage;
}

export interface MediaAsset {
  id: string;
  title: string;
  assetUrl: string;
  thumbnailUrl?: string;
  iiifServiceUrl?: string;
  width: number;
  height: number;
  mediaKind: "archival_plate" | "epigraphic_facsimile" | "cartographic_plate" | "museum_record";
  creator?: string;
  captureYear?: string;
  rightsHolder: string;
  license: string;
  attributionText: string;
  sourceUrl?: string;
  altText: string;
  isDiagrammaticPlate?: boolean;
  isReconstruction?: boolean;
  retrievalDate?: string;
}

export interface PlaceDetails {
  placeType:
    | "city"
    | "settlement"
    | "archaeological_site"
    | "fort"
    | "temple"
    | "mosque"
    | "monastery"
    | "palace"
    | "port"
    | "region"
    | "mountain_pass"
    | "island";
  historicalNames: string[];
  coordinateSource?: { title: string; url: string };
  modernCountry: string;
  modernAdminArea: string;
  latitude: number;
  longitude: number;
  foundingHistory?: string;
  architectureNotes?: string;
  archaeologicalFindings?: string;
  conservationStatus?: string;
  unescoStatus?: string;
}

export interface PersonDetails {
  roles: string[];
  gender?: string;
  dynastySlug?: string;
  birthPlaceSlug?: string;
  deathPlaceSlug?: string;
  predecessorSlug?: string;
  successorSlug?: string;
  majorWorks?: string[];
  contributionsSummary?: string;
}

export interface ObjectDetails {
  objectType:
    | "coin"
    | "sculpture"
    | "painting"
    | "manuscript"
    | "inscription"
    | "pottery"
    | "seal"
    | "jewelry"
    | "textile"
    | "weapon"
    | "religious_object"
    | "architectural_fragment"
    | "historical_map"
    | "photograph"
    | "everyday_object";
  materials: string[];
  dimensions?: string;
  originPlaceSlug?: string;
  discoveryPlaceSlug?: string;
  currentRepository: string;
  accessionNumber?: string;
  iiifManifestPath?: string;
  model3dReady?: boolean;
  provenanceNotes: string;
  isObjectOfTheDay?: boolean;
}

export interface DocumentDetails {
  documentType:
    | "stone_inscription"
    | "copper_plate"
    | "manuscript"
    | "royal_decree"
    | "letter"
    | "government_record"
    | "traveler_account"
    | "newspaper"
    | "treaty"
    | "census"
    | "gazetteer"
    | "archaeological_report"
    | "photograph"
    | "oral_history"
    | "digitized_book";
  repositoryName: string;
  collectionRef?: string;
  license: string;
  scriptName: string;
  languageName: string;
  isRtl?: boolean;
  originalText: string;
  transliteration: string;
  translation: string;
  historicalCommentary: string;
  findspotPlaceSlug?: string;
}

export interface RevisionEntry {
  revisionNumber: number;
  date: string;
  author: string;
  summary: string;
  stage: VerificationStage;
}

export interface HistoricalEntity {
  permanentId: string;
  entityType: EntityKind;
  slug: string;
  canonicalName: string;
  nativeName?: string;
  nativeScript?: string;
  summary: string;
  overview: string[];
  historicalBackground: string[];
  date: HistoricalDate;
  eraKey: string;
  regions: SubcontinentRegion[];
  timelineTrack?: TimelineTrack;
  topics: string[];
  alternateNames: EntityName[];
  infobox: Record<string, string>;
  claims: HistoricalClaim[];
  uncertaintyNotes: string[];
  historiographyNotes?: string[];
  citations: CitationRef[];
  media: MediaAsset[];
  verificationStatus: VerificationStage;
  sourceCheck?: { date: string; scope: string; sourceId: string };
  independentReview?: { reviewer: string; date: string; reportUrl: string };
  completenessScore: number;
  featured?: boolean;
  recentlyDiscovered?: boolean;
  recentlyUpdatedAt: string;
  externalIds?: {
    wikidata?: string;
    pleiades?: string;
    cidocClass?: string;
  };
  provenance?: {
    originalIdentifier: string;
    sourceUrl: string;
    institutionName: string;
    retrievedAt: string;
    license: string;
    attribution: string;
    transformationHistory?: string[];
  };
  placeDetails?: PlaceDetails;
  personDetails?: PersonDetails;
  objectDetails?: ObjectDetails;
  documentDetails?: DocumentDetails;
  revisions: RevisionEntry[];
}

export interface TerritoryFeature {
  id: string;
  politySlug: string;
  name: string;
  startYear: number;
  endYear: number;
  certainty: EpistemicCertainty;
  boundaryKind?:
    | "documented_boundary"
    | "approximate_territory"
    | "disputed_territory"
    | "sphere_of_influence"
    | "tributary_relation"
    | "reconstructed_extent";
  fillColor: string;
  strokeColor: string;
  coordinates: number[][][]; // Polygon rings [lng, lat]
  note: string;
  reconstructionMethodology?: string;
  supportingEvidence?: string;
  sourceId: string;
}

export interface GeographicRouteFeature {
  id: string;
  name: string;
  featureType: "river" | "trade_route" | "maritime_network" | "migration_route" | "mountain_range";
  startYear: number | null;
  endYear: number | null;
  certainty: EpistemicCertainty;
  coordinates: number[][];
  description: string;
}

export interface EditorialSection {
  id: string;
  heading: string;
  body: string[];
  quote?: {
    text: string;
    attribution: string;
    sourceId?: string;
  };
  linkedSlugs?: string[];
  mapFocus?: {
    year: number;
    center: [number, number];
    zoom: number;
    caption: string;
  };
  comparisonPlate?: {
    title: string;
    leftLabel: string;
    leftDetail: string;
    rightLabel: string;
    rightDetail: string;
  };
}

export interface EditorialArticle {
  id: string;
  slug: string;
  articleType: "story" | "essay" | "debate" | "culture_guide" | "world_connection";
  title: string;
  subtitle: string;
  standfirst: string;
  author: string;
  publishedAt: string;
  readingTimeMinutes: number;
  topics: string[];
  regions: SubcontinentRegion[];
  linkedEntitySlugs: string[];
  heroPlate?: MediaAsset;
  sections: EditorialSection[];
  citations: CitationRef[];
  consensusSpectrum?: {
    consensusSummary: string;
    positions: Array<{
      label: string;
      status: "consensus" | "supported_hypothesis" | "contested" | "traditional_narrative";
      summary: string;
      evidenceBase: string;
    }>;
    evidenceGaps: string[];
  };
}

export interface ExhibitionRecord {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  curatorNote: string;
  periodLabel: string;
  objectSlugs: string[];
  chapters: Array<{
    title: string;
    narrative: string;
    objectSlug: string;
    placeSlug?: string;
  }>;
}

export interface CollectionRecord {
  id: string;
  slug: string;
  title: string;
  description: string;
  collectionType: "museum" | "archive" | "educational" | "user_curated";
  curator: string;
  entitySlugs: string[];
  visibility: "public" | "private";
}

export interface EducationModule {
  id: string;
  slug: string;
  title: string;
  level: "Introductory" | "Intermediate" | "Research Seminar";
  estimatedMinutes: number;
  summary: string;
  entitySlugs: string[];
  sourceExercise: {
    documentSlug: string;
    prompt: string;
    guidingQuestions: string[];
    modelCommentary: string;
  };
  quizQuestions: Array<{
    id: string;
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
    sourceSlug?: string;
  }>;
  flashcards: Array<{
    term: string;
    nativeScript?: string;
    definition: string;
    period: string;
  }>;
  readingList: string[];
}

export interface ContributionSubmission {
  id: string;
  contributorName: string;
  contributionType: "new_entity" | "correction" | "citation_addition" | "translation" | "geodata";
  targetEntitySlug?: string;
  title: string;
  summary: string;
  sourceJustification: string;
  proposedStartYear?: number | null;
  proposedEndYear?: number | null;
  status: "draft" | "source_verification" | "editorial_review" | "approved" | "rejected";
  createdAt: string;
  updatedAt: string;
  reviews: Array<{
    reviewer: string;
    decision: "request_changes" | "advance_to_review" | "approve" | "reject";
    comment: string;
    reviewedAt: string;
  }>;
}

export interface BookmarkRecord {
  id: string;
  targetSlug: string;
  targetTitle: string;
  targetType: EntityKind | "article" | "collection";
  folderName: string;
  readingNote?: string;
  createdAt: string;
}

export interface GlobalComparisonEvent {
  id: string;
  title: string;
  region: string;
  yearStart: number;
  yearEnd: number | null;
  displayDate: string;
  summary: string;
  subcontinentLink: string;
}

export type DiscussionCategory =
  | "evidence_check"
  | "chronology"
  | "historiography"
  | "translation"
  | "identification"
  | "general_seminar";

export type DiscussionStatus = "open" | "under_review" | "resolved" | "archived";

export type ReplyStance =
  | "evidence"
  | "interpretation"
  | "question"
  | "correction"
  | "consensus_note";

export interface DiscussionReply {
  id: string;
  threadId: string;
  parentReplyId?: string | null;
  authorName: string;
  authorRole: "reader" | "contributor" | "historian" | "editor";
  stance: ReplyStance;
  body: string;
  citationRef?: string;
  isVerifiedCitation: boolean;
  upvotes: number;
  createdAt: string;
}

export interface DiscussionThread {
  id: string;
  title: string;
  targetType: "entity" | "debate" | "story" | "general";
  targetSlug?: string;
  targetTitle?: string;
  category: DiscussionCategory;
  authorName: string;
  authorRole: "reader" | "contributor" | "historian" | "editor";
  body: string;
  citationRef?: string;
  status: DiscussionStatus;
  isPinned: boolean;
  upvotes: number;
  createdAt: string;
  updatedAt: string;
  replies: DiscussionReply[];
}
