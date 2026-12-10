import { localEditorialEnabled } from "@/config/release";
import { fetchPublishedEntitiesFromPostgres } from "@/lib/data/postgres-repository";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { promises as fs } from "node:fs";
import path from "node:path";
import {
  COLLECTIONS,
  CULTURE_TOPICS_CATALOG,
  EDITORIAL_ARTICLES,
  EDUCATION_MODULES,
  EXHIBITIONS,
  GEOGRAPHIC_ROUTES,
  GLOBAL_COMPARISON_EVENTS,
  HISTORICAL_TERRITORIES,
  INDIA_AND_THE_WORLD_REGIONS,
  KNOWLEDGE_GRAPH_RELATIONSHIPS,
  REGION_LABELS,
  SEED_CONTRIBUTIONS,
  SEED_ENTITIES,
  SUBCONTINENT_LANDMASS_GEOJSON,
  VERIFIED_SOURCES,
} from "@/data/seed";
import { SEED_DISCUSSIONS } from "@/data/seed/discussions";
import type {
  BookmarkRecord,
  ContributionSubmission,
  DiscussionCategory,
  DiscussionReply,
  DiscussionStatus,
  DiscussionThread,
  EntityKind,
  HistoricalEntity,
  ReplyStance,
  SourceRecord,
  SubcontinentRegion,
  VerificationStage,
} from "@/types/historical";

export type DataBackendMode = "curated" | "local" | "supabase";
export { REGION_LABELS };

export interface LocalMutableStore {
  entityOverrides: Record<
    string,
    {
      canonicalName?: string;
      summary?: string;
      verificationStatus?: VerificationStage;
      uncertaintyNotes?: string[];
      extraRevisions?: HistoricalEntity["revisions"];
      updatedAt: string;
    }
  >;
  ingestedEntities: HistoricalEntity[];
  deletedSlugs: string[];
  bookmarks: BookmarkRecord[];
  readingHistory: Array<{ slug: string; title: string; viewedAt: string }>;
  savedSearches: Array<{ id: string; query: string; createdAt: string }>;
  contributions: ContributionSubmission[];
  discussions: DiscussionThread[];
}

const LOCAL_DATA_DIR = process.env.ITIHASA_LOCAL_DATA_DIR || path.join(process.cwd(), ".local-data");
const LOCAL_STORE_FILE = path.join(LOCAL_DATA_DIR, "itihasa-store.json");

const DEFAULT_STORE: LocalMutableStore = {
  entityOverrides: {},
  ingestedEntities: [],
  deletedSlugs: [],
  bookmarks: [
    {
      id: "bm-seed-1",
      targetSlug: "ashoka-major-rock-edict-xiii",
      targetTitle: "Ashoka's Major Rock Edict XIII (Kalinga & Dhamma Victory)",
      targetType: "inscription",
      folderName: "Epigraphy Seminar",
      readingNote: "Compare Shahbazgarhi Kharosthi text with Kalsi Brahmi version.",
      createdAt: "2026-12-02T12:00:00Z",
    },
  ],
  readingHistory: [],
  savedSearches: [
    { id: "ss-1", query: "Mauryan epigraphy c. 256 BCE", createdAt: "2026-12-03T10:00:00Z" },
  ],
  contributions: SEED_CONTRIBUTIONS,
  discussions: SEED_DISCUSSIONS,
};

export function getActiveDataMode(): DataBackendMode {
  if (process.env.ITIHASA_DATA_MODE === "supabase" && isSupabaseConfigured()) {
    return "supabase";
  }
  return localEditorialEnabled ? "local" : "curated";
}

