import { localEditorialEnabled } from "@/config/release";
import { NextRequest, NextResponse } from "next/server";
import { createDiscussionThread, getDiscussionThreads } from "@/lib/data/repository";
import { createDiscussionThreadSchema } from "@/lib/validation/schemas";
import type { DiscussionCategory, DiscussionStatus } from "@/types/historical";

export async function GET(request: NextRequest) {
  if (!localEditorialEnabled) return new Response(null, { status: 404 });
  const { searchParams } = request.nextUrl;
  const targetSlug = searchParams.get("targetSlug") ?? undefined;
  const category = (searchParams.get("category") ?? "all") as DiscussionCategory | "all";
  const status = (searchParams.get("status") ?? "all") as DiscussionStatus | "all";
  const q = searchParams.get("q") ?? undefined;

  const threads = await getDiscussionThreads({
    targetSlug,
    category,
    status,
    q,
  });

  return NextResponse.json({
    total: threads.length,
    threads,
  });
}

export async function POST(request: NextRequest) {
  if (!localEditorialEnabled) return new Response(null, { status: 404 });
  try {
    const body = await request.json();
    const parsed = createDiscussionThreadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.issues },
        { status: 400 }
      );
    }

    const thread = await createDiscussionThread(parsed.data);
    return NextResponse.json({ thread }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Invalid request payload" },
      { status: 400 }
    );
  }
}
