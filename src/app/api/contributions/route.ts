import { localEditorialEnabled } from "@/config/release";
import { NextRequest, NextResponse } from "next/server";
import { getWorkspaceState, submitContribution } from "@/lib/data/repository";
import { contributionInputSchema } from "@/lib/validation/schemas";

export async function GET() {
  if (!localEditorialEnabled) return new Response(null, { status: 404 });
  const workspace = await getWorkspaceState();
  return NextResponse.json({
    mode: workspace.mode,
    contributions: workspace.contributions,
  });
}

export async function POST(request: NextRequest) {
  if (!localEditorialEnabled) return new Response(null, { status: 404 });
  try {
    const body = await request.json();
    const parsed = contributionInputSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.issues },
        { status: 400 }
      );
    }

    const created = await submitContribution(parsed.data);
    return NextResponse.json({ contribution: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Malformed request" },
      { status: 400 }
    );
  }
}