async function readLocalStore(): Promise<LocalMutableStore> {
  try {
    const raw = await fs.readFile(LOCAL_STORE_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<LocalMutableStore>;
    return {
      entityOverrides: parsed.entityOverrides ?? {},
      ingestedEntities: parsed.ingestedEntities ?? [],
      deletedSlugs: parsed.deletedSlugs ?? [],
      bookmarks: parsed.bookmarks ?? DEFAULT_STORE.bookmarks,
      readingHistory: parsed.readingHistory ?? [],
      savedSearches: parsed.savedSearches ?? DEFAULT_STORE.savedSearches,
      contributions: parsed.contributions ?? SEED_CONTRIBUTIONS,
      discussions: parsed.discussions ?? SEED_DISCUSSIONS,
    };
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    return structuredClone(DEFAULT_STORE);
  }
}

// Next can load the repository in multiple route bundles in one development process.
const localProcess = globalThis as typeof globalThis & { itihasaWriteQueue?: Promise<void> };
function serializeLocalWrite<Args extends unknown[], Result>(operation: (...args: Args) => Promise<Result>) {
  return (...args: Args): Promise<Result> => {
    const pending = (localProcess.itihasaWriteQueue ?? Promise.resolve()).then(() => operation(...args));
    localProcess.itihasaWriteQueue = pending.then(() => undefined, () => undefined);
    return pending;
  };
}

async function writeLocalStore(store: LocalMutableStore): Promise<void> {
  if (!localEditorialEnabled) throw new Error("The curated collection is read-only");
  await fs.mkdir(LOCAL_DATA_DIR, { recursive: true });
  const temporaryFile = LOCAL_STORE_FILE + "." + crypto.randomUUID() + ".tmp";
  try {
    await fs.writeFile(temporaryFile, JSON.stringify(store, null, 2), "utf8");
    await fs.rename(temporaryFile, LOCAL_STORE_FILE);
  } finally {
    await fs.rm(temporaryFile, { force: true });
  }
}

function mergeEntitiesWithOverrides(
  base: HistoricalEntity[],
  store: LocalMutableStore,
  includeDrafts = false
): HistoricalEntity[] {
  const deleted = new Set(store.deletedSlugs);
  const combined = [...base, ...store.ingestedEntities]
    .filter((entity) => !deleted.has(entity.slug))
    .map((entity) => {
      const ov = store.entityOverrides[entity.slug];
      if (!ov) return entity;
      return {
        ...entity,
        canonicalName: ov.canonicalName ?? entity.canonicalName,
        summary: ov.summary ?? entity.summary,
        verificationStatus: ov.verificationStatus ?? entity.verificationStatus,
        uncertaintyNotes: ov.uncertaintyNotes ?? entity.uncertaintyNotes,
        recentlyUpdatedAt: ov.updatedAt.slice(0, 10),
        revisions: [...entity.revisions, ...(ov.extraRevisions ?? [])],
      };
    });

  if (includeDrafts) return combined;
  return combined.filter((e) => e.verificationStatus === "published");
}

export async function getAllEntities(options?: {
  includeDrafts?: boolean;
}): Promise<HistoricalEntity[]> {
  if (getActiveDataMode() === "supabase") {
    const remote = await fetchPublishedEntitiesFromPostgres();
    if (remote && remote.length > 0) {
      return remote;
    }
  }
  if (!localEditorialEnabled) {
    return SEED_ENTITIES.filter((entity) => entity.verificationStatus === "published");
  }
  const store = await readLocalStore();
  return mergeEntitiesWithOverrides(SEED_ENTITIES, store, options?.includeDrafts);
}

export async function getEntityBySlug(
  slug: string,
  includeDrafts = false
): Promise<HistoricalEntity | null> {
  const all = await getAllEntities({ includeDrafts });
  return all.find((e) => e.slug === slug) ?? null;
}

export async function getEntityByPermanentId(
  permanentId: string
): Promise<HistoricalEntity | null> {
  const all = await getAllEntities({ includeDrafts: false });
  return all.find((e) => e.permanentId.toLowerCase() === permanentId.toLowerCase()) ?? null;
}

export async function getSourcesMap(): Promise<Map<string, SourceRecord>> {
  return new Map(VERIFIED_SOURCES.map((s) => [s.id, s]));
}

export function getStaticCatalogData() {
  return {
    sources: VERIFIED_SOURCES,
    territories: HISTORICAL_TERRITORIES,
    routes: GEOGRAPHIC_ROUTES,
    landmassGeoJson: SUBCONTINENT_LANDMASS_GEOJSON,
    relationships: KNOWLEDGE_GRAPH_RELATIONSHIPS,
    globalEvents: GLOBAL_COMPARISON_EVENTS,
    articles: EDITORIAL_ARTICLES,
    exhibitions: EXHIBITIONS,
    collections: COLLECTIONS,
    educationModules: EDUCATION_MODULES,
    cultureTopics: CULTURE_TOPICS_CATALOG,
    worldRegions: INDIA_AND_THE_WORLD_REGIONS,
  };
}

export async function getWorkspaceState() {
  const store = await readLocalStore();
  return {
    mode: getActiveDataMode(),
    bookmarks: store.bookmarks,
    readingHistory: store.readingHistory,
    savedSearches: store.savedSearches,
    contributions: store.contributions,
  };
}

export const addBookmark = serializeLocalWrite(async function addBookmark(input: Omit<BookmarkRecord, "id" | "createdAt">) {
  const store = await readLocalStore();
  const existing = store.bookmarks.find((b) => b.targetSlug === input.targetSlug);
  if (existing) {
    existing.folderName = input.folderName;
    existing.readingNote = input.readingNote ?? existing.readingNote;
  } else {
    store.bookmarks.unshift({
      ...input,
      id: `bm-${Date.now()}`,
      createdAt: new Date().toISOString(),
    });
  }
  await writeLocalStore(store);
  return store.bookmarks;
});

export const removeBookmark = serializeLocalWrite(async function removeBookmark(id: string) {
  const store = await readLocalStore();
  store.bookmarks = store.bookmarks.filter((b) => b.id !== id);
  await writeLocalStore(store);
  return store.bookmarks;
});

export const recordReadingView = serializeLocalWrite(async function recordReadingView(slug: string, title: string) {
  const store = await readLocalStore();
  store.readingHistory = [
    { slug, title, viewedAt: new Date().toISOString() },
    ...store.readingHistory.filter((item) => item.slug !== slug),
  ].slice(0, 25);
  await writeLocalStore(store);
  return store.readingHistory;
});

export const saveSearchQuery = serializeLocalWrite(async function saveSearchQuery(query: string) {
  const store = await readLocalStore();
  const cleaned = query.trim();
  if (!cleaned) return store.savedSearches;
  if (!store.savedSearches.some((s) => s.query.toLowerCase() === cleaned.toLowerCase())) {
    store.savedSearches.unshift({
      id: `ss-${Date.now()}`,
      query: cleaned,
      createdAt: new Date().toISOString(),
    });
    store.savedSearches = store.savedSearches.slice(0, 15);
    await writeLocalStore(store);
  }
  return store.savedSearches;
});

export const submitContribution = serializeLocalWrite(async function submitContribution(
  input: Omit<ContributionSubmission, "id" | "status" | "createdAt" | "updatedAt" | "reviews">
): Promise<ContributionSubmission> {
  const store = await readLocalStore();
  const created: ContributionSubmission = {
    ...input,
    id: `contrib-${Date.now()}`,
    status: "source_verification",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    reviews: [],
  };
  store.contributions.unshift(created);
  await writeLocalStore(store);
  return created;
});

export async function reviewContribution(input: {
  contributionId: string;
  reviewer: string;
  decision: "request_changes" | "advance_to_review" | "approve" | "reject";
  comment: string;
}): Promise<ContributionSubmission | null> {
  const store = await readLocalStore();
  const target = store.contributions.find((c) => c.id === input.contributionId);
  if (!target) return null;

  const nextStatusMap: Record<typeof input.decision, ContributionSubmission["status"]> = {
    request_changes: "draft",
    advance_to_review: "editorial_review",
    approve: "approved",
    reject: "rejected",
  };

  target.status = nextStatusMap[input.decision];
  target.updatedAt = new Date().toISOString();
  target.reviews.push({
    reviewer: input.reviewer,
    decision: input.decision,
    comment: input.comment,
    reviewedAt: target.updatedAt,
  });

  await writeLocalStore(store);
  return target;
}

function slugifyName(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function createEntityByAdmin(input: {
  entityType: string;
  canonicalName: string;
  nativeName?: string;
  nativeScript?: string;
  summary: string;
  overview: string;
  historicalBackground?: string;
  startYear: number | null;
  endYear: number | null;
  displayDate: string;
  certainty: HistoricalEntity["date"]["certainty"];
  eraKey: string;
  regions: string[];
  topics: string[];
  uncertaintyNote?: string;
  sourceCitation: string;
  verificationStatus: VerificationStage;
}): Promise<HistoricalEntity> {
  const store = await readLocalStore();
  const all = mergeEntitiesWithOverrides(SEED_ENTITIES, store, true);
  let candidateSlug = slugifyName(input.canonicalName) || `record-${Date.now()}`;
  if (all.some((e) => e.slug === candidateSlug)) {
    candidateSlug = `${candidateSlug}-${Date.now().toString().slice(-4)}`;
  }

  const now = new Date().toISOString().slice(0, 10);
  const newEntity: HistoricalEntity = {
    permanentId: `ITH-DYN-${Date.now().toString().slice(-6)}`,
    entityType: input.entityType as EntityKind,
    slug: candidateSlug,
    canonicalName: input.canonicalName,
    nativeName: input.nativeName || undefined,
    nativeScript: input.nativeScript || undefined,
    summary: input.summary,
    overview: input.overview
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean),
    historicalBackground: input.historicalBackground
      ? input.historicalBackground
          .split(/\n{2,}/)
          .map((p) => p.trim())
          .filter(Boolean)
      : [`Source basis: ${input.sourceCitation}`],
    date: {
      startYear: input.startYear,
      endYear: input.endYear,
      precision: "circa",
      certainty: input.certainty,
      displayLabel: input.displayDate,
    },
    eraKey: input.eraKey,
    regions: input.regions as SubcontinentRegion[],
    timelineTrack: "political",
    topics: input.topics.length > 0 ? input.topics : ["Historical Record"],
    alternateNames: [],
    infobox: {
      "Creation Mode": "Dynamic Editorial Record",
      "Primary Citation": input.sourceCitation,
      "Verification Stage": input.verificationStatus,
    },
    claims: [],
    uncertaintyNotes: input.uncertaintyNote ? [input.uncertaintyNote] : [],
    citations: [],
    media: [],
    verificationStatus: input.verificationStatus,
    completenessScore: 72,
    recentlyUpdatedAt: now,
    revisions: [
      {
        revisionNumber: 1,
        date: now,
        author: "Dynamic Editorial Creator",
        summary: `Created dynamically with citation: ${input.sourceCitation}`,
        stage: input.verificationStatus,
      },
    ],
  };

  store.ingestedEntities.unshift(newEntity);
  await writeLocalStore(store);
  return newEntity;
}

export const deleteEntityByAdmin = serializeLocalWrite(async function deleteEntityByAdmin(slug: string): Promise<boolean> {
  const store = await readLocalStore();
  const inIngested = store.ingestedEntities.some((e) => e.slug === slug);
  const inSeed = SEED_ENTITIES.some((e) => e.slug === slug);
  if (!inIngested && !inSeed) return false;

  store.ingestedEntities = store.ingestedEntities.filter((e) => e.slug !== slug);
  if (inSeed && !store.deletedSlugs.includes(slug)) {
    store.deletedSlugs.push(slug);
  }
  await writeLocalStore(store);
  return true;
});

export async function updateEntityByAdmin(input: {
  slug: string;
  canonicalName?: string;
  summary?: string;
  verificationStatus?: VerificationStage;
  uncertaintyNotes?: string[];
  revisionSummary: string;
  editorName: string;
}): Promise<HistoricalEntity | null> {
  const store = await readLocalStore();
  const all = mergeEntitiesWithOverrides(SEED_ENTITIES, store, true);
  const existing = all.find((e) => e.slug === input.slug);
  if (!existing) return null;

  const prev = store.entityOverrides[input.slug] ?? { updatedAt: new Date().toISOString() };
  const nextRevisionNumber = existing.revisions.length + 1;
  const now = new Date().toISOString();

  store.entityOverrides[input.slug] = {
    canonicalName: input.canonicalName ?? prev.canonicalName,
    summary: input.summary ?? prev.summary,
    verificationStatus: input.verificationStatus ?? prev.verificationStatus,
    uncertaintyNotes: input.uncertaintyNotes ?? prev.uncertaintyNotes,
    extraRevisions: [
      ...(prev.extraRevisions ?? []),
      {
        revisionNumber: nextRevisionNumber,
        date: now.slice(0, 10),
        author: input.editorName,
        summary: input.revisionSummary,
        stage: input.verificationStatus ?? existing.verificationStatus,
      },
    ],
    updatedAt: now,
  };

  await writeLocalStore(store);
  return getEntityBySlug(input.slug, true);
}

export const addIngestedEntities = serializeLocalWrite(async function addIngestedEntities(entities: HistoricalEntity[]) {
  const store = await readLocalStore();
  const existingSlugs = new Set([...SEED_ENTITIES, ...store.ingestedEntities].map((e) => e.slug));
  const fresh = entities.filter((e) => !existingSlugs.has(e.slug));
  store.ingestedEntities.push(...fresh);
  await writeLocalStore(store);
  return fresh.length;
});

// =============================================================================
// Scholarly Discussions & Community Threads Repository
// =============================================================================

export async function getDiscussionThreads(filters?: {
  targetSlug?: string;
  category?: DiscussionCategory | "all";
  status?: DiscussionStatus | "all";
  q?: string;
}): Promise<DiscussionThread[]> {
  const store = await readLocalStore();
  let threads = [...store.discussions];

  if (filters?.targetSlug) {
    threads = threads.filter((t) => t.targetSlug === filters.targetSlug);
  }
  if (filters?.category && filters.category !== "all") {
    threads = threads.filter((t) => t.category === filters.category);
  }
  if (filters?.status && filters.status !== "all") {
    threads = threads.filter((t) => t.status === filters.status);
  } else {
    threads = threads.filter((t) => t.status !== "archived");
  }
  if (filters?.q?.trim()) {
    const q = filters.q.trim().toLowerCase();
    threads = threads.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.body.toLowerCase().includes(q) ||
        (t.targetTitle ?? "").toLowerCase().includes(q) ||
        t.replies.some((r) => r.body.toLowerCase().includes(q))
    );
  }

  return threads.sort((a, b) => {
    if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
    return b.updatedAt.localeCompare(a.updatedAt);
  });
}

