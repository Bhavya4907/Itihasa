import { NextRequest, NextResponse } from "next/server";
import { getAllEntities } from "@/lib/data/repository";
import { buildMediaRegistry } from "@/lib/media/registry";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const sourceInstitution = searchParams.get("institution") ?? "all";
  const license = searchParams.get("license") ?? "all";
  const onlyPhotographs = searchParams.get("onlyPhotographs") === "true";
  const q = searchParams.get("q") ?? "";

  const entities = await getAllEntities();
  const registry = buildMediaRegistry(entities, {
    sourceInstitution,
    license,
    onlyPhotographs,
    q,
  });

  return NextResponse.json(registry);
}
