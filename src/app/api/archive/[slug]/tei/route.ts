import { NextRequest, NextResponse } from "next/server";
import { getEntityBySlug } from "@/lib/data/repository";
import { toTeiXmlDocument } from "@/lib/interoperability";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const entity = await getEntityBySlug(slug);
  if (!entity) {
    return NextResponse.json({ error: "Document not found" }, { status: 404 });
  }

  const xml = toTeiXmlDocument(entity);
  return new NextResponse(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/tei+xml; charset=utf-8",
      "Content-Disposition": `inline; filename="${entity.slug}.tei.xml"`,
    },
  });
}