export async function getDiscussionThreadById(id: string): Promise<DiscussionThread | null> {
  const store = await readLocalStore();
  return store.discussions.find((t) => t.id === id) ?? null;
}

export async function createDiscussionThread(input: {
  title: string;
  targetType: "entity" | "debate" | "story" | "general";
  targetSlug?: string;
  targetTitle?: string;
  category: DiscussionCategory;
  authorName: string;
  authorRole: DiscussionThread["authorRole"];
  body: string;
  citationRef?: string;
}): Promise<DiscussionThread> {
  const store = await readLocalStore();
  const now = new Date().toISOString();

  let resolvedTargetTitle = input.targetTitle;
  if (!resolvedTargetTitle && input.targetSlug) {
    const matched = await getEntityBySlug(input.targetSlug, true);
    if (matched) resolvedTargetTitle = matched.canonicalName;
  }

  const created: DiscussionThread = {
    id: `disc-${Date.now()}`,
    title: input.title,
    targetType: input.targetType,
    targetSlug: input.targetSlug || undefined,
    targetTitle: resolvedTargetTitle,
    category: input.category,
    authorName: input.authorName,
    authorRole: input.authorRole,
    body: input.body,
    citationRef: input.citationRef || undefined,
    status: "open",
    isPinned: false,
    upvotes: 1,
    createdAt: now,
    updatedAt: now,
    replies: [],
  };

  store.discussions.unshift(created);
  await writeLocalStore(store);
  return created;
}

