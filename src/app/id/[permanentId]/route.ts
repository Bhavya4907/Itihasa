import { NextRequest, NextResponse } from "next/server";
import { getAllEntities, getEntityByPermanentId } from "@/lib/data/repository";
import { siteConfig } from "@/config/site";
import { toEntityJsonLd } from "@/lib/interoperability";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ permanentId: string }> }
) {
  const { permanentId } = await context.params;
  const entity = await getEntityByPermanentId(permanentId);

  if (!entity) {
    return NextResponse.json(
      { error: `No verified historical entity found for permanent ID ${permanentId}` },
      { status: 404 }
    );
  }

  const accept = request.headers.get("accept") ?? "";
  if (accept.includes("application/ld+json") || accept.includes("application/json")) {
    return NextResponse.json(toEntityJsonLd(entity, siteConfig.url), {
      headers: { "Content-Type": "application/ld+json" },
    });
  }

  return NextResponse.redirect(new URL(`/encyclopedia/${entity.slug}`, request.url));
}

export async function generateStaticParams() {
  const entities = await getAllEntities();
  return entities.map((e) => ({ permanentId: e.permanentId }));
}
