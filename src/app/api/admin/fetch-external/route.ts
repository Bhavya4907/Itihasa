import { localEditorialEnabled } from "@/config/release";
import { NextRequest, NextResponse } from "next/server";
import { createEntityByAdmin } from "@/lib/data/repository";

interface WikidataSearchItem {
  id: string;
  label?: string;
  description?: string;
  url?: string;
}

export async function GET(request: NextRequest) {
  if (!localEditorialEnabled) return new Response(null, { status: 404 });
  const q = request.nextUrl.searchParams.get("q")?.trim() ?? "";
  if (q.length < 2) {
    return NextResponse.json(
      { error: "Query parameter q must be at least 2 characters." },
      { status: 400 }
    );
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);

    const wdUrl = `https://www.wikidata.org/w/api.php?action=wbsearchentities&search=${encodeURIComponent(
      q
    )}&language=en&limit=6&format=json`;
    const res = await fetch(wdUrl, {
      signal: controller.signal,
      headers: { "User-Agent": "ITIHASA-Digital-Encyclopedia/0.1 (research archive)" },
    });
    clearTimeout(timer);

    if (!res.ok) {
      return NextResponse.json(
        { error: `External Wikidata lookup returned status ${res.status}` },
        { status: 502 }
      );
    }

    const data = (await res.json()) as { search?: WikidataSearchItem[] };
    const candidates = (data.search ?? []).map((item) => ({
      wikidataId: item.id,
      title: item.label ?? item.id,
      description: item.description ?? "No Wikidata summary description provided.",
      sourceUrl: `https://www.wikidata.org/wiki/${item.id}`,
      license: "CC0 1.0 (Wikidata Structured Statements)",
    }));

    return NextResponse.json({ query: q, candidates });
  } catch (err) {
    return NextResponse.json(
      {
        error: `External open-data lookup unreachable in current network environment: ${(err as Error).message}`,
        candidates: [],
      },
      { status: 503 }
    );
  }
}

export async function POST(request: NextRequest) {
  if (!localEditorialEnabled) return new Response(null, { status: 404 });
  try {
    const body = (await request.json()) as {
      title?: string;
      wikidataId?: string;
      description?: string;
      entityType?: string;
    };

    const title = body.title?.trim();
    const wikidataId = body.wikidataId?.trim();
    if (!title || !wikidataId) {
      return NextResponse.json(
        { error: "Missing title or wikidataId for external import." },
        { status: 400 }
      );
    }

    // Fetch live Wikipedia summary if linked via Wikidata sitelink or matching title
    let extract = body.description?.trim() || `Imported open knowledge entry for ${title}.`;
    let sourceRef = `Wikidata Entity ${wikidataId} (https://www.wikidata.org/wiki/${wikidataId}, CC0 1.0)`;

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 6000);
      const wpRes = await fetch(
        `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
          title.replaceAll(" ", "_")
        )}`,
        {
          signal: controller.signal,
          headers: { "User-Agent": "ITIHASA-Digital-Encyclopedia/0.1" },
        }
      );
      clearTimeout(timer);

      if (wpRes.ok) {
        const wpJson = (await wpRes.json()) as { extract?: string; content_urls?: { desktop?: { page?: string } } };
        if (wpJson.extract && wpJson.extract.length > 30) {
          extract = wpJson.extract;
          sourceRef = `Wikipedia CC BY-SA 4.0 (${
            wpJson.content_urls?.desktop?.page ?? title
          }) & Wikidata ${wikidataId}`;
        }
      }
    } catch {
      // Retain Wikidata metadata cleanly if Wikipedia summary is unavailable
    }

    const created = await createEntityByAdmin({
      entityType: body.entityType || "place",
      canonicalName: title,
      summary: extract.slice(0, 380),
      overview: extract,
      historicalBackground: `Imported live from open institutional knowledge bases (${sourceRef}). Pending full academic source verification before publication.`,
      startYear: null,
      endYear: null,
      displayDate: "Date awaiting editorial verification",
      certainty: "approximate",
      eraKey: "maurya-post-maurya",
      regions: ["gangetic_plain"],
      topics: ["External Open-Data Import"],
      uncertaintyNote:
        "Imported from external open repository; dates, boundaries, and scholarly citations must be verified against peer-reviewed literature before publication.",
      sourceCitation: sourceRef,
      verificationStatus: "source_verification",
    });

    return NextResponse.json({ entity: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "External import failed" },
      { status: 400 }
    );
  }
}