export async function addDiscussionReply(input: {
  threadId: string;
  parentReplyId?: string | null;
  authorName: string;
  authorRole: DiscussionReply["authorRole"];
  stance: ReplyStance;
  body: string;
  citationRef?: string;
}): Promise<DiscussionThread | null> {
  const store = await readLocalStore();
  const thread = store.discussions.find((t) => t.id === input.threadId);
  if (!thread) return null;

  const now = new Date().toISOString();
  const reply: DiscussionReply = {
    id: `rep-${Date.now()}`,
    threadId: input.threadId,
    parentReplyId: input.parentReplyId ?? null,
    authorName: input.authorName,
    authorRole: input.authorRole,
    stance: input.stance,
    body: input.body,
    citationRef: input.citationRef || undefined,
    isVerifiedCitation: false,
    upvotes: 1,
    createdAt: now,
  };

  thread.replies.push(reply);
  thread.updatedAt = now;
  await writeLocalStore(store);
  return thread;
}

export async function upvoteDiscussionItem(input: {
  threadId: string;
  replyId?: string;
}): Promise<DiscussionThread | null> {
  const store = await readLocalStore();
  const thread = store.discussions.find((t) => t.id === input.threadId);
  if (!thread) return null;

  if (input.replyId) {
    const reply = thread.replies.find((r) => r.id === input.replyId);
    if (!reply) return null;
    reply.upvotes += 1;
  } else {
    thread.upvotes += 1;
  }
  await writeLocalStore(store);
  return thread;
}

export async function moderateDiscussionThread(input: {
  threadId: string;
  action: "pin" | "unpin" | "set_status" | "verify_reply";
  status?: DiscussionStatus;
  replyId?: string;
}): Promise<DiscussionThread | null> {
  const store = await readLocalStore();
  const thread = store.discussions.find((t) => t.id === input.threadId);
  if (!thread) return null;

  if (input.action === "pin") thread.isPinned = true;
  if (input.action === "unpin") thread.isPinned = false;
  if (input.action === "set_status" && input.status) {
    thread.status = input.status;
  }
  if (input.action === "verify_reply" && input.replyId) {
    const rep = thread.replies.find((r) => r.id === input.replyId);
    if (rep) rep.isVerifiedCitation = !rep.isVerifiedCitation;
  }
  thread.updatedAt = new Date().toISOString();
  await writeLocalStore(store);
  return thread;
}
