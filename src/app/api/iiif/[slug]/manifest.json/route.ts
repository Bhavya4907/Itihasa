import { NextRequest, NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { getEntityBySlug } from "@/lib/data/repository";
import { toIiifPresentationManifest } from "@/lib/interoperability";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const entity = await getEntityBySlug(slug);
  if (!entity?.media.length) {
    return NextResponse.json({ error: "Record not found" }, { status: 404 });
  }

  return NextResponse.json(toIiifPresentationManifest(entity, siteConfig.url), {
    headers: {
      "Content-Type": "application/ld+json;profile=\"http://iiif.io/api/presentation/3/context.json\"",
    },
  });
}
