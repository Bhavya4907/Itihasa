import { localEditorialEnabled } from "@/config/release";
import { NextRequest, NextResponse } from "next/server";
import {
  addDiscussionReply,
  getDiscussionThreadById,
  moderateDiscussionThread,
  upvoteDiscussionItem,
} from "@/lib/data/repository";
import {
  createDiscussionReplySchema,
  moderateDiscussionSchema,
} from "@/lib/validation/schemas";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!localEditorialEnabled) return new Response(null, { status: 404 });
  const { id } = await context.params;
  const thread = await getDiscussionThreadById(id);
  if (!thread) {
    return NextResponse.json({ error: "Discussion thread not found" }, { status: 404 });
  }
  return NextResponse.json({ thread });
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!localEditorialEnabled) return new Response(null, { status: 404 });
  const { id } = await context.params;
  try {
    const body = await request.json();

    if (body?.action === "upvote") {
      const updated = await upvoteDiscussionItem({
        threadId: id,
        replyId: typeof body.replyId === "string" ? body.replyId : undefined,
      });
      if (!updated) {
        return NextResponse.json({ error: "Thread or reply not found" }, { status: 404 });
      }
      return NextResponse.json({ thread: updated });
    }

    const parsed = createDiscussionReplySchema.safeParse({
      ...body,
      threadId: id,
    });
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.issues },
        { status: 400 }
      );
    }

    const updated = await addDiscussionReply(parsed.data);
    if (!updated) {
      return NextResponse.json({ error: "Thread not found" }, { status: 404 });
    }
    return NextResponse.json({ thread: updated }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Invalid JSON" },
      { status: 400 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!localEditorialEnabled) return new Response(null, { status: 404 });
  const { id } = await context.params;
  try {
    const body = await request.json();
    const parsed = moderateDiscussionSchema.safeParse({
      ...body,
      threadId: id,
    });

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.issues },
        { status: 400 }
      );
    }

    const updated = await moderateDiscussionThread(parsed.data);
    if (!updated) {
      return NextResponse.json({ error: "Thread not found" }, { status: 404 });
    }

    return NextResponse.json({ thread: updated });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Invalid JSON" },
      { status: 400 }
    );
  }
}
