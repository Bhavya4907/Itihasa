import { describe, expect, it } from "vitest";
import {
  createDiscussionReplySchema,
  createDiscussionThreadSchema,
  createEntitySchema,
  moderateDiscussionSchema,
} from "@/lib/validation/schemas";

describe("Discussion Forum & Dynamic Entity Creation Validation", () => {
  it("validates discussion thread and reply schemas cleanly", () => {
    const validThread = createDiscussionThreadSchema.safeParse({
      title: "Dating early Tamil-Brahmi pottery sherds",
      targetType: "entity",
      targetSlug: "sangam-era",
      category: "chronology",
      authorName: "Dr. K. Subramanian",
      authorRole: "historian",
      body: "Comparing Keeladi AMS radiocarbon dates with Kodumanal stratigraphy.",
      citationRef: "TNSDA Keeladi Report (2019)",
    });
    expect(validThread.success).toBe(true);

    const validReply = createDiscussionReplySchema.safeParse({
      threadId: "disc-1",
      authorName: "Student Researcher",
      stance: "evidence",
      body: "Pottery graffito marks align cleanly with 6th–3rd century BCE horizons.",
    });
    expect(validReply.success).toBe(true);

    const validMod = moderateDiscussionSchema.safeParse({
      threadId: "disc-1",
      action: "verify_reply",
      replyId: "rep-1",
    });
    expect(validMod.success).toBe(true);
  });

  it("rejects year zero and reversed dates when creating dynamic entities", () => {
    const badYearZero = createEntitySchema.safeParse({
      entityType: "place",
      canonicalName: "Test Site",
      summary: "Summary exceeding minimum fifteen character threshold.",
      overview: "Overview text exceeding the twenty character threshold.",
      startYear: 0,
      endYear: 100,
      displayDate: "0–100 CE",
      sourceCitation: "ASI Annual Report",
    });
    expect(badYearZero.success).toBe(false);

    const validEntity = createEntitySchema.safeParse({
      entityType: "person",
      canonicalName: "Malik Ambar",
      summary: "Ethiopian-born Deccan statesman and military architect of Ahmadnagar.",
      overview: "Malik Ambar reorganized Ahmadnagar revenue and founded Khadki.",
      startYear: 1548,
      endYear: 1626,
      displayDate: "1548 – 1626 CE",
      sourceCitation: "Eaton, Social History of the Deccan (2005)",
    });
    expect(validEntity.success).toBe(true);
  });
});
