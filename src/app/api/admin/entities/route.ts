import { localEditorialEnabled } from "@/config/release";
import { NextRequest, NextResponse } from "next/server";
import { auditRecordCompleteness, detectDuplicateEntities } from "@/lib/admin/duplicates";
import {
  createEntityByAdmin,
  deleteEntityByAdmin,
  getAllEntities,
  updateEntityByAdmin,
} from "@/lib/data/repository";
import { adminEntityPatchSchema, createEntitySchema } from "@/lib/validation/schemas";

export async function GET() {
  if (!localEditorialEnabled) return new Response(null, { status: 404 });
  const entities = await getAllEntities({ includeDrafts: true });
  return NextResponse.json({
    entities,
    duplicates: detectDuplicateEntities(entities),
    completenessAudit: auditRecordCompleteness(entities),
  });
}

export async function POST(request: NextRequest) {
  if (!localEditorialEnabled) return new Response(null, { status: 404 });
  try {
    const body = await request.json();
    const parsed = createEntitySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.issues },
        { status: 400 }
      );
    }

    const created = await createEntityByAdmin(parsed.data);
    return NextResponse.json({ entity: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Invalid request" },
      { status: 400 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  if (!localEditorialEnabled) return new Response(null, { status: 404 });
  try {
    const body = await request.json();
    const parsed = adminEntityPatchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.issues },
        { status: 400 }
      );
    }

    const updated = await updateEntityByAdmin(parsed.data);
    if (!updated) {
      return NextResponse.json({ error: "Entity not found" }, { status: 404 });
    }

    return NextResponse.json({ entity: updated });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Invalid request" },
      { status: 400 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  if (!localEditorialEnabled) return new Response(null, { status: 404 });
  const slug = request.nextUrl.searchParams.get("slug");
  if (!slug) {
    return NextResponse.json({ error: "Missing entity slug" }, { status: 400 });
  }
  const removed = await deleteEntityByAdmin(slug);
  if (!removed) {
    return NextResponse.json({ error: "Entity not found" }, { status: 404 });
  }
  return NextResponse.json({ deleted: slug });
}
