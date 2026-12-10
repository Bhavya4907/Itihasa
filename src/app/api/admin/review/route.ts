import { localEditorialEnabled } from "@/config/release";
import { NextRequest, NextResponse } from "next/server";
import { reviewContribution } from "@/lib/data/repository";
import { editorialReviewDecisionSchema } from "@/lib/validation/schemas";

export async function POST(request: NextRequest) {
  if (!localEditorialEnabled) return new Response(null, { status: 404 });
  try {
    const body = await request.json();
    const parsed = editorialReviewDecisionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid review payload", details: parsed.error.issues },
        { status: 400 }
      );
    }

    const updated = await reviewContribution(parsed.data);
    if (!updated) {
      return NextResponse.json({ error: "Contribution not found" }, { status: 404 });
    }

    return NextResponse.json({ contribution: updated });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Invalid JSON" },
      { status: 400 }
    );
  }
}
