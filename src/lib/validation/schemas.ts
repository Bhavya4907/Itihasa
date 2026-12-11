import { z } from "zod";

export const nonZeroYearSchema = z
  .number()
  .int()
  .refine((val) => val !== 0, {
    message: "Year zero does not exist in historical chronology (use -1 for 1 BCE and 1 for 1 CE).",
  });

export const historicalDateSchema = z
  .object({
    startYear: nonZeroYearSchema.nullable(),
    endYear: nonZeroYearSchema.nullable(),
    precision: z.enum([
      "exact",
      "year",
      "decade",
      "century",
      "millennium",
      "circa",
      "range",
      "unknown",
    ]),
    certainty: z.enum([
      "well_established",
      "approximate",
      "reconstructed",
      "disputed",
      "traditional",
    ]),
    displayLabel: z.string().min(1).max(160),
    uncertaintyNote: z.string().max(600).optional(),
  })
  .refine(
    (data) =>
      data.startYear === null ||
      data.endYear === null ||
      data.startYear <= data.endYear,
    {
      message: "startYear cannot be later than endYear.",
    }
  );

export const contributionInputSchema = z.object({
  contributorName: z.string().trim().min(2).max(120),
  contributionType: z.enum([
    "new_entity",
    "correction",
    "citation_addition",
    "translation",
    "geodata",
  ]),
  targetEntitySlug: z.string().trim().max(160).optional(),
  title: z.string().trim().min(4).max(200),
  summary: z.string().trim().min(20).max(4000),
  sourceJustification: z.string().trim().min(10).max(2000),
  proposedStartYear: nonZeroYearSchema.nullable().optional(),
  proposedEndYear: nonZeroYearSchema.nullable().optional(),
});

export const bookmarkInputSchema = z.object({
  targetSlug: z.string().trim().min(1).max(180),
  targetTitle: z.string().trim().min(1).max(240),
  targetType: z.string().trim().min(1).max(60),
  folderName: z.string().trim().min(1).max(80).default("Saved Reading"),
  readingNote: z.string().trim().max(1500).optional(),
});

export const editorialReviewDecisionSchema = z.object({
  contributionId: z.string().min(1),
  reviewer: z.string().trim().min(2).max(120),
  decision: z.enum(["request_changes", "advance_to_review", "approve", "reject"]),
  comment: z.string().trim().min(5).max(2000),
});

export const adminEntityPatchSchema = z.object({
  slug: z.string().min(1),
  canonicalName: z.string().trim().min(2).max(200).optional(),
  summary: z.string().trim().min(10).max(1200).optional(),
  verificationStatus: z
    .enum([
      "imported",
      "unreviewed",
      "draft",
      "source_verification",
      "editorial_review",
      "editorially_reviewed",
      "independently_reviewed",
      "published",
      "disputed",
      "needs_correction",
      "archived",
    ])
    .optional(),
  uncertaintyNotes: z.array(z.string().trim().min(3).max(500)).optional(),
  revisionSummary: z.string().trim().min(3).max(300).default("Editorial update"),
  editorName: z.string().trim().min(2).max(120).default("Editorial Desk"),
});

export const entityIngestRecordSchema = z.object({
  permanentId: z.string().trim().min(3).max(64).optional(),
  entityType: z.string().trim().min(2).max(60),
  slug: z.string().trim().min(2).max(180),
  canonicalName: z.string().trim().min(2).max(220),
  nativeName: z.string().trim().max(220).optional(),
  summary: z.string().trim().min(10).max(2000),
  startYear: nonZeroYearSchema.nullable().default(null),
  endYear: nonZeroYearSchema.nullable().default(null),
  displayDate: z.string().trim().min(1).max(160),
  certainty: z
    .enum(["well_established", "approximate", "reconstructed", "disputed", "traditional"])
    .default("approximate"),
  regions: z.array(z.string()).default([]),
  sourceCitation: z.string().trim().min(4).max(600),
  license: z.string().trim().min(2).max(120).default("Rights unspecified"),
});

export const createEntitySchema = z
  .object({
    entityType: z.string().trim().min(2).max(60),
    canonicalName: z.string().trim().min(2).max(220),
    nativeName: z.string().trim().max(220).optional(),
    nativeScript: z.string().trim().max(120).optional(),
    summary: z.string().trim().min(15).max(1200),
    overview: z.string().trim().min(20).max(6000),
    historicalBackground: z.string().trim().max(6000).optional(),
    startYear: nonZeroYearSchema.nullable().default(null),
    endYear: nonZeroYearSchema.nullable().default(null),
    displayDate: z.string().trim().min(2).max(160),
    certainty: z
      .enum(["well_established", "approximate", "reconstructed", "disputed", "traditional"])
      .default("approximate"),
    eraKey: z.string().trim().min(2).max(100).default("maurya-post-maurya"),
    regions: z.array(z.string()).min(1).default(["gangetic_plain"]),
    topics: z.array(z.string()).default([]),
    uncertaintyNote: z.string().trim().max(800).optional(),
    sourceCitation: z.string().trim().min(5).max(600),
    verificationStatus: z
      .enum(["draft", "source_verification", "editorial_review", "published"])
      .default("published"),
  })
  .refine(
    (data) =>
      data.startYear === null ||
      data.endYear === null ||
      data.startYear <= data.endYear,
    { message: "startYear cannot be later than endYear." }
  );

export const createDiscussionThreadSchema = z.object({
  title: z.string().trim().min(5).max(200),
  targetType: z.enum(["entity", "debate", "story", "general"]).default("general"),
  targetSlug: z.string().trim().max(180).optional(),
  targetTitle: z.string().trim().max(220).optional(),
  category: z
    .enum([
      "evidence_check",
      "chronology",
      "historiography",
      "translation",
      "identification",
      "general_seminar",
    ])
    .default("general_seminar"),
  authorName: z.string().trim().min(2).max(100),
  authorRole: z.enum(["reader", "contributor", "historian", "editor"]).default("contributor"),
  body: z.string().trim().min(15).max(5000),
  citationRef: z.string().trim().max(500).optional(),
});

export const createDiscussionReplySchema = z.object({
  threadId: z.string().min(1),
  parentReplyId: z.string().nullable().optional(),
  authorName: z.string().trim().min(2).max(100),
  authorRole: z.enum(["reader", "contributor", "historian", "editor"]).default("contributor"),
  stance: z
    .enum(["evidence", "interpretation", "question", "correction", "consensus_note"])
    .default("interpretation"),
  body: z.string().trim().min(5).max(4000),
  citationRef: z.string().trim().max(500).optional(),
});

export const moderateDiscussionSchema = z.object({
  threadId: z.string().min(1),
  action: z.enum(["pin", "unpin", "set_status", "verify_reply"]),
  status: z.enum(["open", "under_review", "resolved", "archived"]).optional(),
  replyId: z.string().optional(),
});

export const upvoteDiscussionSchema = z.object({
  threadId: z.string().min(1),
  replyId: z.string().optional(),
});
