import { NextRequest, NextResponse } from "next/server";
import {
  addBookmark,
  getWorkspaceState,
  recordReadingView,
  removeBookmark,
} from "@/lib/data/repository";
import { bookmarkInputSchema } from "@/lib/validation/schemas";

export async function GET() {
  const workspace = await getWorkspaceState();
  return NextResponse.json(workspace);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (body?.action === "history" && typeof body.slug === "string" && typeof body.title === "string") {
      const history = await recordReadingView(body.slug, body.title);
      return NextResponse.json({ readingHistory: history });
    }

    const parsed = bookmarkInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid bookmark payload", details: parsed.error.issues },
        { status: 400 }
      );
    }

    const bookmarks = await addBookmark({
      targetSlug: parsed.data.targetSlug,
      targetTitle: parsed.data.targetTitle,
      targetType: parsed.data.targetType as never,
      folderName: parsed.data.folderName,
      readingNote: parsed.data.readingNote,
    });

    return NextResponse.json({ bookmarks }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Invalid JSON body" },
      { status: 400 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing bookmark id" }, { status: 400 });
  }
  const bookmarks = await removeBookmark(id);
  return NextResponse.json({ bookmarks });
}
