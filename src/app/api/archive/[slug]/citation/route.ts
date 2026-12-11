import { NextRequest, NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { toBibtexCitation, toCslJsonCitation } from "@/lib/citations/export";
import { getEntityBySlug, getSourcesMap } from "@/lib/data/repository";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const format = request.nextUrl.searchParams.get("format") ?? "bibtex";
  const entity = await getEntityBySlug(slug);
  if (!entity) {
    return NextResponse.json({ error: "Historical record not found" }, { status: 404 });
  }

  const sourcesMap = await getSourcesMap();

  if (format === "csl" || format === "csl-json") {
    return NextResponse.json(toCslJsonCitation(entity, sourcesMap, siteConfig.url), {
      headers: {
        "Content-Type": "application/vnd.citationstyles.csl+json; charset=utf-8",
        "Content-Disposition": `inline; filename="${entity.slug}.csl.json"`,
      },
    });
  }

  if (format === "json") {
    return NextResponse.json({
      permanentId: entity.permanentId,
      slug: entity.slug,
      canonicalName: entity.canonicalName,
      date: entity.date,
      citations: entity.citations.map((c) => ({
        ...c,
        source: sourcesMap.get(c.sourceId) ?? null,
      })),
    });
  }

  const bibtex = toBibtexCitation(entity, sourcesMap, siteConfig.url);
  return new NextResponse(bibtex, {
    status: 200,
    headers: {
      "Content-Type": "application/x-bibtex; charset=utf-8",
      "Content-Disposition": `inline; filename="${entity.slug}.bib"`,
    },
  });
}
